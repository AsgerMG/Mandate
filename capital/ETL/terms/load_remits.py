"""THE REMIT of each unit: what a directorate / unit / Referat handles, from the official source, so the
brain can reach "the area within the unit" that owns a client's topic. Dry run unless --apply.

    python3 capital/ETL/terms/load_remits.py --database-url URL --market FR            # dry run
    python3 capital/ETL/terms/load_remits.py --database-url URL --market DE --apply    # write (owner-approved)

A remit is a `graph_corrections` row (table 'institutions', column 'role', value = the remit text, migration
044/047: insert-only, the newest wins), cited to the official page with a VERBATIM quote LOCATED in the stored
text of that page. No source, no remit: nothing is inferred, translated or summarised by a model. Public
roles only: e-mail addresses and telephone numbers are stripped from a text before it is kept.

  FR  Annuaire de l'administration (DILA), field `mission` of each service, joined by register_id (the
      unit's citation). The page of 100 records that holds the service is the cited page.
  DE  Federal ministries' Organisationsplan (the chart held in grounding):
        - a Referat the chart names only by its code (BMF: "Referat L C 3") gets the task line printed in
          the chart's box, read from the PDF with its box geometry (a flat text dump interleaves the boxes
          of neighbouring Referate). The reconstructed box text is stored as its own grounding document
          (derived from the PDF, said so in the citation).
        - a unit named by its task line but not by its code (BMWE "Grundsatzfragen der ..." = I B 3) gets
          "Referat I B 3: <task>", so a search for the code or the task finds it. The chart quote that
          placed the unit is re-located in the held chart first.
        - a unit whose name already is "<code>: <task>" (Laender charts) needs nothing: the remit is in the
          name the tools show and search. Counted, not written.
  EU  Whoiswho (Publications Office SPARQL) carries labels, acronyms and positions but NO responsibilities
      text for any DG, directorate or unit (checked 4 Dec 2026): nothing to load. Reported, never invented.

A unit that already has a remit (its `role`, or a newer role correction) is never overwritten: insert-only.
No model, no API credits. Dry run: pages are fetched, nothing is stored or written.
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import io
import json
import re
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(REPO))
sys.path.insert(0, str(Path(__file__).resolve().parent))

import httpx  # noqa: E402
import psycopg  # noqa: E402
import yaml  # noqa: E402

from load_batch_italy import Drift, DryBucket  # noqa: E402
from load_graph_de import UA, fetch_one  # noqa: E402
from load_graph_de_offers import locate_loose  # noqa: E402
from load_register import FR_API, UA as REG_UA, _get, _page_text  # noqa: E402
from mandate.grounding.store import ensure_source, store_original  # noqa: E402

MAX_REMIT = 600          # chars kept of a mission; cut at a sentence end
MIN_REMIT = 25
QUOTE_MIN, QUOTE_MAX = 30, 220
FR_UNIT_TYPES = None     # every type: a unit's register_id decides, not its type
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(\.[\w-]+)+")
PHONE = re.compile(r"(?<!\d)(?:\+?\d[\d .-]{7,}\d)(?!\d)")
STRUCT = yaml.safe_load  # alias for readability below


# ---------- text helpers (pure; unit-tested) ----------

def clean_remit(text: str | None) -> str | None:
    """The mission as one public sentence run: whitespace collapsed, contact details removed, cut at a
    sentence end at most MAX_REMIT chars. None when nothing substantial is left."""
    if not text:
        return None
    t = EMAIL.sub("", str(text))
    t = PHONE.sub("", t)
    t = re.sub(r"\s+", " ", t).strip()
    if len(t) < MIN_REMIT:
        return None
    if len(t) > MAX_REMIT:
        cut = t[:MAX_REMIT]
        end = max(cut.rfind(". "), cut.rfind("; "), cut.rfind(" : "))
        t = (cut[:end + 1] if end >= MAX_REMIT // 2 else cut.rsplit(" ", 1)[0] + " ...").strip()
    return t


def pick_quote(mission: str, page_text: str) -> str | None:
    """A verbatim stretch of the mission, as it stands in the stored page, or None. Candidates are the
    mission's own lines and sentences (no quotation marks or backslashes: the page is JSON, which
    escapes both); the first that is found in the page is returned as the PAGE prints it."""
    cands: list[str] = []
    for line in re.split(r"[\r\n]+", mission or ""):
        for s in re.split(r"(?<=[.;:])\s+", line.strip()):
            s = s.strip()
            if QUOTE_MIN <= len(s) and '"' not in s and "\\" not in s and not EMAIL.search(s):
                cands.append(s[:QUOTE_MAX].rsplit(" ", 1)[0] if len(s) > QUOTE_MAX else s)
    for q in cands[:6]:
        span = locate_loose(page_text, q)
        if span:
            return page_text[span[0]:span[1]]
    return None


def unit_label(key: str) -> str:
    seg = key.rsplit(".", 1)[-1]
    for pre, lab in (("uabt_", "Unterabteilung"), ("abt_", "Abteilung"), ("ref_", "Referat"), ("referat_", "Referat"),
                     ("grp_", "Gruppe"), ("gruppe_", "Gruppe")):
        if seg.startswith(pre):
            return lab
    return ""


def norm_code(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", (s or "").lower())


def name_carries_code(name: str, code: str) -> bool:
    """The unit's own name already prints its code ("REF I A 1: ...", "DS II 3: ..."): its remit is its name."""
    c = norm_code(code)
    head = norm_code((name or "").split(":", 1)[0]) if ":" in (name or "") else ""
    return bool(c) and (head.endswith(c) or norm_code(name) == c or norm_code(name).endswith(c))


def is_generic_name(name: str) -> bool:
    """A name that is only the unit's code ("Referat L C 3"): it says nothing about what the unit does."""
    return bool(re.fullmatch(r"(?i)(referat|ref\.?|unterabteilung|abteilung|gruppe)\s+[A-Z0-9 .]+", (name or "").strip()))


def de_remit_text(key: str, name: str, code: str, task: str | None) -> str | None:
    """The DE remit line, or None when the name already is the remit. `task` = the task line read from the
    chart for a unit whose name is only its code."""
    lab = unit_label(key)
    head = f"{lab} {code}".strip()
    if is_generic_name(name):
        return f"{head}: {task}" if task else None
    if name_carries_code(name, code):
        return None
    return f"{head}: {name}"


# ---------- database helpers ----------

def held_remits(con, market: str) -> dict[str, str]:
    """key -> the remit in force (newest role correction, else the stored role), for the market's bodies."""
    rows = con.execute("SELECT key, role FROM institutions WHERE market = %s AND role IS NOT NULL AND role <> ''", (market,)).fetchall()
    held = {k: r for k, r in rows}
    for k, v in con.execute(
            "SELECT DISTINCT ON (row_key) row_key, value FROM graph_corrections WHERE table_name = 'institutions' "
            "AND column_name = 'role' ORDER BY row_key, recorded_at DESC").fetchall():
        held[k] = v
    return held


def write_remit(con, key: str, text: str, cite: dict, batch: str, reason: str, apply: bool = False) -> None:
    if not apply:      # a dry run writes nothing, not even a rolled-back row (the read-only role refuses it anyway)
        return
    con.execute("INSERT INTO graph_corrections (table_name, row_key, column_name, value, reason, citations, batch) "
                "VALUES ('institutions', %s, 'role', %s, %s, %s::jsonb, %s) ON CONFLICT DO NOTHING",
                (key, text, reason, json.dumps([cite], ensure_ascii=False), batch))


def store_page(con, raw: bytes, url: str, text: str, src: int | None, bucket, apply: bool, extractor: str, mime: str) -> str:
    """The sha256 the stored page carries; in a dry run nothing is stored, the hash is computed the same way."""
    if not apply:
        return hashlib.sha256(raw).hexdigest()
    v = store_original(con, raw, url, mime, dt.datetime.now(dt.timezone.utc), text=text, extractor=extractor,
                       title="Official remit source", kind="register_page", source_id=src, http_status=200, bucket=bucket)
    return v.sha256


# ---------- FR ----------

def fr_missions(client: httpx.Client):
    """(url, raw bytes, records) for every Annuaire service that has a mission text, 100 a page."""
    types = [r["type_organisme"] for r in _get(client, FR_API, {"select": "type_organisme", "group_by": "type_organisme", "limit": 100}).json()["results"]]
    for t in [x for x in types if x]:
        offset = 0
        while True:
            params = {"select": "id,nom,mission,date_modification", "where": f'type_organisme="{t}" and mission is not null',
                      "limit": 100, "offset": offset, "order_by": "id"}
            r = _get(client, FR_API, params)
            recs = r.json().get("results") or []
            if not recs:
                break
            yield str(r.url), r.content, recs
            offset += 100
            if offset >= 10000:
                raise Drift(f"FR type {t!r}: more than 10,000 services with a mission: split the query")
            time.sleep(0.25)


def run_fr(con, *, apply: bool, bucket, src) -> tuple[dict, list[str]]:
    held = held_remits(con, "FR")
    by_rid = {}
    for k, rid in con.execute("SELECT key, citations->0->>'register_id' FROM institutions WHERE market = 'FR' AND kind = 'unit' "
                              "AND citations->0 ? 'register_id'").fetchall():
        by_rid.setdefault(rid, []).append(k)
    units_total = con.execute("SELECT count(*) FROM institutions WHERE market = 'FR' AND kind = 'unit'").fetchone()[0]
    batch = "remits_fr_" + dt.date.today().strftime("%Y_%m_%d")
    c = dict(new=0, already=0, no_mission=0, no_quote=0, unmatched_missions=0, short=0)
    samples: list[str] = []
    seen: set[str] = set()
    with httpx.Client(timeout=90.0, follow_redirects=True, headers={"user-agent": REG_UA, "accept": "application/json"}) as client:
        for url, raw, recs in fr_missions(client):
            text = None
            for rec in recs:
                keys = by_rid.get(rec["id"])
                if not keys:
                    c["unmatched_missions"] += 1
                    continue
                remit = clean_remit(rec.get("mission"))
                if not remit:
                    c["short"] += 1
                    continue
                if text is None:
                    text = _page_text(raw)
                quote = pick_quote(rec["mission"], text)
                if not quote:
                    c["no_quote"] += 1
                    continue
                sha = None
                for k in keys:
                    if k in seen:
                        continue
                    seen.add(k)
                    if k in held:
                        c["already"] += 1
                        continue
                    sha = sha or store_page(con, raw, url, text, src, bucket, apply, "register-json-v1", "application/json")
                    cite = {"sha256": sha, "url": url, "located": True, "quote": quote, "register": "fr_annuaire",
                            "register_id": rec["id"], "page": f"https://lannuaire.service-public.gouv.fr/gouvernement/{rec['id']}"}
                    write_remit(con, k, remit, cite, batch, "Mission text of this service in the Annuaire de l'administration (DILA)", apply)
                    c["new"] += 1
                    if len(samples) < 3:
                        samples.append(f"{k}: {remit[:200]}")
    matched = c["new"] + c["already"]
    c["no_mission"] = units_total - matched - c["no_quote"] - c["short"]
    counts = {"units in the map": units_total, "with a remit before": len(held_in(held, con, "FR")),
              "remits new": c["new"], "already held (kept)": c["already"],
              "units with a remit after": len(held_in(held, con, "FR")) + c["new"],
              "unmatched: unit has no mission in the register (or no register id)": c["no_mission"],
              "unmatched: mission under 25 chars": c["short"], "unmatched: quote not located in the page": c["no_quote"]}
    return counts, [f"  sample: {s}" for s in samples]


def held_in(held: dict, con, market: str) -> list[str]:
    ks = {r[0] for r in con.execute("SELECT key FROM institutions WHERE market = %s AND kind = 'unit'", (market,))}
    return [k for k in held if k in ks]


# ---------- DE ----------

CODE_RE = re.compile(r"^(Referat|Unterabteilung|Abteilung|Stabsstelle)\s+((?:[IVX]{1,4}|[A-Z]{1,2})(?: [A-Z])?(?: ?\d+)?)\s*$")


def pdf_boxes(pdf: bytes) -> dict[str, str]:
    """code ('L C 3') -> the task lines of the chart box that prints 'Referat L C 3'. Boxes are the
    PDF's own rectangles; the characters inside each are read top-to-bottom (a flat dump interleaves
    neighbouring boxes). A code in two boxes is ambiguous and dropped."""
    import pdfplumber  # noqa: PLC0415
    out: dict[str, list[str]] = {}
    with pdfplumber.open(io.BytesIO(pdf)) as p:
        for pg in p.pages:
            chars = pg.chars
            for r in pg.rects:
                cs = [c for c in chars if r["x0"] - 1 <= (c["x0"] + c["x1"]) / 2 <= r["x1"] + 1
                      and r["top"] - 1 <= (c["top"] + c["bottom"]) / 2 <= r["bottom"] + 1]
                if not cs:
                    continue
                cs.sort(key=lambda c: (round(c["top"]), c["x0"]))
                lines: list[str] = []
                last = None
                for c in cs:
                    t = round(c["top"])
                    if last is None or abs(t - last) > 3:
                        lines.append("")
                        last = t
                    lines[-1] += c["text"]
                lines = [re.sub(r"\s+", " ", x).strip() for x in lines if x.strip()]
                m = CODE_RE.match(lines[0]) if lines else None
                if m and len(lines) > 1:
                    out.setdefault(m.group(2), []).append("\n".join(lines))
    return {c: v[0] for c, v in out.items() if len(v) == 1}


def box_task(box: str) -> str | None:
    """The task text of a box: the lines after the code line, up to a line that names a person (rank + name)."""
    lines = box.split("\n")[1:]
    keep = []
    for ln in lines:
        if re.match(r"^(MD[gG]?(in)?|MinR(in)?|LRD|RD|Frau|Herr|Dr\.|Prof\.)\b", ln) or ln.lower().startswith("n.n"):
            break
        keep.append(ln)
    t = ""
    for ln in keep:     # a word broken at a line end ("Wirt-" / "schaft") is rejoined; a suspended compound ("Aufbau-" / "und Resilienz") is not
        ln = ln.strip()
        if t.endswith("-") and ln[:1].islower() and ln.split(" ")[0] not in ("und", "oder", "sowie", "bzw.", "sowie"):
            t = t[:-1] + ln
        else:
            t = f"{t} {ln}".strip()
    t = re.sub(r"\s+", " ", t).strip(" ;")
    return t if len(t) >= 4 else None


def run_de(con, *, apply: bool, bucket, src) -> tuple[dict, list[str]]:
    held = held_remits(con, "DE")
    struct = {u["key"]: u for u in yaml.safe_load((REPO / "capital" / "reference" / "graph_de" / "structure.yaml").read_text())["units"]}
    rows = con.execute("SELECT key, name, kind FROM institutions WHERE market = 'DE' AND kind IN ('unit','division')").fetchall()
    units_total = sum(1 for r in rows if r[2] == "unit")
    charts = {}
    for key, sha, url in con.execute("SELECT DISTINCT ON (institution_key) institution_key, sha256, url FROM org_charts "
                                     "ORDER BY institution_key, recorded_at DESC").fetchall():
        r = con.execute("SELECT text FROM grounding.document_versions WHERE sha256 = %s", (sha,)).fetchone()
        charts[key] = {"sha256": sha, "url": url, "text": (r[0] if r else "") or ""}
    batch = "remits_de_" + dt.date.today().strftime("%Y_%m_%d")
    c = dict(new=0, new_units=0, already=0, name_is_remit=0, no_structure=0, no_task=0, no_quote=0, no_chart=0)
    per_min: dict[str, int] = {}
    samples: list[str] = []
    boxes: dict[str, dict] = {}   # chart key -> {boxes, derived text, sha}
    with httpx.Client(timeout=90.0, follow_redirects=True, headers={"user-agent": UA}) as client:
        for key, name, kind in sorted(rows):
            u = struct.get(key)
            if not u or not u.get("code"):
                c["no_structure"] += 1
                continue
            chart = charts.get(u["chart"])
            if not chart:
                c["no_chart"] += 1
                continue
            code = u["code"]
            task = None
            if is_generic_name(name):
                if u["chart"] not in boxes:
                    boxes[u["chart"]] = {}
                    if u["chart"] == "de.bmf":       # the one chart that names Referate by code alone, and a PDF with boxes
                        raw, mime, _, _, _, _ = fetch_one(client, chart["url"])
                        bx = pdf_boxes(raw)
                        derived = "\n\n".join(f"{b}" for _, b in sorted(bx.items()))
                        boxes[u["chart"]] = {"boxes": bx, "text": derived, "pdf": raw}
                b = boxes[u["chart"]].get("boxes", {})
                task = box_task(b[code]) if code in b else None
                if not task:
                    c["no_task"] += 1
                    continue
            text = de_remit_text(key, name, code, task)
            if text is None:
                c["name_is_remit"] += 1
                continue
            if key in held:
                c["already"] += 1
                continue
            if task:
                d = boxes[u["chart"]]
                quote = d["boxes"][code]
                if not locate_loose(d["text"], quote):
                    c["no_quote"] += 1
                    continue
                sha = store_page(con, d["text"].encode(), chart["url"] + "#chart-boxes", d["text"], src, bucket, apply, "pdfplumber-rects-v1", "text/plain")
                cite = {"sha256": sha, "url": chart["url"], "located": True, "quote": quote, "derived_from_sha256": hashlib.sha256(d["pdf"]).hexdigest(),
                        "derivation": "box text read from the chart PDF by rectangle (pdfplumber), stored as its own document"}
                reason = "Task line in the box of the ministry's Organisationsplan (read from the PDF by box)"
            else:
                if not locate_loose(chart["text"], u["quote"]):
                    c["no_quote"] += 1
                    continue
                cite = {"sha256": chart["sha256"], "url": chart["url"], "located": True, "quote": u["quote"]}
                reason = "Task line printed in the ministry's Organisationsplan beside the unit's code"
            write_remit(con, key, text, cite, batch, reason, apply)
            c["new"] += 1
            c["new_units"] += kind == "unit"
            m = key.split(".")[1]
            per_min[m] = per_min.get(m, 0) + 1
            if len(samples) < 3 and (task or len(samples) < 2):
                samples.append(f"{key}: {text[:200]}")
    before = len(held_in(held, con, "DE"))
    counts = {"units in the map": units_total, "with a remit before": before, "remits new (units + divisions)": c["new"], "of which units": c["new_units"],
              "units with a remit after": before + c["new_units"], "already held (kept)": c["already"],
              "name already is code + task (nothing to add)": c["name_is_remit"],
              "no code printed in the chart (the name is the task line)": c["no_structure"],
              "unmatched: code-only name, no task line found in the chart": c["no_task"],
              "unmatched: chart quote not located": c["no_quote"], "unmatched: no chart held": c["no_chart"],
              "new by body": ", ".join(f"{k} {v}" for k, v in sorted(per_min.items(), key=lambda x: -x[1]))}
    return counts, [f"  sample: {s}" for s in samples]


# ---------- EU ----------

def run_eu(con, *, apply: bool, bucket, src) -> tuple[dict, list[str]]:
    held = held_remits(con, "EU")
    total = con.execute("SELECT count(*) FROM institutions WHERE market = 'EU' AND kind = 'unit'").fetchone()[0]
    return ({"units in the map": total, "with a remit before": len(held_in(held, con, "EU")), "remits new": 0,
             "units with a remit after": len(held_in(held, con, "EU")),
             "unmatched": "all: Whoiswho (Publications Office SPARQL) publishes a label, identifiers, parent and contact "
                          "point per unit, no responsibilities text. A DG-level mission statement exists in the management "
                          "plans, not per unit: not loaded."}, [])


RUNNERS = {"FR": run_fr, "DE": run_de, "EU": run_eu}
BUCKET = None


def load(db_url: str, *, apply: bool, market: str) -> tuple[dict, list[str]]:
    from mandate.grounding.bucket import bucket_from_env  # noqa: PLC0415
    if market not in RUNNERS:
        raise Drift(f"no remit source for {market} yet (FR, DE, EU)")
    bucket = bucket_from_env() if apply else DryBucket()
    with psycopg.connect(db_url) as con:
        con.execute("SET search_path = capital, public")
        src = ensure_source(con, "capital.remits", "Official remit texts of units (registers and ministry charts)", publisher="various official") if apply else None
        counts, report = RUNNERS[market](con, apply=apply, bucket=bucket, src=src)
        if not apply:
            con.rollback()
    return counts, report


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--database-url", required=True)
    ap.add_argument("--market", required=True)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    try:
        counts, report = load(a.database_url, apply=a.apply, market=a.market.upper())
    except Drift as e:
        print(f"REFUSED (drift): {e}", file=sys.stderr)
        return 3
    print("\n".join(report))
    for k, v in counts.items():
        print(f"  {k:62} {v}")
    print("APPLIED." if a.apply else "DRY RUN: rolled back, nothing written. Add --apply to write (owner-approved).")
    return 0


if __name__ == "__main__":
    sys.exit(main())

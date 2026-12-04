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
  FR (second source, market FR_ARRETES)  the arretes d'organisation of the directions: the article that assigns
      tasks to a named sous-direction / service / bureau is that unit's remit, joined by name under its
      direction (accents, case, apostrophes and a trailing acronym ignored; a name borne by several units
      goes only to those whose parent is named in the same arrete). legifrance.gouv.fr refuses automated
      requests (Cloudflare challenge, also to headless Chrome), so the texts are read from the DILA open
      data of the same consolidated texts (echanges.dila.gouv.fr/OPENDATA/LEGI, no credentials, the
      publisher of Legifrance); the cited page is that article file, the citation also gives its Legifrance URL.
        python3 capital/ETL/terms/load_remits.py --database-url URL --market FR --legi-scan LEGI.tar.gz OUT.jsonl
        python3 capital/ETL/terms/load_remits.py --database-url URL --market FR_ARRETES --legi-articles OUT.jsonl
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
import os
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


# ---------- FR: the arretes d'organisation (Legifrance, via the DILA open data of the same texts) ----------
#
# legifrance.gouv.fr answers every automated request with a Cloudflare challenge (HTTP 403, and headless Chrome
# is served the "Just a moment" page: 4 Dec 2026). The same texts are published by the same publisher (DILA,
# who runs Legifrance) as open data without credentials: echanges.dila.gouv.fr/OPENDATA/LEGI, the consolidated
# in-force texts as XML, one file per article, with the article's Legifrance id. That file IS the cited page;
# the citation also names the Legifrance article URL a reader can open. No third-party copy.

LEGI_URL = "https://echanges.dila.gouv.fr/OPENDATA/LEGI/"
TOP_WORDS = {"direction", "service", "secretariat", "delegation", "commissariat", "inspection", "agence", "mission", "sous", "bureau", "departement", "pole", "cellule", "centre", "institut", "conseil", "cabinet"}
# bodies the hand-made map names in English only: the French name the arretes use
BODY_ALIASES = {"fr.dgtresor": ["direction generale du tresor"]}
UNIT_WORDS = {"direction", "service", "bureau", "mission", "departement", "pole", "delegation", "cellule", "division", "section", "centre", "cabinet", "secretariat", "inspection", "agence", "unite"}
HEAD_LEAD = {"le", "la", "l", "les", "a", "b", "c", "d", "e", "f", "g", "h", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "-", "ier", "er", "o", "de", "du", "des", "au", "aux"}
VERB_HINT = re.compile(r"\b(charg|assure|propose|elabore|prepare|veille|met en|participe|conduit|pilote|coordonne|suit|contribue|gere|anime|definit|instruit|exerce|intervient|a pour|responsable|traite|analyse|produit|organise|concoit|supervise|represente|controle|negocie|evalue|etudie|mene|conseille|exploite|assiste|instaure|apporte|prend|fixe|garantit|developpe|realise|assume|en matiere|competent)", re.I)


def fold_txt(s: str) -> str:
    import unicodedata  # noqa: PLC0415
    s = (s or "").replace("\u2019", "'").replace("\u2018", "'").replace("`", "'")   # before the ASCII fold, which would drop them
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"\(.*?\)", " ", s)
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def unit_tokens(name: str) -> list[str]:
    """The unit's name as the arretes print it: accents, case, apostrophes, a trailing acronym (' - BII') and
    a leading ordinal ('1re Sous-direction -') dropped."""
    n = re.sub(r"\s+[-–]\s+[A-Z0-9]{2,12}\s*$", "", name or "")
    n = re.sub(r"\s*\([^)]*\)", "", n)
    toks = fold_txt(n).split()
    if toks and re.fullmatch(r"\d+(re|e|er|ere|eme)?", toks[0]):
        toks = toks[1:]
    return toks


def article_lines(xml: str) -> list[str]:
    """The article's body as lines (paragraphs and <br/> breaks), tags removed, entities decoded."""
    import html as _html  # noqa: PLC0415
    m = re.search(r"<BLOC_TEXTUEL>\s*<CONTENU>(.*?)</CONTENU>", xml, re.S)
    if not m:
        return []
    t = re.sub(r"</p>|<br\s*/?>|</li>|</tr>", "\n", m.group(1))
    t = _html.unescape(re.sub(r"<[^>]+>", " ", t))
    return [re.sub(r"[ \t ]+", " ", x).strip() for x in t.split("\n") if x.strip()]


def find_head(line: str, units: dict[str, list[str]]) -> str | None:
    """The unit this line is the heading of, or None. A line is a heading when a unit's full name opens it,
    after at most a short lead ('Dans les limites des attributions du ministere charge de X, la sous-direction ...',
    'a) le bureau ...', '- Le bureau ...'). The longest name wins ('bureau du budget' over 'bureau')."""
    toks = fold_txt(line).split()
    best = None
    for key, u in units.items():
        n = len(u)
        if not n or n > len(toks):
            continue
        for i in range(0, min(len(toks) - n, 24) + 1):
            if toks[i:i + n] == u:
                lead = toks[:i]
                if i == 0 or (toks[i - 1] in ("le", "la", "l", "les") and (len(lead) <= 3 or (lead[0] in ("dans", "au", "pour") and "," in line[:200]))):
                    if best is None or len(u) > len(units[best]):
                        best = key
                break
    return best


def remit_segments(lines: list[str], units: dict[str, list[str]]) -> dict[str, list[str]]:
    """unit key -> its lines: the heading line and what follows until the next heading of any unit."""
    out: dict[str, list[str]] = {}
    cur = None
    for ln in lines:
        h = find_head(ln, units)
        if h and len(fold_txt(ln).split()) <= len(units[h]) + 3:   # a bare mention ("- la sous-direction X ;"): a list of components, not a heading
            cur = None
            continue
        if h:
            cur = h
            out.setdefault(cur, []).append(ln)
        elif cur and not re.match(r"^(article|chapitre|titre)\b", ln, re.I):
            out[cur].append(ln)
    return out


def segment_remit(seg: list[str], unit_name_tokens: list[str]) -> str | None:
    """The segment as a remit: needs real content beyond the name (a list of sous-directions is not a remit)."""
    text = " ".join(seg)
    body = " ".join(fold_txt(text).split()[len(unit_name_tokens):])
    if len(body) < 60 or not VERB_HINT.search(fold_txt(text)):
        return None
    r = clean_remit(re.sub(r"^(?:[-\u2013\u2022]\s*|[IVX]+\.\s*-?\s*|\d+\s*[°o]\s*|[a-z]\)\s*)+", "", text))
    return r if r and r[0].isupper() else None   # a line that opens in lower case is an item of a list, not a statement of tasks


def quote_of(seg: list[str], stripped: str) -> str | None:
    """A verbatim first sentence of the heading line (as the stored text prints it), or None."""
    line = seg[0]
    for sent in re.split(r"(?<=[.;:])\s+", line):
        if len(sent) >= QUOTE_MIN:
            q = sent[:QUOTE_MAX].rsplit(" ", 1)[0] if len(sent) > QUOTE_MAX else sent
            sp = locate_loose(stripped, q)
            if sp:
                return stripped[sp[0]:sp[1]]
    sp = locate_loose(stripped, line[:QUOTE_MAX])
    return stripped[sp[0]:sp[1]] if sp else None


def legi_scan(tar_path: str, out_path: str, title_re: str | None = None, cids: set[str] | None = None) -> int:
    """One pass over the LEGI dump (a tar.gz of XML, streamed): keep the in-force articles of the texts whose
    title is about the organisation of a direction/service (or whose text id is in `cids`)."""
    import html as _html, tarfile  # noqa: E401,PLC0415
    tit = re.compile(r"<TITRE_TXT[^>]*>([^<]*)</TITRE_TXT>")
    unit = re.compile(r"direction|service|secr[ée]tariat|d[ée]l[ée]gation|commissariat|inspection|agence|mission|centre|institut|conseil", re.I)
    k = 0
    with tarfile.open(tar_path, "r|gz") as tf, open(out_path, "w") as fo:
        for m in tf:
            if not m.isfile() or "/article/" not in m.name or not m.name.endswith(".xml"):
                continue
            b = tf.extractfile(m).read()
            if b"<ETAT>VIGUEUR</ETAT>" not in b:
                continue
            s = b.decode("utf-8", "replace")
            t = tit.search(s)
            cm = re.search(r'<TEXTE[^>]*cid="([A-Z]+\d+)"', s)
            if not t:
                continue
            title = _html.unescape(t.group(1))
            wanted = bool(cids and cm and cm.group(1) in cids) or bool(
                re.match(r"(Arr[êe]t[ée]|D[ée]cret)", title) and re.search(r"organisation", title, re.I) and unit.search(title))
            if not wanted:
                continue
            i = re.search(r"<ID>(LEGIARTI\d+)</ID>", s)
            n = re.search(r"<NUM>([^<]*)</NUM>", s)
            d = re.search(r"<DATE_DEBUT>([^<]*)</DATE_DEBUT>", s)
            fo.write(json.dumps({"id": i.group(1) if i else None, "num": (n.group(1) if n else "").strip(), "title": re.sub(r"\s+", " ", title),
                                 "text_cid": cm.group(1) if cm else None, "date_debut": d.group(1) if d else "", "member": m.name, "xml": s},
                                ensure_ascii=False) + "\n")
            k += 1
    return k


def load_articles(paths: list[str]) -> list[dict]:
    seen, out = set(), []
    for p in paths:
        for ln in open(p):
            d = json.loads(ln)
            if d["id"] in seen or re.search(r"\bmodifi", d["title"], re.I):   # an article of a modifying text only says what it replaces
                continue
            seen.add(d["id"])
            if not d.get("date_debut"):
                m = re.search(r"<DATE_DEBUT>([^<]*)</DATE_DEBUT>", d["xml"])
                d["date_debut"] = m.group(1) if m else ""
            out.append(d)
    return out


def run_fr_arretes(con, *, apply: bool, bucket, src, articles_paths: list[str] | None = None) -> tuple[dict, list[str]]:
    held = held_remits(con, "FR")
    rows = con.execute("SELECT key, parent_key, name, kind FROM institutions WHERE market = 'FR'").fetchall()
    by_key = {r[0]: r for r in rows}
    kids: dict[str, list[str]] = {}
    for k, par, _, _ in rows:
        if par:
            kids.setdefault(par, []).append(k)
    units_total = sum(1 for r in rows if r[3] == "unit")
    arts = load_articles(articles_paths or [])
    by_text: dict[str, list[dict]] = {}
    for a in arts:
        by_text.setdefault(a["title"], []).append(a)

    _alias_cache: dict[str, list[str]] = {}

    def aliases(key: str) -> list[str]:
        if key in _alias_cache:
            return _alias_cache[key]
        name = by_key[key][2] or ""
        parts = [name] + [x.strip(" )") for x in name.split("(")[1:]] + [name.split("(")[0]]
        al = {fold_txt(p) for p in parts if p} | {" ".join(unit_tokens(p)) for p in parts if p} | set(BODY_ALIASES.get(key, []))
        _alias_cache[key] = [a for a in al if len(a) >= 15 and set(a.split()) & TOP_WORDS]
        return _alias_cache[key]

    def descendants(key: str) -> list[str]:
        out, q = [], list(kids.get(key, []))
        while q:
            k = q.pop()
            out.append(k)
            q += kids.get(k, [])
        return out

    batch = "remits_fr_arretes_" + dt.date.today().strftime("%Y_%m_%d")
    # which body does each text organise: the bodies (with children) whose French name the title carries
    text_body: dict[str, set[str]] = {}
    alias_index: dict[str, list[str]] = {}
    for k in kids:
        for a in aliases(k):
            alias_index.setdefault(a, []).append(k)
    long_alias = {k: [a for a in aliases(k) if len(a) >= 25] for k in kids}
    for title, group in by_text.items():
        ft = " " + fold_txt(title) + " "
        for a, ks in alias_index.items():
            if f" {a} " in ft:
                text_body.setdefault(title, set()).update(ks)
        if re.search(r"administration centrale|organisation (interne )?du secr[ée]tariat g[ée]n[ée]ral|missions et .*organisation", title, re.I):
            # a text that organises a whole ministry's central administration names each direction in its articles
            body_text = " " + fold_txt(" ".join(" ".join(article_lines(a["xml"])) for a in group)) + " "
            for k, als in long_alias.items():
                if any(f" {a} " in body_text for a in als):
                    text_body.setdefault(title, set()).add(k)
    cand: dict[str, tuple[str, dict, list[str], str]] = {}   # unit key -> (remit, article, segment, title)
    for title, bodies in text_body.items():
        units: dict[str, list[str]] = {}      # token string -> tokens (one entry per distinct name)
        owners: dict[str, list[str]] = {}     # token string -> the units (keys) that bear that name
        for b in bodies:
            for d in [*descendants(b), *([b] if by_key[b][1] else [])]:   # the body itself too (a direction named in its own arrete), never a market's top
                u = unit_tokens(by_key[d][2])
                if len(u) >= 2 and (len(u) >= 3 or u[0] in UNIT_WORDS):
                    units[" ".join(u)] = u
                    owners.setdefault(" ".join(u), []).append(d)
        if not units:
            continue
        group_lines = [article_lines(a["xml"]) for a in by_text[title]]
        group_text = " " + fold_txt(title + " " + " ".join(" ".join(x) for x in group_lines)) + " "

        def belongs(key: str) -> bool:
            """A name borne by several units (the same body held twice in the map, or two services each with a
            'bureau des ressources humaines'): the unit takes the text only when its parent is named in the
            same arrete. A name borne once needs no check."""
            par = by_key[key][1]
            return bool(par) and (par in by_key) and any(f" {a} " in group_text for a in aliases(par))

        for a, lines in zip(by_text[title], group_lines):
            for tk, seg in remit_segments(lines, units).items():
                r = segment_remit(seg, units[tk])
                if not r:
                    continue
                ks = owners[tk]
                for key in ks if len(ks) == 1 else [k for k in ks if belongs(k)]:
                    if key not in cand or (a["date_debut"], len(r)) > (cand[key][1]["date_debut"], len(cand[key][0])):
                        cand[key] = (r, a, seg, title)
    if os.environ.get("REMITS_DUMP"):     # review aid: every candidate, one JSON per line
        Path(os.environ["REMITS_DUMP"]).write_text("\n".join(json.dumps({"key": k, "name": by_key[k][2], "remit": v[0], "title": v[3], "art": v[1]["num"]}, ensure_ascii=False) for k, v in sorted(cand.items())))
    c = dict(new=0, new_units=0, already=0, no_quote=0)
    per_body: dict[str, int] = {}
    samples: list[str] = []
    for key, (remit, a, seg, title) in sorted(cand.items()):
        lines = article_lines(a["xml"])
        stripped = "\n".join(lines)
        q = quote_of(seg, stripped)
        if not q:
            c["no_quote"] += 1
            continue
        if key in held:
            c["already"] += 1
            continue
        raw = a["xml"].encode()
        url = f"https://www.legifrance.gouv.fr/loda/article_lc/{a['id']}"
        sha = store_page(con, raw, url, stripped, src, bucket, apply, "legi-article-xml-v1", "application/xml")
        cite = {"sha256": sha, "url": url, "located": True, "quote": q, "legifrance_article": a["id"], "text": title,
                "article": a["num"], "fetched_via": LEGI_URL + " (DILA open data of the Legifrance texts; legifrance.gouv.fr itself refuses automated requests)",
                "member": a["member"]}
        write_remit(con, key, remit, cite, batch, f"Article {a['num']} of the {title}: the tasks assigned to this unit", apply)
        c["new"] += 1
        c["new_units"] += by_key[key][3] == "unit"
        top = key.split(".")[1] if key.count(".") else key
        per_body[top] = per_body.get(top, 0) + 1
        if len(samples) < 3:
            samples.append(f"{key}: {remit[:200]}")
    before = len(held_in(held, con, "FR"))
    counts = {"units in the map": units_total, "units with a remit before": before,
              "arretes read (in-force organisation texts)": len(by_text), "of which matched to a body in the map": len(text_body),
              "remits new (units + divisions)": c["new"], "of which units": c["new_units"], "already held (kept)": c["already"],
              "units with a remit after (this source alone)": before + c["new_units"],
              "unmatched: unit not found as a heading of an in-force article": units_total - c["new_units"] - c["already"] - before,
              "unmatched: heading found, quote not located": c["no_quote"],
              "new by ministry/body": ", ".join(f"{k} {v}" for k, v in sorted(per_body.items(), key=lambda x: -x[1])[:12])}
    return counts, [f"  sample: {x}" for x in samples]


RUNNERS = {"FR": run_fr, "DE": run_de, "EU": run_eu, "FR_ARRETES": run_fr_arretes}
BUCKET = None


def load(db_url: str, *, apply: bool, market: str, articles: list[str] | None = None) -> tuple[dict, list[str]]:
    from mandate.grounding.bucket import bucket_from_env  # noqa: PLC0415
    if market not in RUNNERS:
        raise Drift(f"no remit source for {market} yet (FR, DE, EU)")
    bucket = bucket_from_env() if apply else DryBucket()
    with psycopg.connect(db_url) as con:
        con.execute("SET search_path = capital, public")
        src = ensure_source(con, "capital.remits", "Official remit texts of units (registers and ministry charts)", publisher="various official") if apply else None
        kw = {"articles_paths": articles} if market == "FR_ARRETES" else {}
        counts, report = RUNNERS[market](con, apply=apply, bucket=bucket, src=src, **kw)
        if not apply:
            con.rollback()
    return counts, report


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--database-url", required=True)
    ap.add_argument("--market", required=True)
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--legi-articles", action="append", default=[], help="FR_ARRETES: JSONL of in-force organisation articles (see --legi-scan)")
    ap.add_argument("--legi-scan", nargs=2, metavar=("DUMP.tar.gz", "OUT.jsonl"), help="FR_ARRETES: build the JSONL from the DILA LEGI dump (%s)" % LEGI_URL)
    a = ap.parse_args()
    if a.legi_scan:
        print(f"{legi_scan(*a.legi_scan)} articles kept")
        return 0
    try:
        counts, report = load(a.database_url, apply=a.apply, market=a.market.upper(), articles=a.legi_articles)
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

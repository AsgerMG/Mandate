"use client";
// The bench's opening screen (owner 6 Dec: "an opening screen with the figures; more interactive, not gamified,
// user-friendly, wants to keep you there"). What the map knows, live; a box to find who decides a topic, answered
// at once as an org chain down to the unit and the people there; your cases; a way to start one.
import { useEffect, useMemo, useState } from "react";
import { api } from "./api";
import { chainMatch, goodMatch } from "@/lib/bench/chainmatch";

type Figures = { market: string; bodies: number; units: number; people: number; remits: number };
type Node = { key: string; parent: string | null; kind: string; name: string; remit?: string };
type Person = { role: string; holder: string | null; unit: string; as_of: string; seniority: string };
type Result = { unit: Node & { remit?: string }; chain: Node[]; people: Person[] };
type Case = { id: string; title: string; updated_at: string; brain: string; running?: boolean };
type DrillChild = { key: string; name: string; kind: string; remit: string | null; units: number; people: number };
type Drill = { node: { key: string; name: string; kind: string; remit: string | null } | null; path: { key: string; name: string; kind: string }[];
  children: DrillChild[]; people: { holder: string; role: string; as_of: string; seniority: string }[]; error?: string };

const MARKET_NAME: Record<string, string> = { DE: "Germany", FR: "France", IT: "Italy", UK: "United Kingdom", EU: "European Union" };
const EXAMPLES: Record<string, string[]> = {
  DE: ["regional investment grant GRW", "export credit guarantees", "climate transformation fund"],
  FR: ["Bpifrance innovation", "direction générale des entreprises", "France 2030"],
  IT: ["contratti di sviluppo", "Fondo di garanzia", "Invitalia"],
  UK: ["UK Export Finance", "British Business Bank", "Innovate UK"],
  EU: ["Innovation Fund", "European Investment Fund", "DG GROW"],
};
const fmt = (n: number) => n.toLocaleString("en-GB");
const kindLabel = (k: string) => k.replace(/_/g, " ");
const short = (s: string, n = 42) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
/** At a market's top, the bodies that decide come first, then the banks and agencies that deliver. */
const GOVERNS = new Set(["ministry", "committee", "institution", "parliament", "government"]);

export function HomeView({ openQ, openIn, openNode, openMarket, mandates = [], onOpenMandate, onNewMandate, cases, needCount, onOpenCase, onNewCase, onNeeds }: {
  openQ?: string; openIn?: string[]; openNode?: string; openMarket?: string; cases: Case[];
  mandates?: { id: string; client: string; brief: string; markets: string[]; status: string; updated_at: string; ready?: number; working?: { done: number; total: number; active: boolean } | null }[]; onOpenMandate?: (id: string) => void; onNewMandate?: () => void; needCount: number | null; onOpenCase: (id: string) => void; onNewCase: () => void; onNeeds: () => void;
}) {
  const [figs, setFigs] = useState<Figures[] | null>(null);
  const [market, setMarket] = useState(openMarket && MARKET_NAME[openMarket] ? openMarket : "DE");
  const [q, setQ] = useState(openQ ?? "");
  const [asked, setAsked] = useState<string | null>(null);
  const [results, setResults] = useState<Result[] | null>(null);
  const [busy, setBusy] = useState(Boolean(openQ && openQ.trim().length >= 2));
  const [err, setErr] = useState<string | null>(null);
  const [drillNode, setDrillNode] = useState<string | null>(openNode ?? null);
  const [drill, setDrill] = useState<Drill | null>(null);
  useEffect(() => {
    let live = true;
    api<Drill>(`/api/bench/drill?market=${market}${drillNode ? `&node=${encodeURIComponent(drillNode)}` : ""}`)
      .then((d) => { if (live) setDrill(d); }).catch(() => { if (live) setDrill(null); });
    return () => { live = false; };
  }, [market, drillNode]);
  // Opened from a case's org chain (#/home?q=<unit>&in=<the bodies above it>): look for that unit in every market,
  // rank by how well the name AND the chain above it agree, and open the map on it only when the match is good.
  const [closest, setClosest] = useState(false);
  useEffect(() => {
    if (!openQ || openQ.trim().length < 2) return;
    let live = true;
    Promise.all(Object.keys(MARKET_NAME).map((m) => api<{ results?: Result[] }>(`/api/bench/explore?market=${m}&q=${encodeURIComponent(openQ)}`)
      .then((r) => (r.results ?? []).map((res) => ({ m, res }))).catch(() => [] as { m: string; res: Result }[])))
      .then((all) => {
        if (!live) return;
        setBusy(false);
        const ranked = all.flat().map((x) => ({ ...x, ...chainMatch(openQ, openIn ?? [], x.res) })).sort((a, b) => b.score - a.score);
        setQ(openQ); setAsked(openQ);
        const best = ranked[0];
        if (!best) { setResults([]); return; }
        const good = goodMatch(best);
        setClosest(!good);
        if (!good) { setResults([]); return; }
        setMarket(best.m);
        setResults(ranked.filter((x) => x.m === best.m).map((x) => x.res));
        {
          setDrillNode(best.res.unit.key);
          setTimeout(() => document.getElementById("home-map")?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
        }
      });
    return () => { live = false; };
  }, [openQ, openIn]);
  // Opened on a body (#/home?node=<key>&m=<market>, from the live map in a case): go straight to the map.
  useEffect(() => {
    if (!openNode) return;
    const t = setTimeout(() => document.getElementById("home-map")?.scrollIntoView({ behavior: "smooth", block: "start" }), 400);
    return () => clearTimeout(t);
  }, [openNode]);
  const openInMap = (key: string) => { setDrillNode(key); document.getElementById("home-map")?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  useEffect(() => { api<{ markets: Figures[] }>("/api/bench/figures").then((r) => setFigs(r.markets)).catch(() => setFigs([])); }, []);
  const total = useMemo(() => (figs ?? []).reduce((a, f) => ({ people: a.people + f.people, units: a.units + f.units, remits: a.remits + f.remits }), { people: 0, units: 0, remits: 0 }), [figs]);

  const search = async (topic: string, m = market) => {
    const t = topic.trim(); if (t.length < 2) return;
    setClosest(false); setQ(t); setAsked(t); setBusy(true); setErr(null); setResults(null);
    try {
      const r = await api<{ results?: Result[]; error?: string }>(`/api/bench/explore?market=${m}&q=${encodeURIComponent(t)}`);
      if (r.error) setErr(r.error); else setResults(r.results ?? []);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  };

  return (
    <section className="bench-page bench-home">
      <header className="bench-home__hero">
        <p className="bench-eyebrow">Mandate · Wincent, public capital</p>
        <h1 className="bench-home__title">Who decides public funding, down to the unit.</h1>
        <p className="bench-home__lead">The official org charts and registers of Germany, France, Italy, the UK and the EU, read for you: every body, unit and person in post, cited and dated.</p>
      </header>

      <div className="bench-home__mandates">
        <div className="flex items-baseline justify-between gap-3">
          <p className="bench-eyebrow">Your mandates</p>
          {onNewMandate && <button type="button" className="bench-btn bench-btn--small" onClick={onNewMandate}>New mandate</button>}
        </div>
        {mandates.length === 0 ? <p className="bench-home__text">Register a client you are running: its profile and files, then every case for it in one place, each building on the last.</p> : (
          <div className="bench-home__units">
            {mandates.filter((m) => m.status !== "closed").map((m) => (
              <button key={m.id} type="button" className="bench-home__unit" onClick={() => onOpenMandate?.(m.id)}>
                <span className="mb-chain__kind">{m.status}{m.markets.length ? ` · ${m.markets.join(" · ")}` : ""}</span>
                <span className="bench-home__unitname">{m.client}</span>
                {m.brief && <span className="bench-home__unitremit">{m.brief.length > 140 ? `${m.brief.slice(0, 139)}…` : m.brief}</span>}
                <span className="bench-home__unitcount">{m.working?.active ? <span className="bench-ws-card__gw">groundwork {m.working.done} of {m.working.total} done, working… · </span> : null}{m.ready ? <b className="bench-ws-card__ask">{m.ready} ready for you · </b> : null}updated {m.updated_at.slice(0, 10)}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="bench-home__figs" aria-live="polite">
        <div className="bench-home__fig bench-home__fig--total">
          <span className="bench-home__num">{figs ? fmt(total.people) : "…"}</span>
          <span className="bench-home__label">people in post, named</span>
          <span className="bench-home__sub">{figs ? `${fmt(total.units)} units · ${fmt(total.remits)} say what they handle` : ""}</span>
        </div>
        {(figs ?? []).map((f) => (
          <button key={f.market} type="button" className="bench-home__fig" data-on={market === f.market || undefined}
            onClick={() => { setMarket(f.market); setResults(null); setAsked(null); setDrillNode(null); }} title={`Search ${MARKET_NAME[f.market]}`}>
            <span className="bench-home__mk">{f.market}</span>
            <span className="bench-home__num bench-home__num--sm">{fmt(f.people)}</span>
            <span className="bench-home__label">people · {fmt(f.units)} units</span>
          </button>
        ))}
      </div>

      <div className="bench-home__explore">
        <p className="bench-eyebrow">Find who decides</p>
        <form className="bench-home__ask" onSubmit={(e) => { e.preventDefault(); void search(q); }}>
          <span className="bench-home__in">in <b>{MARKET_NAME[market]}</b></span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="a programme, a topic or a body, e.g. regional investment grant" aria-label="Topic" />
          <button type="submit" className="bench-btn" disabled={busy || q.trim().length < 2}>{busy ? "Looking…" : "Find"}</button>
        </form>
        <p className="bench-home__try">Try {(EXAMPLES[market] ?? []).map((x, i) => (
          <button key={x} type="button" className="bench-home__chip" onClick={() => void search(x)}>{x}{i < 2 ? "" : ""}</button>))}</p>

        {busy && openQ && !results && <p className="bench-note">Looking for “{openQ}” across Germany, France, Italy, the UK and the EU…</p>}
        {err && <p className="bench-note">{err}</p>}
        {results && results.length === 0 && closest && <p className="bench-note">“{asked}” is not in the map under the name the case uses{openIn?.length ? ` (under ${openIn.join(" › ")})` : ""}. Search it by its official name, or open the body above it below.</p>}
        {results && results.length === 0 && !closest && <p className="bench-note">Nothing in the {MARKET_NAME[market]} map matches “{asked}”. Try the name of the body or the programme.</p>}
                {results && results.length > 0 && (
          <div className="bench-home__results">
            {results.slice(0, 3).map((r) => (
              <div key={r.unit.key} className="mb mb-chain bench-home__result">
                <ol className="mb-chain__path">
                  {r.chain.slice(0, -1).map((n) => (
                    <li key={n.key} className="mb-chain__step"><span className="mb-chain__kind">{kindLabel(n.kind)}</span><span className="mb-chain__name">{n.name}</span></li>
                  ))}
                </ol>
                <div className="mb-chain__target">
                  <p className="mb-chain__speak">Speak to</p>
                  <p className="mb-chain__unit">{r.unit.name}</p>
                  {r.people.length ? r.people.slice(0, 3).map((p) => (
                    <p key={`${p.holder}-${p.role}`} className="mb-chain__person">{p.holder}, {p.role}<span className="bench-home__asof"> · as of {p.as_of}</span>{p.unit !== r.unit.name ? <span className="bench-home__asof"> · {p.unit}</span> : null}</p>
                  )) : <p className="mb-chain__person mb-chain__person--none">No named holder published: ask the unit by its name</p>}
                  {r.unit.remit && <p className="mb-chain__remit">{r.unit.remit}</p>}
                  <button type="button" className="bench-home__open" onClick={() => openInMap(r.unit.key)}>Open in the map ›</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bench-home__map" id="home-map">
        <p className="bench-eyebrow">Explore the map · {MARKET_NAME[market]}</p>
        <nav className="bench-home__crumbs" aria-label="Where you are">
          <button type="button" onClick={() => setDrillNode(null)} data-on={!drillNode || undefined}>{MARKET_NAME[market]}</button>
          {(drill?.path ?? []).map((p) => (
            <span key={p.key}><span className="bench-home__sep">›</span>
              <button type="button" onClick={() => setDrillNode(p.key)} data-on={drillNode === p.key || undefined} title={p.name}>{short(p.name)}</button></span>
          ))}
        </nav>
        {drill?.node && (
          <div className="bench-home__here">
            <p className="mb-chain__kind">{kindLabel(drill.node.kind)}</p>
            <h3 className="bench-home__herename">{drill.node.name}</h3>
            {drill.node.remit && <p className="mb-chain__remit">{drill.node.remit}</p>}
            {drill.people.length ? (
              <ul className="bench-home__people">{drill.people.slice(0, 8).map((p) => (
                <li key={`${p.holder}-${p.role}`}><b>{p.holder}</b>, {p.role}<span className="bench-home__asof"> · as of {p.as_of}</span></li>))}</ul>
            ) : <p className="bench-home__hint">No named holder at this level{drill.children.length ? ": open a unit below to reach the people who handle it." : "."}</p>}
          </div>
        )}
        {drill && drill.children.length > 0 && (drill.node ? [{ label: "", list: drill.children }] : [
          { label: "Government and parliament", list: drill.children.filter((c) => GOVERNS.has(c.kind)) },
          { label: "Promotional banks and agencies", list: drill.children.filter((c) => !GOVERNS.has(c.kind)) },
        ]).filter((g) => g.list.length).map((g) => (
          <div key={g.label || "units"}>
          {g.label && <p className="bench-home__group">{g.label}</p>}
          <div className="bench-home__units">
            {g.list.map((c) => (
              <button key={c.key} type="button" className="bench-home__unit" onClick={() => setDrillNode(c.key)}>
                <span className="mb-chain__kind">{kindLabel(c.kind)}</span>
                <span className="bench-home__unitname">{c.name}</span>
                {c.remit && <span className="bench-home__unitremit">{c.remit.length > 110 ? `${c.remit.slice(0, 109)}…` : c.remit}</span>}
                <span className="bench-home__unitcount">{c.units ? `${c.units} units · ` : ""}{c.people} people</span>
              </button>
            ))}
          </div>
          </div>
        ))}
        {!drill && <div className="bench-skel h-40" />}
      </div>

      <div className="bench-home__cols">
        <div className="bench-home__col">
          <p className="bench-eyebrow">Bring Wincent a case</p>
          <p className="bench-home__text">Describe the company and what it is trying to do. Wincent asks what is decisive first, then works the case with you, citing every fact.</p>
          <button type="button" className="bench-btn" onClick={onNewCase}>Start a case</button>
        </div>
        <div className="bench-home__col">
          <p className="bench-eyebrow">Your cases</p>
          {cases.length === 0 ? <p className="bench-home__text">No cases yet. They are saved here as you go.</p> : (
            <ul className="bench-home__cases">{cases.slice(0, 5).map((c) => (
              <li key={c.id}><button type="button" onClick={() => onOpenCase(c.id)}><span>{c.title}</span><span className="bench-home__asof">{c.updated_at.slice(0, 10)}</span></button></li>
            ))}</ul>
          )}
          {needCount ? <button type="button" className="bench-home__needs" onClick={onNeeds}>{needCount} things need you</button> : null}
        </div>
      </div>
    </section>
  );
}

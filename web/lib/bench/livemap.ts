// The live map (owner 7 Dec: "make the diagram construction interactive and show it being built in real time").
// While Wincent works, every map lookup (institution_tree, stakeholders) streams what it found: the bodies on the
// way down to the unit, then the people there. The page grows a tree from these events as they arrive.
// Pure: no node imports (the page uses it too).

export type MapNode = { key: string; parent: string | null; name: string; kind: string; match?: boolean };
export type MapPerson = { holder: string; role: string; unit_key: string; unit: string };
export type MapEvent = { t: "map"; id: string; lookup?: string; nodes?: MapNode[]; people?: MapPerson[]; done?: boolean };

const MARKET: Record<string, string> = { DE: "Germany", FR: "France", IT: "Italy", UK: "the UK", GB: "the UK", EU: "the EU" };
const LOOKUPS = new Set(["institution_tree", "stakeholders"]);
const KEEP = 14;
const NEW_UNITS = 3; // new units one people lookup may add // nodes per lookup: the matches and their chains, never a whole ministry

/** The line shown while a lookup runs, or null when the tool is not a map lookup. */
export function lookupLabel(tool: string, args: Record<string, unknown>): string | null {
  if (!LOOKUPS.has(tool)) return null;
  const m = MARKET[String(args.market ?? "").toUpperCase()] ?? String(args.market ?? "");
  const what = String(args.query ?? args.institution ?? "").trim();
  const head = tool === "stakeholders" ? "who sits in" : "looking up";
  return `${head} ${what ? `“${what}”` : "the structure"}${m ? ` in ${m}` : ""}`;
}

type Tree = { nodes?: { key: string; parent: string | null; name: string; kind: string; match?: boolean }[] };
type People = { institution?: string; name?: string; people?: { holder: string | null; role: string; unit: string; unit_key: string }[] };

/** What a finished lookup found, cut to what the tree should show. */
// words that name a level, not a subject: they fit every unit
const GENERIC = new Set(["referat", "unit", "abteilung", "unterabteilung", "division", "department", "direction", "directorate", "direzione", "ufficio", "sous", "head", "of", "the", "and", "de", "des", "du", "la", "le", "et", "und", "der", "die", "fur", "di", "del", "della", "e"]);
const words = (s: string) => new Set(s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 2 && !GENERIC.has(w)));

export function mapFound(tool: string, out: unknown, args: Record<string, unknown> = {}): Pick<MapEvent, "nodes" | "people"> {
  if (!out || typeof out !== "object") return {};
  if (tool === "institution_tree") {
    const all = (out as Tree).nodes ?? [];
    const by = new Map(all.map((n) => [n.key, n]));
    const hits = all.filter((n) => n.match);
    const keep = new Map<string, MapNode>();
    // the matches with their chains up to the top; without matches, the top of the structure
    for (const h of hits.length ? hits : all.slice(0, 6)) {
      for (let c: typeof h | undefined = h, d = 0; c && d < 12; c = c.parent ? by.get(c.parent) : undefined, d++) {
        if (!keep.has(c.key)) keep.set(c.key, { key: c.key, parent: c.parent, name: c.name, kind: c.kind, ...(c.match ? { match: true } : {}) });
      }
      if (keep.size >= KEEP) break;
    }
    return { nodes: [...keep.values()] };
  }
  if (tool === "stakeholders") {
    const o = out as People;
    const nodes: MapNode[] = o.institution && o.name ? [{ key: o.institution, parent: null, name: o.name, kind: "body" }] : [];
    // the people in the unit Wincent asked about first (its query words in the unit's name or the role)
    const q = words(String(args.query ?? ""));
    const fit = (p: { unit: string; role: string }) => { const w = words(`${p.unit} ${p.role}`); return [...q].filter((x) => w.has(x)).length; };
    const scored = (o.people ?? []).filter((p) => p.holder).map((p, i) => ({ p, i, f: fit(p) }));
    // when some unit fits the question, the ones that fit nothing (HR, budget...) are not what was asked
    const anyFit = scored.some((x) => x.f > 0);
    const people = scored.filter((x) => !anyFit || x.f > 0).sort((a, b) => b.f - a.f || a.i - b.i).slice(0, 8)
      .map(({ p }) => ({ holder: p.holder as string, role: p.role, unit_key: p.unit_key, unit: p.unit }));
    return { nodes, people };
  }
  return {};
}

/** The tree on the page: everything found so far, in the order it arrived. */
export type LiveMap = { nodes: MapNode[]; people: MapPerson[]; pending: { id: string; label: string }[]; order: string[] };
export const emptyMap = (): LiveMap => ({ nodes: [], people: [], pending: [], order: [] });

export function mergeMap(m: LiveMap, ev: MapEvent): LiveMap {
  const pending = ev.done ? m.pending.filter((p) => p.id !== ev.id)
    : ev.lookup && !m.pending.some((p) => p.id === ev.id) ? [...m.pending, { id: ev.id, label: ev.lookup }] : m.pending;
  const nodes = [...m.nodes];
  const order = [...m.order];
  const at = new Map(nodes.map((n, i) => [n.key, i]));
  for (const n of ev.nodes ?? []) {
    const i = at.get(n.key);
    if (i === undefined) { at.set(n.key, nodes.length); nodes.push(n); order.push(n.key); }
    // a stakeholders root knows no parent: never overwrite a parent the tree already gave it
    else nodes[i] = { ...nodes[i], parent: nodes[i].parent ?? n.parent, match: nodes[i].match || n.match };
  }
  // a person in a unit no lookup has drawn yet: the unit hangs under the body the lookup was about
  // A people lookup on a whole ministry returns every unit head (HR, budget, legal...): attach people to units the
  // map already shows, and add at most NEW_UNITS new units per lookup (the tool lists the most relevant first).
  const root = ev.nodes?.[0]?.key ?? null;
  const known = new Set(at.keys());
  const added = new Set<string>();
  const take = (ev.people ?? []).filter((p) => {
    if (known.has(p.unit_key) || added.has(p.unit_key)) return true;
    if (added.size >= NEW_UNITS) return false;
    added.add(p.unit_key); return true;
  });
  for (const p of take) {
    if (!at.has(p.unit_key)) { at.set(p.unit_key, nodes.length); nodes.push({ key: p.unit_key, parent: p.unit_key === root ? null : root, name: p.unit, kind: "unit" }); order.push(p.unit_key); }
  }
  const seen = new Set(m.people.map((p) => `${p.unit_key}|${p.holder}`));
  const people = [...m.people, ...take.filter((p) => !seen.has(`${p.unit_key}|${p.holder}`))];
  return { nodes, people, pending, order };
}

/** Rows to draw, depth-first from the tops, each with its depth. */
export function mapRows(m: LiveMap): { node: MapNode; depth: number }[] {
  const keys = new Set(m.nodes.map((n) => n.key));
  const kids = new Map<string | null, MapNode[]>();
  for (const n of m.nodes) {
    const p = n.parent && keys.has(n.parent) ? n.parent : null;
    kids.set(p, [...(kids.get(p) ?? []), n]);
  }
  const out: { node: MapNode; depth: number }[] = [];
  const walk = (p: string | null, d: number) => { for (const n of kids.get(p) ?? []) { if (out.length > 200) return; out.push({ node: n, depth: d }); walk(n.key, d + 1); } };
  walk(null, 0);
  return out;
}

// Where a unit named in a case sits in the map. A case names a unit in its own words ("Bpifrance > Direction
// Innovation"); the map search is fuzzy, so a result is trusted only when its name AND the chain above it agree.
type Named = { name: string };
export type MapHit = { unit: Named; chain: Named[]; people: unknown[] };

const STOP = new Set(["the", "and", "for", "des", "del", "della", "der", "die", "und", "für", "von", "une", "les", "per"]);
const words = (s: string) => new Set(s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w)));
/** How well a map result fits a unit named in a case: name likeness (0-1, Jaccard on words) and the share of the
 *  bodies above it in the case that the result's own chain also names. */
export function chainMatch(label: string, above: string[], r: MapHit): { name: number; above: number; score: number } {
  const a = words(label), b = words(r.unit.name);
  const inter = [...a].filter((w) => b.has(w)).length;
  const name = a.size + b.size - inter ? inter / (a.size + b.size - inter) : 0;
  const chain = words(r.chain.map((n) => n.name).join(" "));
  const hits = above.filter((x) => [...words(x)].some((w) => chain.has(w))).length;
  const ab = above.length ? hits / above.length : 0;
  return { name, above: ab, score: 3 * name + ab + (r.people.length ? 0.1 : 0) };
}

/** Good enough to open the map on it: the names mostly agree, and the chain above agrees too (or the name is exact). */
export const goodMatch = (m: { name: number; above: number }) => m.name >= 0.5 && (m.above > 0 || m.name >= 0.99);

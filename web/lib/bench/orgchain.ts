// The org chain's point (owner 6 Dec: "a way better way of highlighting, in hierarchies, the exact unit they need
// to speak to"): the target unit, the path from the top down to it, and the person to speak to there.
import type { Hierarchy, HierNode, Institution } from "./board";

const norm = (s: string) => (s ?? "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

/** A single path: one root and no node with two children. */
export function isChain(h: Hierarchy): boolean {
  const roots = h.nodes.filter((n) => !n.parent || !h.nodes.some((x) => x.id === n.parent));
  if (roots.length !== 1) return false;
  const kids = new Map<string, number>();
  for (const n of h.nodes) if (n.parent) kids.set(n.parent, (kids.get(n.parent) ?? 0) + 1);
  return [...kids.values()].every((c) => c <= 1);
}

/** The target: a node marked `target`, else the deepest node of a chain; null for an unmarked tree. */
/** Kinds you cannot speak to: a programme, an instrument or a channel is what a body runs, not who decides. */
const NOT_A_BODY = new Set(["programme", "instrument", "channel"]);

export function targetNode(h: Hierarchy): HierNode | null {
  const marked = h.nodes.find((n) => n.target);
  if (marked) return marked;
  if (!isChain(h)) return null;
  // the deepest BODY on the path (a unit, directorate, institution...): the programmes below it are what it runs
  const hasChild = new Set(h.nodes.map((n) => n.parent).filter(Boolean));
  const leaf = h.nodes.find((n) => !hasChild.has(n.id));
  if (!leaf) return null;
  const path = pathTo(h, leaf.id);
  return [...path].reverse().find((n) => !NOT_A_BODY.has(n.kind)) ?? leaf;
}

/** What the target runs: the programmes and instruments below it on the chain. */
export function runsBelow(h: Hierarchy, target: HierNode): HierNode[] {
  const kids = (id: string) => h.nodes.filter((n) => n.parent === id);
  const out: HierNode[] = [];
  const walk = (id: string) => { for (const k of kids(id)) { out.push(k); walk(k.id); } };
  walk(target.id);
  return out;
}

/** The nodes from the root down to `id`, in order. */
export function pathTo(h: Hierarchy, id: string): HierNode[] {
  const byId = new Map(h.nodes.map((n) => [n.id, n]));
  const out: HierNode[] = [];
  for (let c = byId.get(id); c && out.length < 40; c = c.parent ? byId.get(c.parent) : undefined) out.unshift(c);
  return out;
}

/** Who to speak to at the target: the node's own `person`, else the P1 (then P2) listed for the unit whose name
 *  matches the node (one contains the other, accents and punctuation ignored). */
export function personAt(node: HierNode, people: Institution[] = []): string | null {
  if (node.person) return node.person;
  const label = norm(node.label);
  if (label.length < 4) return null;
  for (const pr of ["P1", "P2"]) {
    for (const inst of people) for (const u of inst.units) {
      const un = norm(u.name);
      if (un.length >= 4 && (un.includes(label) || label.includes(un))) {
        const r = u.roles.find((x) => x.priority === pr);
        if (r) return r.role;
      }
    }
  }
  return null;
}

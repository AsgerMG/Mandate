// LOCAL-ONLY (lib/bench/guard.ts). "Find who decides": a topic in a market -> the matching unit with its org
// chain, and the people there, with the same tools Wincent uses (institution_tree, stakeholders). Read-only.
import { fail, guard, json } from "@/lib/bench/guard";
import { findStakeholders, institutionTree, realCapital } from "@/lib/mandate/agent/capital";

export const dynamic = "force-dynamic";

type TreeNode = { key: string; parent: string | null; kind: string; name: string; remit?: string; match?: boolean; depth?: number };

export async function GET(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  const u = new URL(req.url);
  const market = (u.searchParams.get("market") ?? "").trim();
  const q = (u.searchParams.get("q") ?? "").trim();
  if (!market || q.length < 2) return fail("a market and a topic are needed", 400);
  const noCite = async () => null;
  try {
    const tree = await institutionTree(realCapital, { market, query: q }, noCite) as { nodes?: TreeNode[]; error?: string; query_note?: string };
    if (tree.error) return json({ error: tree.error });
    const nodes = tree.nodes ?? [];
    const hits = nodes.filter((n) => n.match).slice(0, 5);
    const byKey = new Map(nodes.map((n) => [n.key, n]));
    const chainOf = (k: string) => { const out: TreeNode[] = []; for (let c = byKey.get(k); c && out.length < 12; c = c.parent ? byKey.get(c.parent) : undefined) out.unshift(c); return out; };
    const results = [];
    for (const h of hits) {
      const people = await findStakeholders(realCapital, { market, institution: h.key }, noCite) as { people?: { role: string; holder: string | null; unit: string; as_of: string; seniority: string }[] };
      results.push({ unit: h, chain: chainOf(h.key), people: (people.people ?? []).filter((p) => p.holder).slice(0, 4) });
    }
    // the most useful answer first: a named person, then the deepest unit (closest to who handles it)
    results.sort((a, b) => Number(b.people.length > 0) - Number(a.people.length > 0) || b.chain.length - a.chain.length);
    return json({ market, q, results, note: tree.query_note ?? null });
  } catch (e) {
    return fail(`the map could not be searched: ${(e as Error).message}`, 500);
  }
}

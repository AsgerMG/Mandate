// LOCAL-ONLY (lib/bench/guard.ts). The drill-down explorer: a market's top, or a node -> its path, its child units
// (with what sits below each) and the people AT that node only. Read-only.
import { fail, guard, json } from "@/lib/bench/guard";
import { drillDown, realCapital } from "@/lib/mandate/agent/capital";

export const dynamic = "force-dynamic";

export async function GET(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  const u = new URL(req.url);
  const market = (u.searchParams.get("market") ?? "").trim().toUpperCase();
  if (!["DE", "FR", "IT", "UK", "EU"].includes(market)) return fail("market must be DE, FR, IT, UK or EU", 400);
  try { return json(await drillDown(realCapital, market, u.searchParams.get("node"))); }
  catch (e) { return fail(`the map could not be read: ${(e as Error).message}`, 500); }
}

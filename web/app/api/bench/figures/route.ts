// LOCAL-ONLY (lib/bench/guard.ts). The opening screen's live figures: bodies, units, named people and units
// with a remit, per focus market (DE, FR, IT, UK, EU). Read-only.
import { fail, guard, json } from "@/lib/bench/guard";
import { graphFigures } from "@/lib/mandate/agent/capital";

export const dynamic = "force-dynamic";

export async function GET(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  try { return json({ markets: await graphFigures() }); }
  catch (e) { return fail(`figures could not be read: ${(e as Error).message}`, 500); }
}

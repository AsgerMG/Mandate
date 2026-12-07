// LOCAL-ONLY (lib/bench/guard.ts). Mandates (pa_os.md §2: the client level
// above conversations), stored outside the repo. GET lists them with what
// landed across their conversations; POST creates one; PATCH edits one.
import { fail, guard, json, readJson } from "@/lib/bench/guard";
import { BRAINS, isId, rollup, validateMandateInput, type BenchMandate } from "@/lib/bench/model";
import { getMandate, listConversations, listMandates, newId, nowIso, saveMandate, summarise } from "@/lib/bench/store";
import { isRunning } from "@/lib/bench/turns";
import { CharterSchema, parseSetup, verifyQuotes, WORKSTREAM_STATUS, WorkstreamDraftSchema, type SetupProposal, type Workstream } from "@/lib/bench/setup";
import { listFiles, textPath } from "@/lib/bench/mandatefiles";
import { readFileSync, existsSync } from "node:fs";
import { z } from "zod";
import { updateConversation } from "@/lib/bench/store";

/** The latest setup conversation's proposal, its quotes checked against the mandate's files. */
function setupOf(id: string, convs: ReturnType<typeof listConversations>) {
  const setup = convs.filter((c) => c.kind === "setup").sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
  if (!setup) return null;
  const reply = [...setup.messages].reverse().find((m) => m.role === "agent" && m.text);
  const parsed = reply ? parseSetup(reply.text) : null;
  let proposal: SetupProposal | null = null;
  if (parsed?.ok) {
    const texts = Object.fromEntries(listFiles(id).map((f) => [f.name, existsSync(textPath(id, f)) ? readFileSync(textPath(id, f), "utf8") : ""]));
    proposal = verifyQuotes(parsed.value, texts);
  }
  return { conversation: setup.id, running: isRunning(setup.id), proposal, error: parsed && !parsed.ok ? parsed.error : null,
    summary: reply ? reply.text.replace(/```mandate-setup[\s\S]*?```/g, "").trim().slice(0, 1500) : "" };
}


export const dynamic = "force-dynamic";

export async function GET(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  const id = new URL(req.url).searchParams.get("id");
  if (id !== null) {
    if (!isId(id)) return fail("bad id");
    const m = getMandate(id);
    if (!m) return fail("no such mandate", 404);
    const convs = listConversations({ mandate_id: id });
    const work = convs.filter((c) => c.kind !== "setup");
    const byStream = Object.fromEntries((m.workstreams ?? []).map((w) => [w.id, rollup(work.filter((c) => c.workstream_id === w.id))]));
    return json({ mandate: m, rollup: rollup(work), streams: byStream, setup: setupOf(id, convs), conversations: work.map((c) => summarise(c, isRunning(c.id))) });
  }
  const all = listConversations();
  return json({
    mandates: listMandates().map((m) => {
      const convs = all.filter((c) => c.mandate_id === m.id);
      const r = rollup(convs);
      return {
        mandate: m, conversations: convs.length,
        decisions: r.decisions.slice(-3).map((d) => d.text), steps: r.steps.slice(-3).map((d) => d.text),
        counts: { decisions: r.decisions.length, steps: r.steps.length, flags: r.flags.length, watches: r.watches.length },
        last_activity: r.last_activity && r.last_activity > m.updated_at ? r.last_activity : m.updated_at,
      };
    }),
  });
}

export async function POST(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  const body = await readJson(req, 20_000);
  const v = validateMandateInput(body);
  if (!v.ok) return fail(v.error);
  const now = nowIso();
  const m: BenchMandate = {
    id: newId("m"), portfolio_id: "default", client: "", brief: "", markets: [], status: "active", profile: "", brains: [...BRAINS],
    ...v.value, created_at: now, updated_at: now,
  };
  saveMandate(m);
  return json({ mandate: m }, 201);
}

export async function PATCH(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  const body = await readJson(req, 200_000);
  if (!body || !isId(body.id)) return fail("bad id");
  const m = getMandate(body.id);
  if (!m) return fail("no such mandate", 404);
  // move a conversation into a workstream (or back to the mandate in general)
  if (typeof body.moveConversation === "string") {
    if (!isId(body.moveConversation)) return fail("bad conversation id");
    const ws = body.toWorkstream === null ? null : String(body.toWorkstream ?? "");
    if (ws !== null && !(m.workstreams ?? []).some((w) => w.id === ws)) return fail("no such workstream");
    const c = updateConversation(body.moveConversation, (x) => { if (x.mandate_id === m.id) x.workstream_id = ws; });
    return c ? json({ ok: true }) : fail("no such conversation", 404);
  }
  const v = validateMandateInput(body, true);
  if (!v.ok) return fail(v.error);
  const extra: Partial<BenchMandate> = {};
  if (body.charter !== undefined) {
    const c = CharterSchema.safeParse(body.charter);
    if (!c.success) return fail(`charter: ${c.error.issues[0]?.message}`);
    extra.charter = c.data;
  }
  if (body.workstreams !== undefined) {
    const W = z.array(WorkstreamDraftSchema.extend({ id: z.string().max(60).optional(), status: z.enum(WORKSTREAM_STATUS).optional(), created_at: z.string().max(40).optional() })).max(12);
    const w = W.safeParse(body.workstreams);
    if (!w.success) return fail(`workstreams: ${w.error.issues[0]?.message}`);
    const now = nowIso();
    // ids kept for workstreams that exist (their conversations stay attached); new ones get an id
    extra.workstreams = w.data.map((x): Workstream => ({ ...x, id: x.id && /^w-[a-z0-9-]+$/.test(x.id) ? x.id : newId("w"), status: x.status ?? "active", created_at: x.created_at ?? now }));
  }
  const next: BenchMandate = { ...m, ...v.value, ...extra, updated_at: nowIso() };
  saveMandate(next);
  return json({ mandate: next });
}

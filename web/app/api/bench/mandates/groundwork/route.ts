// LOCAL-ONLY (lib/bench/guard.ts). Start the groundwork of a mandate's workstreams (owner 7 Dec: "you do most of the
// analyst work ... when I go in, the ground work is done"): one unattended conversation per workstream, with its
// brain, queued to run one at a time (lib/bench/queue.ts). POST {id, workstream?}: all workstreams without
// groundwork, or that one again.
import { fail, guard, json, readJson } from "@/lib/bench/guard";
import { isId, type BenchConversation } from "@/lib/bench/model";
import { getMandate, newId, nowIso, saveConversation, saveMandate } from "@/lib/bench/store";
import { groundworkPrompt } from "@/lib/bench/actions";
import { SYNTHESIS_TITLE } from "@/lib/bench/synthesis";
import { enqueue, isLimit, pump, queueState, requeueFailed } from "@/lib/bench/queue";
import { listConversations } from "@/lib/bench/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  const body = await readJson(req, 5_000);
  if (!body || !isId(body.id)) return fail("bad id");
  const m = getMandate(body.id);
  if (!m) return fail("no such mandate", 404);
  // put this mandate's runs that the plan's usage limit stopped back in the queue (run here, in the server)
  // only the "This week" list again (after the groundwork changed)
  if (body.synthesis === true) {
    const now = nowIso();
    const syn: BenchConversation = {
      id: newId("c"), mandate_id: m.id, workstream_id: null, agent: "wincent", brain: "wincent", kind: "chat", title: `${SYNTHESIS_TITLE}: ${m.client}`.slice(0, 120),
      session_id: null, messages: [], cites: {}, sources: [], saved: [], created_at: now, updated_at: now,
    };
    saveConversation(syn);
    saveMandate({ ...m, synthesis: syn.id, updated_at: now });
    enqueue(syn.id, "(built when it starts)", { kind: "synthesis", mandate: m.id });
    return json({ queued: [syn.id] });
  }
  if (body.retryFailed === true) {
    const mine = new Set(listConversations({ mandate_id: m.id }).map((c) => c.id));
    const n = requeueFailed((it) => mine.has(it.conversation) && isLimit(it.error ?? ""));
    pump();
    return json({ requeued: n });
  }
  const only = typeof body.workstream === "string" ? body.workstream : null;
  const streams = (m.workstreams ?? []).filter((w) => w.status === "active" && (only ? w.id === only : !w.groundwork || queueState(w.groundwork).state === "none"));
  if (!streams.length) return json({ queued: [] });
  const now = nowIso();
  const queued: string[] = [];
  const next = { ...m, workstreams: [...(m.workstreams ?? [])] };
  for (const w of streams) {
    const conv: BenchConversation = {
      id: newId("c"), mandate_id: m.id, workstream_id: w.id, agent: w.brain, brain: w.brain, kind: "chat", title: `Groundwork: ${w.title}`.slice(0, 120),
      session_id: null, messages: [], cites: {}, sources: [], saved: [], created_at: now, updated_at: now,
    };
    saveConversation(conv);
    next.workstreams = next.workstreams.map((x) => (x.id === w.id ? { ...x, groundwork: conv.id } : x));
    queued.push(conv.id);
  }
  // after the groundwork, one "This week" list across the workstreams (its message is built when it starts)
  const syn: BenchConversation = {
    id: newId("c"), mandate_id: m.id, workstream_id: null, agent: "wincent", brain: "wincent", kind: "chat", title: `${SYNTHESIS_TITLE}: ${m.client}`.slice(0, 120),
    session_id: null, messages: [], cites: {}, sources: [], saved: [], created_at: now, updated_at: now,
  };
  saveConversation(syn);
  saveMandate({ ...next, synthesis: syn.id, updated_at: now });
  for (const [i, w] of streams.entries()) enqueue(queued[i], groundworkPrompt(w, m.client));
  enqueue(syn.id, "(built when it starts)", { kind: "synthesis", mandate: m.id });
  return json({ queued: [...queued, syn.id] });
}

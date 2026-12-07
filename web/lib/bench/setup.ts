// Mandate setup (owner 7 Dec: "a proper setup for each mandate where I upload proposal and contract and from there
// we create workstreams ... so all chats and flows are not in one place but in different projects under each
// workflow"). pa_os.md W1 (onboard a mandate): from the client's documents, a charter (objectives, scope, red
// lines, jurisdictions), 3-6 files (here: workstreams) and questions for the client; the human approves.
// A brain drafts it as one ```mandate-setup block; every item quotes the sentence of the proposal or contract it
// comes from, and the app checks each quote is really in the files before the owner sees it. Pure: the page uses it.
import { z } from "zod";
import { BRAINS } from "./model";

export const WORKSTREAM_STATUS = ["active", "paused", "done"] as const;
const t = (max: number) => z.string().trim().max(max);
const Quote = z.object({ file: t(200), quote: t(600) });
const Deliverable = z.object({ what: t(300), due: t(40).optional() });

export const CharterSchema = z.object({
  objectives: t(2000), scope: t(2000), out_of_scope: t(2000).default(""), red_lines: t(2000).default(""),
  markets: z.array(t(60)).max(20).default([]), deliverables: z.array(Deliverable).max(20).default([]),
  term: t(200).optional(), from: z.array(Quote).max(20).default([]),
});
export const WorkstreamDraftSchema = z.object({
  title: t(120).min(2), goal: t(800), brain: z.enum(BRAINS).default("wincent"),
  deliverables: z.array(Deliverable).max(12).default([]), from: z.array(Quote).max(10).default([]),
});
export const SetupSchema = z.object({
  charter: CharterSchema, workstreams: z.array(WorkstreamDraftSchema).min(1).max(8), questions: z.array(t(500)).max(10).default([]),
});

export type Quote = z.infer<typeof Quote> & { found?: boolean };
export type Deliverable = z.infer<typeof Deliverable>;
export type Charter = Omit<z.infer<typeof CharterSchema>, "from"> & { from: Quote[] };
export type WorkstreamDraft = Omit<z.infer<typeof WorkstreamDraftSchema>, "from"> & { from: Quote[] };
export type SetupProposal = { charter: Charter; workstreams: WorkstreamDraft[]; questions: string[] };
export type Workstream = WorkstreamDraft & { id: string; status: (typeof WORKSTREAM_STATUS)[number]; created_at: string;
  /** the conversation that did this workstream's groundwork after setup */
  groundwork?: string };

const BLOCK = /```mandate-setup\s*\n([\s\S]*?)\n```/g;

/** The last ```mandate-setup block in a reply, validated; or why it could not be read. */
export function parseSetup(text: string): { ok: true; value: SetupProposal } | { ok: false; error: string } | null {
  const blocks = [...text.matchAll(BLOCK)];
  if (!blocks.length) return null;
  let raw: unknown;
  try { raw = JSON.parse(blocks[blocks.length - 1][1]); } catch (e) { return { ok: false, error: `the setup block is not valid JSON (${(e as Error).message})` }; }
  const v = SetupSchema.safeParse(raw);
  if (!v.success) return { ok: false, error: v.error.issues.slice(0, 3).map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") };
  return { ok: true, value: v.data };
}

const norm = (s: string) => s.normalize("NFKC").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();

/** Mark each quote found or not in the text of the files (name -> text). A quote not found is shown as such. */
export function verifyQuotes(p: SetupProposal, texts: Record<string, string>): SetupProposal {
  const all = Object.fromEntries(Object.entries(texts).map(([k, v]) => [k, norm(v)]));
  const check = (q: Quote): Quote => {
    const n = norm(q.quote).replace(/^\.\.\.|\.\.\.$|…/g, "").trim();
    const inFile = all[q.file] ?? Object.entries(all).find(([k]) => k.toLowerCase().includes(q.file.toLowerCase()) || q.file.toLowerCase().includes(k.toLowerCase()))?.[1];
    const found = n.length >= 8 && (inFile ? inFile.includes(n) : Object.values(all).some((x) => x.includes(n)));
    return { ...q, found };
  };
  return {
    charter: { ...p.charter, from: p.charter.from.map(check) },
    workstreams: p.workstreams.map((w) => ({ ...w, from: w.from.map(check) })),
    questions: p.questions,
  };
}

/** The instruction for the setup turn: read the proposal and the contract, return the block. */
export const SETUP_PROMPT = `Set up this mandate from its documents (pa_os.md W1, onboarding). Read EVERY client file listed above, above all the proposal and the contract (engagement letter, statement of work). Then reply with:
1. Two or three plain sentences: what we were hired to do, by when, and anything in the contract that limits us.
2. One \`\`\`mandate-setup block of JSON, exactly this shape:
{"charter": {"objectives": "...", "scope": "...", "out_of_scope": "...", "red_lines": "...", "markets": ["FR","EU"], "deliverables": [{"what": "...", "due": "2027-01-31"}], "term": "start and end, notice", "from": [{"file": "<file name>", "quote": "<verbatim sentence>"}]},
 "workstreams": [{"title": "short name, e.g. 'Bpifrance innovation aid'", "goal": "what done looks like for this workstream", "brain": "wincent" or "regina", "deliverables": [{"what": "...", "due": "..."}], "from": [{"file": "...", "quote": "..."}]}],
 "questions": ["what you need the owner or the client to answer before work starts"]}
Rules: 3 to 6 workstreams, each a separate stream of work the contract or proposal actually commits us to (a funding route or application, a status to obtain, a regulatory file, a stakeholder campaign), never a generic phase like "research". Every charter field and every workstream carries at least one verbatim quote from the file it comes from (copy the sentence exactly; the app checks it). What the documents do not say stays empty or becomes a question: never invent a fee, a date, a deliverable or a client decision. Dates as YYYY-MM-DD when the document gives one. Fees and payment terms are not needed.`;

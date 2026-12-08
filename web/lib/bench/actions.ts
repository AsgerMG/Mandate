// The groundwork and what it leaves for the owner (owner 7 Dec: "I put in a proposal and a contract, you create the
// workstreams and do most of the analyst work across Regina and Wincent ... when I go in, the ground work is done and
// I operationalise: send this person an email, send this brief to the founder, engage with this unit and present
// them this"). pa_os.md §2 actions/drafts: the agent drafts, a human sends (never the app).
// A groundwork reply ends with one ```mandate-actions block; the page shows each action with its draft, and the
// owner marks it sent or not now. Pure: the page uses it.
import { z } from "zod";

export const ACTION_KINDS = ["email", "brief", "meeting", "call", "submit", "prepare"] as const;
export const ACTION_STATUS = ["ready", "sent", "later", "dropped"] as const;
const t = (max: number) => z.string().trim().max(max);

export const ActionSchema = z.object({
  kind: z.enum(ACTION_KINDS),
  /** one line in the imperative, e.g. "Email Dr. Alm, Head of Unit I B 3 (BMWE), to request a pre-application call" */
  title: t(240).min(5),
  to: z.object({ name: t(160).optional(), role: t(200).optional(), unit: t(240).optional(), institution: t(200).optional(),
    /** the official route: a published functional mailbox, contact form or page (never a guessed personal address) */
    channel: t(400).optional() }).default({}),
  why: t(600),
  due: t(40).optional(),
  draft: z.object({ subject: t(300).optional(), body: t(12000) }),
  /** where the person or the fact comes from: [cN]/[wN] ids or URLs */
  sources: z.array(t(400)).max(10).default([]),
});
export type Action = z.infer<typeof ActionSchema>;
export type ActionState = { status: (typeof ACTION_STATUS)[number]; body?: string; subject?: string; at: string };
export type ActionView = Action & { key: string; conversation: string; workstream: string | null; state: ActionState | null };

const BLOCK = /```mandate-actions\s*\n([\s\S]*?)\n```/g;

/** The actions of a reply (the last block), each validated; invalid ones are left out with a count. */
export function parseActions(text: string): { actions: Action[]; invalid: number } {
  const blocks = [...text.matchAll(BLOCK)];
  if (!blocks.length) return { actions: [], invalid: 0 };
  let raw: unknown;
  try { raw = JSON.parse(blocks[blocks.length - 1][1]); } catch { return { actions: [], invalid: 1 }; }
  const list = Array.isArray(raw) ? raw : (raw as { actions?: unknown[] })?.actions ?? [];
  const actions: Action[] = [];
  let invalid = 0;
  for (const a of list) { const v = ActionSchema.safeParse(a); if (v.success) actions.push(v.data); else invalid++; }
  return { actions, invalid };
}

/** A stable key for an action: its conversation and what it asks (so a re-read keeps the owner's status). */
export function actionKey(conversation: string, a: Pick<Action, "kind" | "title">): string {
  // FNV-1a, twice with different seeds: pure (the page uses it), stable, short
  const s = `${conversation}|${a.kind}|${a.title.toLowerCase()}`;
  const h = (seed: number) => { let x = seed >>> 0; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(16).padStart(8, "0"); };
  return h(2166136261) + h(0x9747b28c);
}

/** Remove the actions block from a reply shown as text (the page draws the actions as cards). */
export const withoutActions = (text: string) => text.replace(BLOCK, "").trim();

/** The instruction that starts a workstream's groundwork, run unattended after setup. */
export function groundworkPrompt(w: { title: string; goal: string }, client: string): string {
  return `GROUNDWORK for the workstream "${w.title}" of the ${client} mandate. Goal: ${w.goal}
You are working unattended: the owner is not here to answer, so do not stop to ask. Do the analyst work a senior public-affairs team would have ready before the owner's first move, inside the charter's scope and red lines:
1. The route: the programme, rule or file this workstream turns on, its eligibility and timing, from the official pages (cite).
2. Who decides, down to the unit and the person: the ministry or body, the department, the unit that owns it and the person in post. Use institution_tree and stakeholders first; when the map does not have it, research it online on the official org chart or page (cite it, name as printed). Include the operational body that runs the call (agency, promotional bank) and its unit.
3. Around it: the political side where it matters (the minister's office, the parliamentary committee or rapporteur), relevant regional bodies, and the media or trade outlets that cover this topic (outlet and section, a named journalist only when they bylined on it recently, cited).
4. What the client must have ready (documents, figures, statuses) and the deadlines.
Write the result as a short brief (the write-brief format, page one at most 450 words), then end with ONE \`\`\`mandate-actions block: a JSON array of 3 to 8 actions the owner can execute this week, most important first. Each action:
{"kind": "email"|"brief"|"meeting"|"call"|"submit"|"prepare", "title": "imperative, one line, naming the person, role and unit", "to": {"name": "...", "role": "...", "unit": "...", "institution": "...", "channel": "the official route: a published functional mailbox, contact form or page URL"}, "why": "one or two sentences: what it unlocks", "due": "YYYY-MM-DD if there is a reason for that date", "draft": {"subject": "...", "body": "the full ready-to-send text, in the recipient's language, signed by the owner on behalf of the client"}, "sources": ["[c3]", "https://..."]}
Include one action of kind "brief" addressed to the client's founder: the brief in plain words, what we need from them and by when. Every figure or condition you write with a source must be on that source's page (an amount not on the official page is dropped or marked unverified with where it comes from); a contact route is the published one, never "to confirm" (if the page refuses automated reads, say which page the owner opens and what to click). Never invent a person, an address or a client fact: a person you could not confirm is left as the unit ("the head of unit") and the channel is the unit's published contact. Respect the red lines (for instance, no contact with a public body without the client's written approval: then the action is to ask the founder for it first).`;
}

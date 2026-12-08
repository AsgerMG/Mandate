// "This week" for a mandate: the groundwork of every workstream turned into ONE list for the owner (8 Dec: the first
// groundwork gave 28 actions, five briefs to the same founders, two emails to the same Bpifrance office, and internal
// hand-offs; a senior team hands the partner one list). Run by the queue after the last groundwork. Server only.
import { getMandate, listConversations } from "./store";
import { parseActions, withoutActions } from "./actions";

const pageOne = (text: string) => {
  const t = withoutActions(text).replace(/```mandate-board[\s\S]*?```/g, "");
  const start = t.search(/^# /m);
  const body = start >= 0 ? t.slice(start) : t;
  const cut = body.search(/^## Detail/m);
  return (cut > 0 ? body.slice(0, cut) : body).trim().slice(0, 6000);
};

/** The synthesis instruction, built when it runs (so it reads the finished groundwork). */
export function synthesisPrompt(mandateId: string): string {
  const m = getMandate(mandateId);
  if (!m) return "The mandate no longer exists: reply only 'nothing to do'.";
  const parts: string[] = [];
  for (const w of m.workstreams ?? []) {
    const c = listConversations({ mandate_id: m.id }).find((x) => x.id === w.groundwork);
    const reply = c && [...c.messages].reverse().find((x) => x.role === "agent" && x.text.includes("```mandate-actions"));
    if (!reply) continue;
    parts.push(`### Workstream: ${w.title}\n${pageOne(reply.text)}\n\nIts drafted actions (JSON):\n${JSON.stringify(parseActions(reply.text).actions)}`);
  }
  return `THIS WEEK for the ${m.client} mandate: turn the groundwork of its workstreams (below) into ONE list the owner works through, as a senior partner's assistant would hand it over. You are unattended: do not ask.
Rules:
- ONE brief to the founders (kind "brief"), covering every workstream: the plan in plain words (lead route first), the decisions we need from them, the facts and documents we need (merged, no repeats), the written approvals the charter requires, and one date. Never several briefs to the same people.
- ONE action per external body or person: merge contacts to the same office or person (for instance two requests to the same Bpifrance office become one email covering both subjects). Keep every hold ("only after the founders approve in writing").
- No internal hand-offs (to Wincent, Regina, the Mandate team): the platform does those itself. Only what the OWNER does (send, call, meet, submit, prepare with the client).
- Keep the drafts' substance, names, channels and sources from the workstreams; do not add facts. Order by what unlocks the most, soonest; 4 to 8 actions.
- In each action's "why", start with the workstream(s) it serves in brackets, e.g. "[Bpifrance aid, Innov'up] ...".
Reply with three plain sentences on where the mandate stands, then ONE \`\`\`mandate-actions block (same JSON shape as the workstreams').

${parts.join("\n\n---\n\n")}`;
}

export const SYNTHESIS_TITLE = "This week";
export const isSynthesisTitle = (t: string) => t.startsWith(SYNTHESIS_TITLE);

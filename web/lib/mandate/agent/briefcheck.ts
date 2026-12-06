// check_brief: the pre-send check as CODE, not an instruction (6 Dec: both example briefs broke the written
// pre-send test: page one over 450 words, a front the client named left out, the region never worked). The brain
// calls it before sending and fixes every problem it returns.

const BOARD = /```mandate-board[\s\S]*?```/g;
const words = (s: string) => (s.replace(BOARD, " ").replace(/\[[cw]\d+\]/g, " ").match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) ?? []).length;
const fold = (s: string) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** A line's heading level: "## Title" counts its #s; a line opening with a bold label ("**Who to talk to**")
 *  is a heading too (level 5: it ends at any heading or the next bold label). 0 = not a heading. */
const headLevel = (l: string) => { const m = l.match(/^(#{1,4})\s/); return m ? m[1].length : /^\*\*[^*]{2,80}\*\*/.test(l) ? 5 : 0; };

/** The text of the section whose heading matches `re` (the rest of the heading line included), up to the next
 *  heading of the same or higher level. */
function section(text: string, re: RegExp): string | null {
  const lines = text.split("\n");
  const i = lines.findIndex((l) => headLevel(l) > 0 && re.test(l));
  if (i < 0) return null;
  const level = headLevel(lines[i]);
  const out: string[] = [lines[i].replace(/^#{1,4}\s|^\*\*[^*]+\*\*/, "")];
  for (const l of lines.slice(i + 1)) { const h = headLevel(l); if (h && h <= level) break; out.push(l); }
  return out.join("\n");
}

/** How a focus market is also written: a row naming the adjective or the code counts for the country. */
const ALIASES: Record<string, string[]> = {
  germany: ["german", "deutschland"], france: ["french"], italy: ["italian", "italia"],
  "united kingdom": ["uk", "british", "britain"], uk: ["united kingdom", "british"], "european union": ["eu", "european"], eu: ["european union", "european"],
};

const REGIONAL = /(region|regional|regione|r[eé]gion|land\b|l[aä]nder|state economy|state'?s|bundesland|conseil r[eé]gional|agenc|devolved|scotland|wales|county|combined authority|metro mayor)/i;

export function checkBrief(input: { text: string; fronts?: string[]; kind?: "brief" | "turn" }): { ok: boolean; problems: string[]; words: number } {
  const text = (input.text ?? "").replace(BOARD, "");
  const problems: string[] = [];
  if (input.kind === "turn") {
    const prose = text.split(/\n\s*(?:#{1,4}\s*|\*\*)?Sources(?:\*\*)?\s*:?\s*\n/i)[0];
    const n = words(prose);
    if (n > 250) problems.push(`The turn's prose is ${n} words; keep it under about 250 (the structure goes on the board).`);
    return { ok: !problems.length, problems, words: n };
  }
  // the brief starts at its title: a note to the client above it is not page one
  const title = text.search(/^#\s/m);
  const brief = title > 0 ? text.slice(title) : text;
  const page1 = brief.split(/\n#{1,3}\s*Detail\b/i)[0];
  const n = words(page1);
  if (n > 450) problems.push(`Page one is ${n} words; trim it to 450 (move detail under "## Detail").`);
  const need: [string, RegExp][] = [["The answer", /answer/i], ["Your next three moves", /next three moves|next moves/i], ["Who to talk to", /who to talk to/i], ["What to expect", /what to expect/i], ["What we need you to decide", /decide/i]];
  for (const [label, re] of need) if (section(page1, re) === null) problems.push(`Page one has no "${label}" section.`);
  const moves = section(page1, /next three moves|next moves/i);
  if (moves) {
    // a move is its numbered line plus the lines indented under it (sub-bullets carry dates too)
    const items: string[] = [];
    for (const l of moves.split("\n")) {
      if (/^\d+\.\s/.test(l.trimStart()) && !/^\s{2,}/.test(l)) items.push(l);
      else if (items.length && /^\s+\S/.test(l)) items[items.length - 1] += "\n" + l;
    }
    if (items.length !== 3) problems.push(`"Your next three moves" has ${items.length} numbered moves; give exactly three.`);
    items.forEach((l, k) => { if (!/\b(by|before|this week|today|tomorrow|end of|within|until)\b/i.test(l)) problems.push(`Move ${k + 1} has no date ("by 13 Dec", "this week").`); });
  }
  const who = section(page1, /who to talk to/i) ?? "";
  const rows = who.split("\n").filter((l) => /^\s*\|/.test(l) && !/^\s*\|\s*-/.test(l)).slice(1);
  if (who && !rows.length) problems.push(`"Who to talk to" has no table rows.`);
  for (const f of input.fronts ?? []) {
    const ff = fold(f).trim(); if (!ff) continue;
    const names = [ff, ...(ALIASES[ff] ?? [])];
    const inTable = rows.some((r) => names.some((x) => new RegExp(`\\b${x}\\b`).test(fold(r))));
    // parked: a line naming it with the reason, or a line naming it under a "Parked / Later / Watch" label
    const lines = page1.split("\n");
    const PARK = /(park|not now|later|shut|watch|after (the )?close|not yet)/i;
    const underParked = lines.some((l, k) => names.some((x) => new RegExp(`\\b${x}\\b`).test(fold(l)))
      && (PARK.test(l) || lines.slice(Math.max(0, k - 6), k).some((b) => headLevel(b) > 0 && PARK.test(b))));
    if (!inTable && !underParked)
      problems.push(`The client named "${f}" but page one has no row for it in "Who to talk to" and no line saying why it is parked.`);
  }
  if (rows.length && !rows.some((r) => REGIONAL.test(r))) problems.push(`"Who to talk to" has no regional body (region, Land, regional agency): work the client's own region before parking it.`);
  for (const r of rows) if (/by function/i.test(r) && !/(no (named )?holder|none published|not published)/i.test(r))
    problems.push(`A row is "by function" without saying the stakeholders tool was checked: ${r.slice(0, 80).trim()}…`);
  const unverified = (page1.match(/\(unverified\)/gi) ?? []).length;
  if (unverified > 2) problems.push(`Page one marks ${unverified} facts "unverified"; fetch the official page for the deciding ones before sending.`);
  return { ok: !problems.length, problems, words: n };
}

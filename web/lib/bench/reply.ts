// What a reply shows in the chat (owner 6 Dec: "you should be able to understand it in 1-2 seconds"):
// the prose, without the trailing source list (folded into one line) and without the "see the Board tab"
// pointer lines (the reply's visual sits right under it now).

/** A line that only points the reader at the board ("The board is updated: see the Board tab."). */
const BOARD_POINTER = /^\s*[_*]*\s*the board (is|has been) updated[^\n]*$/gim;
/** Where a trailing source list starts: a "Sources" heading or bold label on its own line. */
const SOURCES_HEAD = /\n\s*(?:#{1,4}\s*|\*\*)?Sources(?:\*\*)?\s*:?\s*\n/i;

export function splitReply(text: string): { body: string; sources: string | null; count: number } {
  const clean = text.replace(BOARD_POINTER, "").replace(/\n{3,}/g, "\n\n");
  const m = SOURCES_HEAD.exec(clean);
  if (!m) return { body: clean.trim(), sources: null, count: 0 };
  const body = clean.slice(0, m.index).trim();
  const sources = clean.slice(m.index + m[0].length).trim();
  const count = sources.split("\n").filter((l) => /^\s*[-*]\s+/.test(l)).length;
  return { body, sources: sources || null, count };
}

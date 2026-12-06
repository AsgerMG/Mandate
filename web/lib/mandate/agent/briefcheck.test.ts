import { describe, expect, it } from "vitest";
import { checkBrief } from "./briefcheck";

const good = `# Brief
## The answer
Lead with GRW in Saxony.
## Your next three moves
1. By 13 Dec: the CFO checks the difficulty test.
2. By 15 Dec: register for the info day.
3. By end of January: brief Unit 33.
## Who to talk to
| Route | Body | Person | Why |
|---|---|---|---|
| GRW, Germany | SMWA > Unit 33, regional economic development | Stephan Stein | Owns the frame |
| Italy | MIMIT > Division for large investments | Valerio Cavazzuti | Runs the contract |
## What to expect
- Steps.
## What we need you to decide
1. The shortlist.
## Detail
Long detail here.`;

describe("check_brief: the pre-send test as code", () => {
  it("passes a brief that meets page one", () => {
    expect(checkBrief({ text: good, fronts: ["Germany", "Italy"] })).toMatchObject({ ok: true, problems: [] });
  });
  it("flags a named front with no row and no parked line", () => {
    const r = checkBrief({ text: good, fronts: ["Germany", "Italy", "United Kingdom"] });
    expect(r.ok).toBe(false);
    expect(r.problems.join(" ")).toMatch(/United Kingdom/);
  });
  it("accepts a front parked on page one with the reason", () => {
    const parked = good.replace("## What to expect", "United Kingdom: parked, the UK funds no plant abroad.\n## What to expect");
    expect(checkBrief({ text: parked, fronts: ["United Kingdom"] }).problems.filter((p) => p.includes("United Kingdom"))).toEqual([]);
  });
  it("counts page one and flags it over 450 words", () => {
    const long = good.replace("Lead with GRW in Saxony.", "word ".repeat(500));
    expect(checkBrief({ text: long }).problems[0]).toMatch(/Page one is \d+ words/);
  });
  it("reads bold-label sections and the country's adjective", () => {
    const bold = good.replace(/^## (The answer|Your next three moves|Who to talk to|What to expect|What we need you to decide)$/gm, "**$1**").replace("GRW, Germany", "GRW, German Land");
    expect(checkBrief({ text: bold, fronts: ["Germany", "Italy"] })).toMatchObject({ ok: true });
  });
  it("counts page one from the brief's title, not a note above it", () => {
    expect(checkBrief({ text: "word ".repeat(300) + "\n\n" + good, fronts: ["Germany", "Italy"] }).ok).toBe(true);
  });
  it("reads a move's dates from its sub-bullets, and a front listed under a Parked label", () => {
    const sub = good.replace("3. By end of January: brief Unit 33.", "3. CEO and CFO.\n   - Decide by 11 December.").replace("## What to expect", "**Parked**\n- EU, EIC Accelerator: after close.\n## What to expect");
    expect(checkBrief({ text: sub, fronts: ["Germany", "Italy", "EU"] })).toMatchObject({ ok: true });
  });
  it("flags a long turn", () => {
    expect(checkBrief({ text: "word ".repeat(300), kind: "turn" }).ok).toBe(false);
  });
});

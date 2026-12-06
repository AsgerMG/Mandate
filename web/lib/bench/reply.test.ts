import { describe, expect, it } from "vitest";
import { splitReply } from "./reply";

describe("splitReply: the prose first, the sources folded", () => {
  it("folds a trailing Sources list and drops the board pointer line", () => {
    const r = splitReply("Yes, there is money [c1].\n\n*The board is updated: see the Board tab.*\n\n**Sources**\n\n- [c1] GBER, Art. 6\n- [w2] Förderdatenbank, GRW\n");
    expect(r.body).toBe("Yes, there is money [c1].");
    expect(r.count).toBe(2);
    expect(r.sources).toContain("Förderdatenbank");
  });
  it("leaves a reply without a source list as it is", () => {
    expect(splitReply("Short answer.")).toEqual({ body: "Short answer.", sources: null, count: 0 });
  });
  it("finds a markdown heading too", () => {
    expect(splitReply("Text\n\n## Sources\n- [w1] x").count).toBe(1);
  });
});

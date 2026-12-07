import { describe, expect, it } from "vitest";
import { parseSetup, verifyQuotes } from "./setup";

const block = (o: unknown) => `We were hired to win public funding.\n\n\`\`\`mandate-setup\n${JSON.stringify(o)}\n\`\`\``;
const good = {
  charter: { objectives: "Secure non-dilutive funding", scope: "France and EU", from: [{ file: "contract.pdf", quote: "The Consultant shall prepare the Bpifrance application." }] },
  workstreams: [{ title: "Bpifrance innovation aid", goal: "File the application", brain: "wincent", from: [{ file: "contract.pdf", quote: "prepare the Bpifrance application" }] },
    { title: "EIC Accelerator", goal: "Short proposal", from: [{ file: "proposal.pdf", quote: "We will submit an EIC short application in March." }] }],
  questions: ["Which round?"],
};

describe("mandate setup", () => {
  it("reads the block and fills defaults", () => {
    const r = parseSetup(block(good));
    expect(r?.ok).toBe(true);
    if (r?.ok) { expect(r.value.workstreams[1].brain).toBe("wincent"); expect(r.value.charter.out_of_scope).toBe(""); }
  });
  it("says why a block cannot be read, and nothing when there is none", () => {
    expect(parseSetup("no block here")).toBeNull();
    expect(parseSetup(block({ charter: good.charter, workstreams: [] }))?.ok).toBe(false);
    expect(parseSetup("```mandate-setup\n{not json\n```")?.ok).toBe(false);
  });
  it("checks every quote against the files, tolerant of spacing and curly quotes only", () => {
    const r = parseSetup(block(good));
    if (!r?.ok) throw new Error("parse");
    const v = verifyQuotes(r.value, { "contract.pdf": "Article 2. The Consultant  shall prepare\nthe Bpifrance application.", "proposal.pdf": "We will submit an EIC application." });
    expect(v.charter.from[0].found).toBe(true);
    expect(v.workstreams[0].from[0].found).toBe(true);
    expect(v.workstreams[1].from[0].found).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { actionKey, groundworkPrompt, parseActions, withoutActions } from "./actions";

const a = { kind: "email" as const, title: "Email Dr. Alm, Head of Unit I B 3 (BMWE), to request a call", to: { role: "Head of Unit I B 3", unit: "Unit I B 3", institution: "BMWE", channel: "buero-ib3@bmwk.bund.de" },
  why: "The unit sets the GRW framework.", due: "2026-12-15", draft: { subject: "GRW: request", body: "Sehr geehrter Herr Dr. Alm, ..." }, sources: ["[c47]"] };
const reply = (x: unknown) => `## Brief\nText.\n\n\`\`\`mandate-actions\n${JSON.stringify(x)}\n\`\`\``;

describe("actions", () => {
  it("reads the block, keeps valid actions and counts the invalid", () => {
    const r = parseActions(reply([a, { kind: "fax", title: "x" }]));
    expect(r.actions).toHaveLength(1);
    expect(r.invalid).toBe(1);
    expect(parseActions(reply({ actions: [a] })).actions).toHaveLength(1);
  });
  it("keys an action stably by conversation and what it asks", () => {
    expect(actionKey("c-1", a)).toMatch(/^[0-9a-f]{16}$/);
    expect(actionKey("c-1", a)).toBe(actionKey("c-1", { ...a, title: a.title.toUpperCase() }));
    expect(actionKey("c-1", a)).not.toBe(actionKey("c-2", a));
  });
  it("hides the block from the reply text", () => {
    expect(withoutActions(reply([a]))).toBe("## Brief\nText.");
  });
  it("the groundwork asks for the unit, the person, the red lines and a founder brief", () => {
    const p = groundworkPrompt({ title: "Bpifrance aid", goal: "File it" }, "Lumio");
    for (const w of ["down to the unit", "institution_tree", "red lines", "founder", "Never invent"]) expect(p).toContain(w);
  });
});

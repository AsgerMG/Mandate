import { describe, expect, it } from "vitest";
import { takeaway } from "./takeaway";
import type { Board } from "./board";

describe("takeaway: the visual's point in one line", () => {
  it("says how much of the need is covered", () => {
    const b = { funding_stack: { need: { amount: 25_000_000 }, instruments: [{ id: "g", name: "GRW", type: "grant", amount: 5_000_000, amount_max: 6_250_000, status: "probe" }] } } as unknown as Board;
    expect(takeaway(b, "funding_stack")).toMatch(/of .*25.* covered; .* still open/);
  });
  it("names whom to call first", () => {
    const b = { stakeholders: { institutions: [{ id: "smwa", name: "SMWA", units: [{ id: "u33", name: "Unit 33, regional economic development", roles: [{ id: "s", role: "Stephan Stein, head of unit", priority: "P1" }] }] }] } } as unknown as Board;
    expect(takeaway(b, "stakeholders")).toBe("Call first: Stephan Stein, head of unit (Unit 33, regional economic development)");
  });
  it("names the open doors", () => {
    const b = { routes: { levels: [{ doors: [{ name: "Italy development contract", status: "open" }, { name: "KfW loan", status: "probe" }] }] } } as unknown as Board;
    expect(takeaway(b, "routes")).toBe("1 open: Italy development contract");
  });
});

import { describe, expect, it } from "vitest";
import { isChain, pathTo, personAt, runsBelow, targetNode } from "./orgchain";
import type { Hierarchy, Institution } from "./board";

const chain = { id: "grw", title: "Germany: who owns GRW", cite: [], nodes: [
  { id: "bmwe", label: "Federal Ministry for Economic Affairs and Energy", kind: "ministry", cite: ["c1"] },
  { id: "i", label: "Directorate I: Economic policy", kind: "division", parent: "bmwe", cite: ["c1"] },
  { id: "ib", label: "Sub-directorate I B", kind: "division", parent: "i", cite: ["c1"] },
  { id: "ib3", label: "Unit I B 3: regional structural policy, GRW", kind: "unit", parent: "ib", cite: ["c1"] }] } as unknown as Hierarchy;

describe("the org chain's point", () => {
  it("treats a single path as a chain and its deepest unit as the target", () => {
    expect(isChain(chain)).toBe(true);
    expect(targetNode(chain)?.id).toBe("ib3");
    expect(pathTo(chain, "ib3").map((n) => n.id)).toEqual(["bmwe", "i", "ib", "ib3"]);
  });
  it("never targets a programme: the deepest body on the chain, with what it runs below", () => {
    const eu = { id: "eu", title: "EU", cite: [], nodes: [
      { id: "ec", label: "European Commission", kind: "institution", cite: ["c1"] },
      { id: "cinea", label: "CINEA", kind: "institution", parent: "ec", cite: ["c1"] },
      { id: "if", label: "Innovation Fund call", kind: "programme", parent: "cinea", cite: ["c1"] },
      { id: "topic", label: "Clean-tech manufacturing topic", kind: "instrument", parent: "if", cite: ["c1"] }] } as unknown as Hierarchy;
    expect(targetNode(eu)?.id).toBe("cinea");
    expect(runsBelow(eu, targetNode(eu)!).map((n) => n.id)).toEqual(["if", "topic"]);
  });
  it("uses a node marked target in a tree, and none when unmarked", () => {
    const tree = { ...chain, nodes: [...chain.nodes, { id: "x", label: "Other unit", kind: "unit", parent: "ib", cite: ["c1"] }] } as unknown as Hierarchy;
    expect(targetNode(tree)).toBeNull();
    const marked = { ...tree, nodes: tree.nodes.map((n) => (n.id === "x" ? { ...n, target: true } : n)) } as unknown as Hierarchy;
    expect(targetNode(marked)?.id).toBe("x");
  });
  it("finds the person from the stakeholders when the node names none", () => {
    const people = [{ id: "bmwe", name: "BMWE", units: [{ id: "u", name: "Unit I B 3: regional structural policy, GRW", roles: [{ id: "a", role: "Dr. Alm, head of unit, as of 2026-11-18", priority: "P1" }] }] }] as unknown as Institution[];
    expect(personAt(targetNode(chain)!, people)).toBe("Dr. Alm, head of unit, as of 2026-11-18");
  });
});

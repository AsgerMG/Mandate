import { describe, expect, it } from "vitest";
import { emptyMap, lookupLabel, mapFound, mapRows, mergeMap } from "./livemap";

const tree = { nodes: [
  { key: "de.bmwe", parent: null, name: "BMWE", kind: "ministry" },
  { key: "de.bmwe.i", parent: "de.bmwe", name: "Wirtschaftspolitik", kind: "department" },
  { key: "de.bmwe.i.b3", parent: "de.bmwe.i", name: "Unit I B 3", kind: "unit", match: true },
  { key: "de.bmwe.v", parent: "de.bmwe", name: "Energiepolitik", kind: "department" },
] };

describe("live map", () => {
  it("labels only map lookups", () => {
    expect(lookupLabel("institution_tree", { market: "DE", query: "GRW" })).toBe("looking up “GRW” in Germany");
    expect(lookupLabel("find_instruments", {})).toBeNull();
  });
  it("keeps the matches and their chain, not the whole ministry", () => {
    expect(mapFound("institution_tree", tree).nodes?.map((n) => n.key).sort()).toEqual(["de.bmwe", "de.bmwe.i", "de.bmwe.i.b3"]);
  });
  it("grows a tree: lookup pending, then bodies, then people under their unit", () => {
    let m = mergeMap(emptyMap(), { t: "map", id: "a", lookup: "looking up “GRW” in Germany" });
    expect(m.pending).toHaveLength(1);
    m = mergeMap(m, { t: "map", id: "a", done: true, ...mapFound("institution_tree", tree) });
    expect(m.pending).toHaveLength(0);
    m = mergeMap(m, { t: "map", id: "b", done: true, ...mapFound("stakeholders", { institution: "de.bmwe", name: "BMWE", people: [
      { holder: "Dr. Alm", role: "Head of Unit I B 3", unit: "Unit I B 3", unit_key: "de.bmwe.i.b3" },
      { holder: null, role: "Vacant", unit: "x", unit_key: "x" }] }) });
    expect(m.people.map((p) => p.holder)).toEqual(["Dr. Alm"]);
    expect(mapRows(m).map((r) => `${r.depth}:${r.node.name}`)).toEqual(["0:BMWE", "1:Wirtschaftspolitik", "2:Unit I B 3"]);
  });
  it("hangs a person's unknown unit under the body looked up", () => {
    const m = mergeMap(emptyMap(), { t: "map", id: "c", done: true, ...mapFound("stakeholders", { institution: "fr.bpi", name: "Bpifrance", people: [
      { holder: "P.-F. Fournier", role: "Executive Director", unit: "Direction Innovation", unit_key: "fr.bpi.inno" }] }) });
    expect(mapRows(m).map((r) => `${r.depth}:${r.node.name}`)).toEqual(["0:Bpifrance", "1:Direction Innovation"]);
  });
  it("keeps a ministry-wide people lookup to the units on the map plus three", () => {
    let m = mergeMap(emptyMap(), { t: "map", id: "a", done: true, ...mapFound("institution_tree", tree) });
    const heads = ["HR", "Budget", "Legal", "IT", "Audit"].map((u, i) => ({ holder: `H${i}`, role: "Head", unit: u, unit_key: `de.bmwe.${u}` }));
    m = mergeMap(m, { t: "map", id: "b", done: true, ...mapFound("stakeholders", { institution: "de.bmwe", name: "BMWE", people: [...heads, { holder: "Dr. Alm", role: "Head of Unit I B 3", unit: "Unit I B 3", unit_key: "de.bmwe.i.b3" }] }) });
    expect(m.people.map((p) => p.holder)).toEqual(["H0", "H1", "H2", "Dr. Alm"]);
  });
  it("puts the unit Wincent asked about first", () => {
    const out = { institution: "de.smwa", name: "SMWA", people: ["Personal", "Haushalt", "Justiziariat", "Marktordnung"].map((u, i) => ({ holder: `H${i}`, role: "Head", unit: `Referat 1${i}: ${u}`, unit_key: `de.smwa.1${i}` }))
      .concat([{ holder: "Stephan Stein", role: "Head of Referat 33", unit: "Referat 33: Regionale Wirtschaftsentwicklung", unit_key: "de.smwa.33" }]) };
    const m = mergeMap(emptyMap(), { t: "map", id: "s", done: true, ...mapFound("stakeholders", out, { query: "Referat 33 Regionale Wirtschaftsentwicklung GRW" }) });
    expect(m.people.map((p) => p.holder)).toEqual(["Stephan Stein"]);
  });
});

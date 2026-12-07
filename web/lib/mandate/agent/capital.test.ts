import { describe, expect, it } from "vitest";
import { findInstruments, interpretTypes, type CapitalPort } from "./capital";

// A guarantee question asked as "loan" (the screen's vocabulary folds
// guarantees into loans) saw none of the corpus's guarantee instruments
// (alignment run, 2026-11-10). The property: a guarantee question reaches
// every guarantee instrument in scope, whichever way the type was spelled.
describe("a guarantee question is a guarantee question", () => {
  it("reads 'loan' alone with a guarantee objective as guarantee", () => {
    expect(interpretTypes("guarantee cover on our SME loan book", ["loan"])).toMatchObject({ types: ["guarantee"], inferred: true });
    expect(interpretTypes("Bürgschaft für Betriebsmittelkredit", [])).toMatchObject({ guarantee: true });
    expect(interpretTypes("working-capital loan", ["loan"])).toMatchObject({ types: ["loan"], guarantee: false });
    expect(interpretTypes("guarantee or loan", ["loan", "guarantee"])).toMatchObject({ types: ["loan", "guarantee"], inferred: false });
  });

  it("lists guarantee instruments in scope and keeps loans out unless asked", async () => {
    const inst = (id: string, capitalType: string, country: string, eventCount = 1) =>
      ({ id, name: id, capitalType, country, eventCount, gates: [] }) as never;
    let screenAsked: string[] = [];
    const port = {
      hydrate: async () => {},
      instruments: () => [inst("g_it", "guarantee", "IT", 5), inst("cg_de", "counter_guarantee", "DE", 9),
        inst("g_es", "guarantee", "ES"), inst("l_it", "loan", "IT")],
      verdict: async (_p: unknown, _o: string, types: string[]) => {
        screenAsked = types;
        return { instrumentTable: [{ instrumentId: "l_it2", instrument: "a loan", country: "IT", capitalType: "loan" }] };
      },
    } as unknown as CapitalPort;
    const r = await findInstruments(port, { name: "x" }, { objective: "public guarantee on our loan portfolio",
      instrument_types: ["loan"], jurisdictions: ["IT", "DE"] });
    expect(r.instruments.map((i) => i.instrument_id)).toEqual(["cg_de", "g_it"]);
    expect(screenAsked).toEqual(["loan"]);
    expect(r.interpreted_as).toMatch(/^guarantee/);
  });
});

import { roleRank } from "./capital";
describe("roleRank: seniority from the role's own words", () => {
  it("ranks heads, deputies, unit heads and staff in any of our languages", () => {
    expect(roleRank("Director-General")).toBe(0);
    expect(roleRank("Directeur général")).toBe(0);
    expect(roleRank("Secretary of State for Business")).toBe(0);
    expect(roleRank("Deputy Director-General - Investment")).toBe(1);
    expect(roleRank("Cheffe du service")).toBe(2);
    expect(roleRank("Vice-President of the Board")).toBe(1);
    expect(roleRank("responsabile dell'unità")).toBe(2);
    expect(roleRank("Assistant to the Director-General")).toBe(4);
    expect(roleRank("Adviser - to the Director-General")).toBe(4);
    expect(roleRank("member")).toBe(4);
    expect(roleRank("Chair of the Management Board")).toBe(0);
    expect(roleRank("Deputy Chair of the Management Board")).toBe(1);
    expect(roleRank("Member of the Management Board (promotional loans)")).toBe(2);
      // the head of a named sub-unit is a unit head, whatever the unit is called
    expect(roleRank("Head of CEO Office")).toBe(2);
    expect(roleRank("Chef du bureau du président")).toBe(2);
    expect(roleRank("Chief Executive Officer (CEO)")).toBe(0);
    expect(roleRank("Director-General of DG GROW")).toBe(0);
    expect(roleRank("Head of SME Credit")).toBe(2);
});
});

import { mergeAliases } from "./capital";
describe("mergeAliases: one body, whatever the source called it", () => {
  it("hides the alias and hangs its children under the canonical body", () => {
    const rows = [
      { key: "eu.clima", parent_key: "eu.commission", same_as: null },
      { key: "eu.dg_climate_action", parent_key: "eu.commission", same_as: "eu.clima" },
      { key: "eu.dg_climate_action.ets", parent_key: "eu.dg_climate_action", same_as: null },
    ];
    const out = mergeAliases(rows);
    expect(out.map((r) => r.key)).toEqual(["eu.clima", "eu.dg_climate_action.ets"]);
    expect(out.find((r) => r.key === "eu.dg_climate_action.ets")?.parent_key).toBe("eu.clima");
  });
});

import { findStakeholders } from "./capital";
describe("findStakeholders: a post the register names no one for", () => {
  it("says the post has no named holder instead of printing a placeholder", async () => {
    const port = {
      institutions: async () => [{ key: "it.mef", parent_key: null, name: "Ministero", kind: "ministry", market: "IT" },
        { key: "it.mef.udg", parent_key: "it.mef", name: "Ufficio di gabinetto", kind: "unit", market: "IT" }],
      stakeholders: async () => [
        { key: "it.mef.head", institution_key: "it.mef", role: "Ministro", holder_name: "Giancarlo Giorgetti", last_verified: "2026-11-23", citations: [] },
        { key: "it.mef.udg.resp", institution_key: "it.mef.udg", role: "responsabile dell'unità", holder_name: null, last_verified: "2026-11-24", citations: [] },
        { key: "it.mef.member_x", institution_key: "it.mef", role: "Board member", holder_name: null, last_verified: "2026-11-24",
          citations: [{ association: "absent_from_newest_reading", quote: "" }] }],
    } as unknown as CapitalPort;
    const r = await findStakeholders(port, { market: "IT", institution: "it.mef" }, async () => null) as { people: { holder: string | null; holder_note?: string }[] };
    const unnamed = r.people.find((p) => p.holder === null);
    expect(unnamed?.holder_note).toMatch(/names no holder/);
    expect(r.people.find((p) => p.holder === "Giancarlo Giorgetti")?.holder_note).toBeUndefined();
    // someone who left the chart is gone, not a vacant post
    expect(r.people.filter((p) => p.holder === null)).toHaveLength(1);
  });
});

describe("findStakeholders: the body called that, not one that mentions it", () => {
  it("resolves 'Invitalia' to Invitalia, not to 'Infratel Italia (Invitalia group)'", async () => {
    const port = {
      institutions: async () => [
        { key: "it.infratel", parent_key: null, name: "Infratel Italia (Invitalia group, broadband subsidies)", kind: "institution", market: "IT" },
        { key: "it.invitalia", parent_key: null, name: "Invitalia", kind: "institution", market: "IT" }],
      stakeholders: async () => [{ key: "it.invitalia.ad", institution_key: "it.invitalia", role: "Amministratore delegato", holder_name: "A B", last_verified: "2026-11-23", citations: [] }],
    } as unknown as CapitalPort;
    const r = await findStakeholders(port, { market: "IT", institution: "Invitalia" }, async () => null) as { institution: string };
    expect(r.institution).toBe("it.invitalia");
  });
});

// A unit's REMIT (what it handles, from its official source) lives in `role` (a graph correction applied
// by the port's SQL). The tools return it on the unit and let a query find the unit by it: 'GRW' or
// 'innovation' reaches the Referat whose remit says so, though its name does not.
import { institutionTree } from "./capital";
describe("a unit's remit: returned and searchable", () => {
  const remit = "Referat I B 3: Grundsatzfragen der regionalen Wirtschafts- und Strukturpolitik, Gemeinschaftsaufgabe (GRW)";
  const rows = [
    { key: "de.bmwe", parent_key: null, name: "Bundesministerium für Wirtschaft und Energie", kind: "ministry", market: "DE", level: "federal", role: null, citations: [] },
    { key: "de.bmwe.ref_i_b3", parent_key: "de.bmwe", name: "Referat I B 3", kind: "unit", market: "DE", level: "federal", role: null, citations: [] },
    { key: "de.bmwe.ref_x", parent_key: "de.bmwe", name: "Referat X 1", kind: "unit", market: "DE", level: "federal", role: null, citations: [] }] as never[];
  rows[1] = { ...(rows[1] as object), role: remit } as never;
  const port = {
    institutions: async () => rows,
    stakeholders: async () => [
      { key: "de.bmwe.ref_i_b3.head", institution_key: "de.bmwe.ref_i_b3", role: "Referatsleiter", holder_name: "A B", last_verified: "2026-12-01", citations: [] },
      { key: "de.bmwe.ref_x.head", institution_key: "de.bmwe.ref_x", role: "Referatsleiter", holder_name: "C D", last_verified: "2026-12-01", citations: [] }],
  } as unknown as CapitalPort;
  type Node = { key: string; remit?: string };

  it("institution_tree returns the remit on the unit and none where there is none", async () => {
    const r = await institutionTree(port, { market: "DE", institution: "de.bmwe" }, async () => null) as { nodes: Node[] };
    expect(r.nodes.find((n) => n.key === "de.bmwe.ref_i_b3")?.remit).toBe(remit);
    expect(r.nodes.find((n) => n.key === "de.bmwe.ref_x")).not.toHaveProperty("remit");
  });

  it("institution_tree finds the unit by a word only its remit holds", async () => {
    const r = await institutionTree(port, { market: "DE", institution: "de.bmwe", query: "GRW" }, async () => null) as { nodes: Node[] };
    // the hit comes with its chain of parents (here the ministry above it)
    expect(r.nodes.map((n) => n.key)).toEqual(["de.bmwe", "de.bmwe.ref_i_b3"]);
  });

  it("stakeholders carries the unit's remit on its people and finds them by it", async () => {
    const r = await findStakeholders(port, { market: "DE", institution: "de.bmwe", query: "GRW" }, async () => null) as { people: { holder: string; remit?: string }[] };
    expect(r.people.map((p) => p.holder)).toEqual(["A B"]);
    expect(r.people[0].remit).toBe(remit);
  });
});

describe("the org chain, not just the top", () => {
  const rows = [
    { key: "de.bmwe", parent_key: null, name: "BMWE", kind: "ministry", market: "DE", citations: [] },
    { key: "de.bmwe.i", parent_key: "de.bmwe", name: "Abteilung I", kind: "division", market: "DE", citations: [] },
    { key: "de.bmwe.ib", parent_key: "de.bmwe.i", name: "Unterabteilung I B", kind: "unit", market: "DE", citations: [] },
    { key: "de.bmwe.ib3", parent_key: "de.bmwe.ib", name: "Referat I B 3: Regionale Wirtschaftspolitik; GRW", kind: "unit", market: "DE", citations: [] }];
  it("returns a search hit with its chain of parents, the hit marked", async () => {
    const port = { institutions: async () => rows } as unknown as CapitalPort;
    const r = await institutionTree(port, { market: "DE", query: "GRW" }, async () => null) as { nodes: { key: string; match?: boolean }[] };
    expect(r.nodes.map((n) => n.key)).toEqual(["de.bmwe", "de.bmwe.i", "de.bmwe.ib", "de.bmwe.ib3"]);
    expect(r.nodes.find((n) => n.match)?.key).toBe("de.bmwe.ib3");
  });
  it("gives each person the path from the body down to their unit", async () => {
    const port = { institutions: async () => rows,
      stakeholders: async () => [{ key: "de.bmwe.ib3.head", institution_key: "de.bmwe.ib3", role: "Referatsleiter", holder_name: "Dr. Alm", last_verified: "2026-11-18", citations: [] }] } as unknown as CapitalPort;
    const r = await findStakeholders(port, { market: "DE", institution: "de.bmwe" }, async () => null) as { people: { unit_path: string }[] };
    expect(r.people[0].unit_path).toBe("BMWE > Abteilung I > Unterabteilung I B > Referat I B 3: Regionale Wirtschaftspolitik; GRW");
  });
});

import { drillDown } from "./capital";
describe("drillDown: ministry > unit > person, people only at the unit", () => {
  const rows = [
    { key: "de.bund", parent_key: null, name: "Federal government", kind: "ministry", market: "DE", role: null, citations: [] },
    { key: "de.bmwe", parent_key: "de.bund", name: "BMWE", kind: "ministry", market: "DE", role: null, citations: [] },
    { key: "de.bmwe.i", parent_key: "de.bmwe", name: "Abteilung I", kind: "division", market: "DE", role: null, citations: [] },
    { key: "de.bmwe.ib3", parent_key: "de.bmwe.i", name: "Referat I B 3", kind: "unit", market: "DE", role: "GRW", citations: [] },
    { key: "de.bmwe.x", parent_key: "de.bmwe", name: "Abteilung X", kind: "division", market: "DE", role: null, citations: [] }];
  const port = { institutions: async () => rows, stakeholders: async (keys: string[]) => [
    { key: "m", institution_key: "de.bmwe", role: "Bundesministerin", holder_name: "Minister M", last_verified: "2026-11-18", citations: [] },
    { key: "a", institution_key: "de.bmwe.ib3", role: "Referatsleiter", holder_name: "Dr. Alm", last_verified: "2026-11-18", citations: [] }].filter((p) => keys.includes(p.institution_key)) } as unknown as CapitalPort;
  it("starts at the top and counts what sits below each body", async () => {
    const r = await drillDown(port, "DE") as { children: { key: string; units: number; people: number }[] };
    expect(r.children[0]).toMatchObject({ key: "de.bund", units: 4, people: 2 });
  });
  it("shows a node's units with the busiest first, and only the people AT that node", async () => {
    const r = await drillDown(port, "DE", "de.bmwe") as { children: { key: string }[]; people: { holder: string }[]; path: { key: string }[] };
    expect(r.children.map((c) => c.key)).toEqual(["de.bmwe.i", "de.bmwe.x"]);
    expect(r.people.map((p) => p.holder)).toEqual(["Minister M"]);
    expect(r.path.map((p) => p.key)).toEqual(["de.bund", "de.bmwe"]);
    const unit = await drillDown(port, "DE", "de.bmwe.ib3") as { people: { holder: string }[]; node: { remit: string } };
    expect(unit.people.map((p) => p.holder)).toEqual(["Dr. Alm"]);
    expect(unit.node.remit).toBe("GRW");
  });
});

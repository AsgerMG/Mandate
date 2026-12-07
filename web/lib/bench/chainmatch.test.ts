import { describe, expect, it } from "vitest";
import { chainMatch, goodMatch } from "./chainmatch";

const hit = (chain: string[], people = 1) => ({ unit: { name: chain[chain.length - 1] }, chain: chain.map((name) => ({ name })), people: Array(people).fill({}) });

describe("chainMatch", () => {
  it("prefers the unit whose chain names the body above it in the case", () => {
    const dge = chainMatch("Direction Innovation", ["Bpifrance"], hit(["French state", "Ministry of the Economy", "SOUS-DIRECTION DE L'INNOVATION"]));
    const bpi = chainMatch("Direction Innovation", ["Bpifrance"], hit(["French state", "Bpifrance", "comité exécutif", "Direction Innovation"]));
    expect(bpi.score).toBeGreaterThan(dge.score);
    expect(goodMatch(bpi)).toBe(true);
  });
  it("ignores accents, case and filler words", () => {
    expect(chainMatch("Direction enseignement supérieur", [], hit(["DIRECTION ENSEIGNEMENT SUPERIEUR"])).name).toBe(1);
  });
  it("does not open the map on a loose match", () => {
    const m = chainMatch("Unit 51: ERDF, GRW, structural policy", ["Bavarian State Ministry of Economic Affairs"], hit(["Federal government", "Länder", "Ministerium für Wirtschaft", "Referat 46: Regionale Strukturpolitik"]));
    expect(goodMatch(m)).toBe(false);
  });
});

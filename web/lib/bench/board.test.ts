import { describe, expect, it } from "vitest";
import { boardBlocks, boardIsEmpty, flowLayers, foldBoard, hierarchyLayout, mapLayout, networkLayout, money, moneyRange, monthsOf, readBoard, splitCite, withoutBoard } from "./board";
import { BOARD_FIXTURES, FINTECH, FORKLIFT } from "./board-fixtures";
import { parseLanded } from "./events";
import { readFileSync } from "node:fs";
import path from "node:path";

const fence = (o: unknown) => "```mandate-board\n" + JSON.stringify(o) + "\n```";

describe("board blocks", () => {
  it("the fixtures read without a single warning", () => {
    for (const [name, c] of Object.entries(BOARD_FIXTURES)) {
      const f = foldBoard(c.messages);
      expect(f.warnings, name).toEqual([]);
      expect(boardIsEmpty(f.board), name).toBe(false);
    }
  });

  it("a later turn updates the board by id instead of restating it", () => {
    const f = foldBoard(FORKLIFT.messages);
    expect(f.blocks).toBe(3);
    const dk = f.board.routes!.levels.find((l) => l.id === "dk")!;
    // turn 2 set Buyer Financing to probe; turn 3 parked it (round 6); turn 4 did not mention it
    expect(dk.doors.find((d) => d.id === "eifo-buyer")!.status).toBe("park");
    expect(dk.doors.find((d) => d.id === "eifo-coinvest")!.why).toMatch(/lead has agreed/);
    const equity = f.board.roadmap!.tracks.find((t) => t.id === "equity")!;
    expect(equity.steps.find((s) => s.id === "lead-brief")!.status).toBe("done");
    expect(equity.steps.find((s) => s.id === "close")).toBeTruthy(); // kept from turn 3
    expect(f.board.roadmap!.origin).toBe("2026-12"); // a partial roadmap keeps the origin
    expect(f.board.answer!.open_question).toMatch(/cash cycle/); // turn 4's answer replaces turn 3's
    expect(f.fresh.has("answer")).toBe(true);
    expect(f.board.funding_stack!.instruments).toHaveLength(9); // turn 4 had no funding stack: turn 3's stands
    expect(f.board.stage).toBe("advise"); // "next_steps" from before the arc, read as advise
    expect(f.fresh.has("routes:dk:eifo-coinvest")).toBe(true);
    expect(f.fresh.has("routes:dk:eifo-buyer")).toBe(false);
  });

  it("an item that does not fit is left out and named, the rest kept", () => {
    const w: string[] = [];
    const b = readBoard({
      routes: { levels: [{ id: "eu", level: "eu", label: "EU", doors: [
        { id: "a", name: "A", status: "open", why: "fits" },
        { id: "b", name: "B", status: "maybe", why: "bad status" },
      ] }] },
      risks_flags: [{ kind: "flag", severity: "high", title: "No id given", fix: "derive one" }],
    }, w);
    expect(b.routes!.levels[0].doors.map((d) => d.id)).toEqual(["a"]);
    expect(w.join(" ")).toMatch(/doors\[1\].*status/);
    expect(b.risks_flags![0].id).toBe("no-id-given");
  });

  it("invalid JSON is reported, not thrown", () => {
    const f = foldBoard([{ role: "agent", text: "Prose.\n\n```mandate-board\n{ nope\n```" }]);
    expect(f.blocks).toBe(0);
    expect(f.warnings[0]).toMatch(/not valid JSON/);
  });

  it("forgives a trailing comma and nothing else", () => {
    const f = foldBoard([{ role: "agent", text: "```mandate-board\n{\"answer\": {\"lines\": [\"Go EU.\"], \"confidence\": \"high\", \"open_question\": \"Who lends?\",},}\n```" }]);
    expect(f.board.answer?.confidence).toBe("high");
  });

  it("process edges must name nodes that exist", () => {
    const w: string[] = [];
    const b = readBoard({ process: [{ id: "p", title: "P", nodes: [{ id: "a", label: "A" }, { id: "b", label: "B" }], edges: [{ from: "a", to: "b", label: "x" }, { from: "a", to: "zz", label: "y" }] }] }, w);
    expect(b.process![0].edges).toHaveLength(1);
    expect(w[0]).toMatch(/not there/);
  });
});

describe("the funding stack", () => {
  it("a need without an amount is left out, not the whole stack", () => {
    const w: string[] = [];
    const b = readBoard({ funding_stack: { need: { label: "Working capital" }, instruments: [] } }, w);
    expect(b.funding_stack).toBeDefined();
    expect(b.funding_stack?.need).toBeUndefined();
    expect(w.join(" ")).toMatch(/need has no positive amount/);
  });
});

describe("the answer card", () => {
  it("an answer of more than three lines is cut to three and named, not dropped", () => {
    const w: string[] = [];
    const b = readBoard({ answer: { lines: ["a", "b", "c", "d"], confidence: "medium", open_question: "q?" } }, w);
    expect(b.answer?.lines).toEqual(["a", "b", "c"]);
    expect(w.join(" ")).toMatch(/4 lines/);
  });
});

describe("process maps", () => {
  const map = {
    id: "m", title: "M", explains: "How a thing is decided.",
    actors: [{ id: "bank", name: "Your bank", side: "market" }, { id: "agency", name: "The agency", side: "public-capital" }],
    steps: [
      { id: "ask", label: "Ask", kind: "step", actor: "Your company", cite: ["judgement"] },
      { id: "apply", label: "Bank applies", kind: "document", actor: "bank", cite: ["w1"] },
      { id: "check", label: "Credit check", kind: "step", actor: "agency", cite: ["w1"] },
      { id: "decide", label: "Decision", kind: "decision", actor: "agency", cite: ["w1"] },
      { id: "redo", label: "Resubmit", kind: "step", actor: "bank", col: 2, cite: ["unverified"] },
    ],
    flow: [
      { from: "ask", to: "apply" }, { from: "apply", to: "check" }, { from: "check", to: "decide", label: "4-6 weeks" },
      { from: "decide", to: "redo", label: "refused" }, { from: "redo", to: "check" }, { from: "decide", to: "nowhere" },
    ],
    leverage: [
      { id: "p", at: "decide", kind: "pressure_point", label: "Credit committee", why: "It decides.", how: "Through the bank", side: "public-capital", cite: ["judgement"] },
      { id: "d", at: "bank", kind: "door_opener", label: "Relationship manager", why: "Applies for you.", how: "Direct", side: "market", cite: ["judgement"] },
      { id: "x", at: "ghost", kind: "blocker", label: "Nothing", why: "Nowhere.", how: "Nobody", side: "market", cite: ["judgement"] },
      { id: "nocite", at: "ask", kind: "precedent", label: "Bare", why: "No source.", how: "Nobody", side: "market" },
    ],
  };
  it("reads a map, drops what does not connect and names it", () => {
    const w: string[] = [];
    const m = readBoard({ process_maps: [map] }, w).process_maps![0];
    expect(m.steps).toHaveLength(5);
    expect(m.flow).toHaveLength(5);
    expect(m.leverage.map((l) => l.id)).toEqual(["p", "d"]);
    expect(w.join(" ")).toMatch(/nowhere/);
    expect(w.join(" ")).toMatch(/ghost/);
    expect(w.join(" ")).toMatch(/leverage\[3\].*cite/); // a lever without a source or a label is not drawn
  });
  it("reads the near-misses a brain writes from memory (no flow, on/type, no label, no explains)", () => {
    const w: string[] = [];
    const raw = {
      id: "g", title: "Guarantee decision", illustrative: true,
      steps: [
        { id: "a", label: "Bank files", kind: "document", actor: "Bank", cite: ["w1"] },
        { id: "b", label: "Committee decides", kind: "decision", actor: "Agency", cite: ["w1"] },
      ],
      leverage: [{ id: "l", on: "b", type: "pressure_point", why: "The committee meets monthly; a complete file goes first.", how: "Through the bank", side: "public-capital", cite: ["judgement"] }],
    };
    const m = readBoard({ process_maps: [raw] }, w).process_maps![0];
    expect(m.flow).toEqual([{ from: "a", to: "b" }]);
    expect(m.leverage).toHaveLength(1);
    expect(m.leverage[0]).toMatchObject({ at: "b", kind: "pressure_point" });
    expect(m.leverage[0].label.length).toBeGreaterThan(0);
    expect(w.join(" ")).toMatch(/no flow/);
    expect(w.join(" ")).toMatch(/on as at/);
  });
  it("a step without a cite is refused: the junior work must be sourced", () => {
    const w: string[] = [];
    readBoard({ process_maps: [{ ...map, steps: [...map.steps, { id: "bare", label: "Bare", kind: "step", actor: "bank" }] }] }, w);
    expect(w.join(" ")).toMatch(/steps\[5\].*cite/);
  });
  it("lays steps out by flow, in one lane per actor, and keeps loops as back edges", () => {
    const m = readBoard({ process_maps: [map] }).process_maps![0];
    const L = mapLayout(m);
    expect(L.lanes.map((l) => l.id)).toEqual(["your-company", "bank", "agency"]);
    expect([L.col.ask, L.col.apply, L.col.check, L.col.decide]).toEqual([0, 1, 2, 3]);
    expect(L.col.redo).toBe(2); // pinned
    expect(L.back.size).toBe(1);
    expect(L.lane.redo).toBe(L.lane.apply);
  });
});

describe("the brains' instructions", () => {
  it("the example in mandate/brains/CASE_BOARD.md reads with no warnings and fills every section", () => {
    const md = readFileSync(path.resolve(__dirname, "../../../mandate/brains/CASE_BOARD.md"), "utf8");
    const f = foldBoard([{ role: "agent", text: md }]);
    expect(f.blocks).toBe(1);
    expect(f.warnings).toEqual([]);
    for (const s of ["answer", "routes", "roadmap", "stakeholders", "funding_stack", "process", "risks_flags"] as const) expect(f.board[s], s).toBeTruthy();
  });
});

describe("the prose around the board", () => {
  it("folds complete and still-streaming blocks out of the reply", () => {
    const text = `Lead with the EU.\n\n${fence({ answer: { lines: ["x"], confidence: "low", open_question: "y?" } })}\n\nWhich way?`;
    expect(boardBlocks(text)).toHaveLength(1);
    const shown = withoutBoard(text);
    expect(shown).not.toMatch(/mandate-board|confidence/);
    expect(shown).toMatch(/Board tab/);
    expect(shown).toMatch(/Which way\?$/);
    expect(withoutBoard("Prose.\n\n```mandate-board\n{\"answer\": {")).toBe("Prose.\n\n*Drawing the board…*");
  });

  it("the What-landed panel does not read the board's JSON as a question", () => {
    const l = parseLanded(withoutBoard(FINTECH.messages[3].text));
    expect(l.question).toBe("Who signs each loan and who holds it?");
  });
});

describe("helpers", () => {
  it("formats money compactly, ranges once", () => {
    expect(money(12_000_000)).toBe("€12M");
    expect(money(2_500_000)).toBe("€2.5M");
    expect(money(400_000)).toBe("€400K");
    expect(moneyRange({ amount: 2_000_000, amount_max: 3_000_000 })).toBe("€2–3M");
    expect(moneyRange({ amount: 500_000, amount_max: 1_000_000 })).toBe("€500K–€1M");
    expect(moneyRange({})).toBeNull();
  });
  it("months from dates and offsets", () => {
    expect(monthsOf(2, "2026-12")).toBe(2);
    expect(monthsOf("2027-02", "2026-12")).toBe(2);
    expect(monthsOf("2027-01-16", "2026-12")).toBeCloseTo(1.5, 1);
  });
  it("splits citation ids from labels", () => {
    expect(splitCite(["c3", "[w8]", "judgement", "(unverified)"])).toEqual({ ids: ["c3", "w8"], labels: ["judgement", "unverified"] });
  });
  it("lays out a flow with a cycle as layers plus a return arc", () => {
    const p = foldBoard(FORKLIFT.messages).board.process![0];
    const l = flowLayers(p.nodes, p.edges);
    expect(l.back.size).toBe(1);
    expect(l.col.aps).toBe(0);
    expect(l.col.cust).toBeGreaterThan(l.col.aps);
  });
});

describe("hierarchies, networks and gates", () => {
  it("lays a tree out tidily: leaves in order, a parent centred over its children", () => {
    const nodes = [
      { id: "r", label: "Root", kind: "institution" as const, cite: ["w1"] },
      { id: "a", label: "A", kind: "division" as const, parent: "r", cite: ["w1"] },
      { id: "b", label: "B", kind: "division" as const, parent: "r", cite: ["w1"] },
      { id: "a1", label: "A1", kind: "programme" as const, parent: "a", cite: ["w1"] },
      { id: "a2", label: "A2", kind: "programme" as const, parent: "a", cite: ["w1"] },
    ];
    const L = hierarchyLayout({ nodes });
    expect([L.slot.a1, L.slot.a2, L.slot.b]).toEqual([0, 1, 2]);
    expect(L.slot.a).toBe(0.5);
    expect(L.slot.r).toBe(1.25);
    expect(L.depths).toBe(3);
  });
  it("draws an orphan or a loop as a root and names it; an unsourced node is labelled, not dropped", () => {
    const w: string[] = [];
    const b = readBoard({ hierarchies: [{ id: "h", title: "T", nodes: [
      { id: "x", label: "X", kind: "institution", parent: "y", cite: ["w1"] },
      { id: "y", label: "Y", kind: "institution", parent: "x", cite: ["w1"] },
      { id: "z", label: "Z", kind: "programme", parent: "ghost" },
    ] }] }, w);
    const h = b.hierarchies![0];
    expect(h.nodes).toHaveLength(3);
    expect(h.nodes.find((n) => n.id === "z")?.parent).toBeUndefined();
    expect(h.nodes.find((n) => n.id === "z")?.cite).toEqual(["unverified"]);
    expect(h.nodes.filter((n) => !n.parent).length).toBeGreaterThanOrEqual(2);
    expect(w.join(" ")).toMatch(/ghost/);
    expect(w.join(" ")).toMatch(/loop/);
  });
  it("leaves out a tie to an actor that is not there; places a person between the bodies they link", () => {
    const w: string[] = [];
    const n = readBoard({ networks: [{ id: "n", title: "T", nodes: [
      { id: "m", label: "Ministry", kind: "ministry", cite: ["w1"] },
      { id: "k", label: "Bank", kind: "bank", cite: ["w1"] },
      { id: "p", label: "Minister (role)", kind: "person", cite: ["w1"] },
    ], edges: [
      { from: "p", to: "m", kind: "leads", cite: ["w1"] }, { from: "p", to: "k", kind: "sits_on", cite: ["w1"] },
      { from: "p", to: "nobody", kind: "advises", cite: ["w1"] },
    ] }] }, w).networks![0];
    expect(n.edges).toHaveLength(2);
    expect(w.join(" ")).toMatch(/nobody/);
    const pos = networkLayout(n);
    const mid = { x: (pos.m.x + pos.k.x) / 2, y: (pos.m.y + pos.k.y) / 2 };
    expect(Math.hypot(pos.p.x - mid.x, pos.p.y - mid.y)).toBeLessThan(0.1);
  });
  it("keeps a gate written as plain text, labelled unverified", () => {
    const w: string[] = [];
    const m = readBoard({ process_maps: [{ id: "g", title: "G", steps: [
      { id: "a", label: "A", kind: "step", actor: "X", cite: ["w1"], gates: ["Be an SME", { label: "Not started", cite: ["w2"] }] },
      { id: "b", label: "B", kind: "step", actor: "X", cite: ["w1"] },
    ] }] }, w).process_maps![0];
    expect(m.steps[0].gates).toEqual([{ label: "Be an SME", cite: ["unverified"] }, { label: "Not started", cite: ["w2"] }]);
    expect(w.join(" ")).toMatch(/gate without a source/);
  });
  it("reads the stage names from before the arc", () => {
    expect(readBoard({ stage: "diagnose" }).stage).toBe("qualify");
    expect(readBoard({ stage: "prioritise" }).stage).toBe("prioritise");
  });
});

describe("the roadmap across turns", () => {
  it("moves a step that a later turn places in another track, never shows it twice", () => {
    const turn = (track: string, start: number) => ({ role: "agent", text: "ok\n" + fence({ roadmap: { tracks: [{ id: track, label: track, steps: [{ id: "capital", label: "Fund the EU company", owner: "client", status: "planned", start, end: start + 1 }] }] } }) });
    const b = foldBoard([turn("q2", 6), { role: "user", text: "later then" }, turn("later", 9)]).board;
    const where = b.roadmap!.tracks.filter((t) => t.steps.some((s) => s.id === "capital")).map((t) => t.id);
    expect(where).toEqual(["later"]);
  });
});

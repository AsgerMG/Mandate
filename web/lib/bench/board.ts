// The case board: the structured half of a brain's answer. Pure (no node
// imports), shared by the page and its tests.
//
// A brain appends, from the options stage onward, one fenced block to its prose:
//
//   ```mandate-board
//   { "answer": {...}, "routes": {...}, "roadmap": {...}, ... }
//   ```
//
// Every section is optional; a block carries only what is known or changed.
// The app folds the blocks of a conversation in order: `answer` is replaced by
// a later one, list sections are merged by id (a later item with the same id
// replaces the earlier one, a new id is added), so a later turn updates the
// board instead of restating it. Nothing is dropped by a later block; a door
// that closes is marked `shut`, not removed.
//
// The reader is lenient by item: an item that does not fit the schema is left
// out and named in `warnings` (the board says so), never silently repaired.
import { z } from "zod";

export const BOARD_FENCE = "mandate-board";

// ── vocabulary ─────────────────────────────────────────────────────────────

export const CONFIDENCE = ["high", "medium", "low"] as const;
export const LEVELS = ["eu", "national", "regional", "customer", "lobby"] as const;
export const DOOR_STATUS = ["open", "probe", "park", "shut"] as const;
export const OWNERS = ["client", "us", "institution"] as const;
export const STEP_STATUS = ["done", "active", "planned", "blocked"] as const;
export const SIDES = ["political", "public-capital", "market"] as const;
export const PRIORITY = ["P1", "P2"] as const;
export const REACH_STATUS = ["to_approach", "engaged"] as const;
export const FUNDING_TYPES = ["equity", "public_coinvest", "guarantee_debt", "loan", "grant", "customer_side"] as const;
export const FUNDING_STATUS = ["secured", "in_progress", "probe", "planned", "parked"] as const;
export const NODE_KINDS = ["client", "us", "institution", "bank", "customer", "fund", "asset", "other"] as const;
export const EDGE_KINDS = ["money", "risk", "asset", "info"] as const;
export const RISK_KINDS = ["deal_breaker", "flag"] as const;
export const SEVERITY = ["high", "medium", "low"] as const;
/** The consultation arc (method.md): qualify, investigate, options, prioritise, advise, the brief. */
export const STAGES = ["qualify", "investigate", "options", "prioritise", "advise", "write_up"] as const;
/** Stage names from before the arc (16 Nov), read as their arc stage. */
export const STAGE_ALIASES: Record<string, (typeof STAGES)[number]> = { diagnose: "qualify", next_steps: "advise" };
/** Process maps: what a step is, and what kind of leverage sits on it. */
export const MAP_KINDS = ["funding_decision", "legislative", "regulatory", "procurement", "other"] as const;
export const MAP_STEP_KINDS = ["step", "decision", "document", "deadline"] as const;
export const LEVER_KINDS = ["pressure_point", "door_opener", "blocker", "timing_window", "precedent"] as const;
/** Hierarchies: who sits under whom (a promotional bank and its programmes; national and regional institutes). */
export const HIER_KINDS = ["ministry", "institution", "division", "unit", "programme", "instrument", "regional_body", "channel"] as const;
/** Networks: who connects to whom (public professional roles only). */
export const NET_NODE_KINDS = ["person", "institution", "ministry", "parliament", "committee", "party", "bank", "association", "body"] as const;
export const NET_EDGE_KINDS = ["member_of", "leads", "reports_to", "oversees", "funds", "sits_on", "works_with", "advises"] as const;

export const LEVEL_LABEL: Record<(typeof LEVELS)[number], string> = {
  eu: "EU", national: "National", regional: "Regional", customer: "Customer side", lobby: "Policy and lobby",
};
export const DOOR_LABEL: Record<(typeof DOOR_STATUS)[number], string> = { open: "Open", probe: "Probe", park: "Parked", shut: "Shut" };
export const OWNER_LABEL: Record<(typeof OWNERS)[number], string> = { client: "Client", us: "Us", institution: "Institution" };
export const STEP_LABEL: Record<(typeof STEP_STATUS)[number], string> = { done: "Done", active: "Under way", planned: "Planned", blocked: "Blocked" };
export const SIDE_LABEL: Record<(typeof SIDES)[number], string> = { political: "Political", "public-capital": "Public capital", market: "Market" };
export const FUNDING_LABEL: Record<(typeof FUNDING_TYPES)[number], string> = {
  equity: "Equity", public_coinvest: "Public co-invest", guarantee_debt: "Guarantee-backed debt", loan: "Loan", grant: "Grant", customer_side: "Customer side",
};
export const FUNDING_STATUS_LABEL: Record<(typeof FUNDING_STATUS)[number], string> = {
  secured: "Secured", in_progress: "In progress", probe: "To probe", planned: "Planned", parked: "Parked",
};
export const MAP_KIND_LABEL: Record<(typeof MAP_KINDS)[number], string> = {
  funding_decision: "Funding decision", legislative: "Legislative process", regulatory: "Regulatory process", procurement: "Procurement", other: "Process",
};
export const MAP_STEP_LABEL: Record<(typeof MAP_STEP_KINDS)[number], string> = { step: "Step", decision: "Decision", document: "Document", deadline: "Deadline" };
export const LEVER_LABEL: Record<(typeof LEVER_KINDS)[number], string> = {
  pressure_point: "Pressure point", door_opener: "Door opener", blocker: "Blocker", timing_window: "Timing window", precedent: "Precedent",
};
export const STAGE_LABEL: Record<(typeof STAGES)[number], string> = {
  qualify: "Qualify", investigate: "Investigate", options: "Options", prioritise: "Prioritise", advise: "Advise", write_up: "Brief",
};
export const HIER_LABEL: Record<(typeof HIER_KINDS)[number], string> = {
  ministry: "Ministry", institution: "Institution", division: "Division", unit: "Unit", programme: "Programme", instrument: "Instrument", regional_body: "Regional body", channel: "Channel",
};
export const NET_NODE_LABEL: Record<(typeof NET_NODE_KINDS)[number], string> = {
  person: "Person", institution: "Institution", ministry: "Ministry", parliament: "Parliament", committee: "Committee", party: "Party", bank: "Bank", association: "Association", body: "Public body",
};
export const NET_EDGE_LABEL: Record<(typeof NET_EDGE_KINDS)[number], string> = {
  member_of: "member of", leads: "leads", reports_to: "reports to", oversees: "oversees", funds: "funds", sits_on: "sits on", works_with: "works with", advises: "advises",
};

// ── schema ─────────────────────────────────────────────────────────────────

const text = (max: number) => z.string().trim().min(1).max(max);
const Id = z.string().trim().min(1).max(64);
/** Citation ids ([c3], [w1]) or a label: "judgement", "unverified". */
const Cite = z.array(z.string().trim().min(1).max(24)).max(16).optional();
/** A month offset from the roadmap's origin (0 = now; 0.25 = a week), or a "YYYY-MM" / "YYYY-MM-DD" date. */
const When = z.union([z.number().min(-24).max(120), z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/)]);

export const AnswerSchema = z.object({
  lines: z.array(text(240)).min(1).max(3),
  confidence: z.enum(CONFIDENCE),
  confidence_why: text(240).optional(),
  open_question: text(300),
  cite: Cite,
});
export const DoorSchema = z.object({
  id: Id,
  name: text(120),
  institution: text(120).optional(),
  /** an intermediary the money flows through (a bank, a lessor, a VC fund) */
  via: text(120).optional(),
  status: z.enum(DOOR_STATUS),
  why: text(240),
  conditions: z.array(text(200)).max(8).optional(),
  cite: Cite,
});
export const LevelSchema = z.object({
  id: Id,
  level: z.enum(LEVELS),
  label: text(80),
  country: z.string().trim().max(8).optional(),
  doors: z.array(z.unknown()).max(30),
});
export const StepSchema = z.object({
  id: Id,
  label: text(120),
  start: When,
  end: When.optional(),
  milestone: z.boolean().optional(),
  depends_on: z.array(Id).max(8).optional(),
  owner: z.enum(OWNERS),
  status: z.enum(STEP_STATUS),
  note: text(200).optional(),
  cite: Cite,
});
export const TrackSchema = z.object({ id: Id, label: text(60), steps: z.array(z.unknown()).max(30) });
export const RoadmapSchema = z.object({
  /** the date month 0 stands for, "YYYY-MM"; without it the axis reads "Month 1, 2, ..." */
  origin: z.string().regex(/^\d{4}-\d{2}$/).optional(),
  horizon: z.number().min(1).max(120).optional(),
  tracks: z.array(z.unknown()).max(12),
});
export const RoleSchema = z.object({
  id: Id,
  role: text(140),
  priority: z.enum(PRIORITY),
  /** how to reach them, by function or channel; never a guessed address */
  reach: text(200),
  status: z.enum(REACH_STATUS),
  note: text(200).optional(),
  cite: Cite,
});
export const UnitSchema = z.object({ id: Id, name: text(140), roles: z.array(z.unknown()).max(12) });
export const InstitutionSchema = z.object({
  id: Id,
  name: text(120),
  side: z.enum(SIDES),
  country: z.string().trim().max(8).optional(),
  units: z.array(z.unknown()).max(12),
});
export const InstrumentSchema = z.object({
  id: Id,
  name: text(120),
  type: z.enum(FUNDING_TYPES),
  amount: z.number().nonnegative().optional(),
  amount_max: z.number().nonnegative().optional(),
  terms: text(200),
  status: z.enum(FUNDING_STATUS),
  via: text(120).optional(),
  cite: Cite,
});
export const FundingSchema = z.object({
  need: z.object({ amount: z.number().positive(), label: text(120) }).optional(),
  currency: z.string().trim().length(3).optional(),
  instruments: z.array(z.unknown()).max(20),
});
export const NodeSchema = z.object({
  id: Id, label: text(60), sub: text(80).optional(), kind: z.enum(NODE_KINDS).optional(),
  /** optional placement: column (left to right) and row (top to bottom) */
  col: z.number().int().min(0).max(6).optional(), row: z.number().int().min(0).max(6).optional(),
});
export const EdgeSchema = z.object({ from: Id, to: Id, label: text(80), kind: z.enum(EDGE_KINDS).optional() });
export const ProcessSchema = z.object({
  id: Id,
  title: text(120),
  caption: text(300).optional(),
  nodes: z.array(z.unknown()).min(2).max(10),
  edges: z.array(z.unknown()).max(16),
  cite: Cite,
});
/** A process map is junior work made visible: every step sourced. Its overlay
 *  is the senior's read: where to push, what opens the door, what does not. */
const CiteReq = z.array(z.string().trim().min(1).max(24)).min(1).max(16);
export const MapActorSchema = z.object({ id: Id, name: text(100), side: z.enum(SIDES).optional() });
export const MapStepSchema = z.object({
  id: Id,
  label: text(90),
  kind: z.enum(MAP_STEP_KINDS),
  /** an actor id from `actors`, or the institution, unit or role as text */
  actor: text(100),
  /** a duration or a moment: "4-8 weeks", "by 30 June 2027", "Q2 2027" */
  timing: text(80).optional(),
  detail: text(240).optional(),
  /** what must be true to pass this step: the eligibility or qualification gates, each sourced */
  gates: z.array(z.object({ label: text(160), cite: CiteReq })).max(8).optional(),
  /** optional placement: the column, left to right */
  col: z.number().int().min(0).max(12).optional(),
  cite: CiteReq,
});
export const MapFlowSchema = z.object({ from: Id, to: Id, label: text(60).optional() });
export const LeverSchema = z.object({
  id: Id,
  /** a step id or an actor id */
  at: Id,
  kind: z.enum(LEVER_KINDS),
  label: text(90),
  why: text(280),
  /** who, and through which channel */
  how: text(240),
  side: z.enum(SIDES),
  cite: CiteReq,
});
export const ProcessMapSchema = z.object({
  id: Id,
  title: text(120),
  /** what the map explains, in one or two sentences (a map without it is still drawn) */
  explains: text(300).optional(),
  kind: z.enum(MAP_KINDS).optional(),
  /** a map drawn from a pattern, not from this case's sources: shown as such */
  illustrative: z.boolean().optional(),
  actors: z.array(z.unknown()).max(10).optional(),
  steps: z.array(z.unknown()).min(2).max(24),
  flow: z.array(z.unknown()).max(40),
  leverage: z.array(z.unknown()).max(24).optional(),
  cite: Cite,
});
export const RiskSchema = z.object({
  id: Id,
  kind: z.enum(RISK_KINDS),
  severity: z.enum(SEVERITY),
  title: text(140),
  detail: text(300).optional(),
  fix: text(240),
  cite: Cite,
});

/** A hierarchy is a tree: each node names its parent (none = a root). */
export const HierNodeSchema = z.object({
  id: Id, label: text(90), sub: text(120).optional(), kind: z.enum(HIER_KINDS),
  parent: Id.optional(), status: z.enum(DOOR_STATUS).optional(), note: text(200).optional(), cite: CiteReq,
  /** the unit the client must speak to (the end of the org chain) */
  target: z.boolean().optional(),
  /** who to speak to there, as printed: name, role, as-of date */
  person: text(160).optional(),
});
export const HierarchySchema = z.object({
  id: Id, title: text(120), explains: text(300).optional(),
  nodes: z.array(z.unknown()).min(2).max(40), cite: Cite,
});
/** A network: actors and the public, cited ties between them. */
export const NetNodeSchema = z.object({ id: Id, label: text(90), kind: z.enum(NET_NODE_KINDS), role: text(140).optional(), cite: CiteReq });
export const NetEdgeSchema = z.object({ from: Id, to: Id, kind: z.enum(NET_EDGE_KINDS), label: text(80).optional(), cite: CiteReq });
export const NetworkSchema = z.object({
  id: Id, title: text(120), explains: text(300).optional(),
  nodes: z.array(z.unknown()).min(2).max(30), edges: z.array(z.unknown()).max(60), cite: Cite,
});

export type Answer = z.infer<typeof AnswerSchema>;
export type Door = z.infer<typeof DoorSchema>;
export type Level = Omit<z.infer<typeof LevelSchema>, "doors"> & { doors: Door[] };
export type Step = z.infer<typeof StepSchema>;
export type Track = Omit<z.infer<typeof TrackSchema>, "steps"> & { steps: Step[] };
export type Roadmap = Omit<z.infer<typeof RoadmapSchema>, "tracks"> & { tracks: Track[] };
export type Role = z.infer<typeof RoleSchema>;
export type Unit = Omit<z.infer<typeof UnitSchema>, "roles"> & { roles: Role[] };
export type Institution = Omit<z.infer<typeof InstitutionSchema>, "units"> & { units: Unit[] };
export type Instrument = z.infer<typeof InstrumentSchema>;
export type Funding = Omit<z.infer<typeof FundingSchema>, "instruments"> & { instruments: Instrument[] };
export type FlowNode = z.infer<typeof NodeSchema>;
export type FlowEdge = z.infer<typeof EdgeSchema>;
export type Process = Omit<z.infer<typeof ProcessSchema>, "nodes" | "edges"> & { nodes: FlowNode[]; edges: FlowEdge[] };
export type Risk = z.infer<typeof RiskSchema>;
export type MapActor = z.infer<typeof MapActorSchema>;
export type MapStep = z.infer<typeof MapStepSchema>;
export type MapFlow = z.infer<typeof MapFlowSchema>;
export type Lever = z.infer<typeof LeverSchema>;
export type HierNode = z.infer<typeof HierNodeSchema>;
export type Hierarchy = Omit<z.infer<typeof HierarchySchema>, "nodes"> & { nodes: HierNode[] };
export type NetNode = z.infer<typeof NetNodeSchema>;
export type NetEdge = z.infer<typeof NetEdgeSchema>;
export type Network = Omit<z.infer<typeof NetworkSchema>, "nodes" | "edges"> & { nodes: NetNode[]; edges: NetEdge[] };
export type ProcessMap = Omit<z.infer<typeof ProcessMapSchema>, "actors" | "steps" | "flow" | "leverage"> & {
  actors: MapActor[]; steps: MapStep[]; flow: MapFlow[]; leverage: Lever[];
};

export type Board = {
  title?: string;
  stage?: (typeof STAGES)[number];
  answer?: Answer;
  routes?: { levels: Level[] };
  roadmap?: Roadmap;
  stakeholders?: { institutions: Institution[] };
  funding_stack?: Funding;
  process?: Process[];
  process_maps?: ProcessMap[];
  hierarchies?: Hierarchy[];
  networks?: Network[];
  risks_flags?: Risk[];
};
export const SECTIONS = ["answer", "routes", "roadmap", "stakeholders", "funding_stack", "process", "process_maps", "hierarchies", "networks", "risks_flags"] as const;
export type Section = (typeof SECTIONS)[number];

// ── reading one block ──────────────────────────────────────────────────────

const slug = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "item";

/** An item without an id gets one from its name, so a later turn can still update it. */
function withId(v: unknown): unknown {
  if (!v || typeof v !== "object" || Array.isArray(v)) return v;
  const o = v as Record<string, unknown>;
  if (typeof o.id === "string" && o.id.trim()) return o;
  const name = [o.name, o.label, o.title, o.role].find((x) => typeof x === "string" && x.trim()) as string | undefined;
  return name ? { ...o, id: slug(name) } : o;
}

function one<T>(schema: z.ZodType<T>, v: unknown, where: string, warnings: string[]): T | null {
  const r = schema.safeParse(withId(v));
  if (r.success) return r.data;
  const issue = r.error.issues[0];
  warnings.push(`${where}: ${issue ? `${issue.path.join(".") || "item"} ${issue.message}` : "unreadable"}`.slice(0, 200));
  return null;
}
function many<T>(schema: z.ZodType<T>, list: unknown, where: string, warnings: string[]): T[] {
  if (!Array.isArray(list)) { if (list !== undefined) warnings.push(`${where}: expected a list`); return []; }
  return list.map((v, i) => one(schema, v, `${where}[${i}]`, warnings)).filter((x): x is T => x !== null);
}

/** One block's JSON as a (partial) board. Unknown keys are ignored. */
export function readBoard(raw: unknown, warnings: string[] = []): Board {
  const out: Board = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) { warnings.push("the block is not a JSON object"); return out; }
  const b = raw as Record<string, unknown>;
  if (typeof b.title === "string" && b.title.trim()) out.title = b.title.trim().slice(0, 140);
  const stage = typeof b.stage === "string" ? (STAGE_ALIASES[b.stage] ?? b.stage) : undefined;
  if (STAGES.includes(stage as Board["stage"] & string)) out.stage = stage as Board["stage"];
  if (b.answer !== undefined) {
    // The answer is the headline: an over-long one is cut to its first three
    // lines and named, never dropped (16 Nov: a held-out run lost its whole
    // answer card to a fourth line). The judge still marks the length.
    let src = b.answer;
    const lines = (src as { lines?: unknown })?.lines;
    if (Array.isArray(lines) && lines.length > 3) {
      warnings.push(`answer: ${lines.length} lines, showing the first 3 (the rule is three)`);
      src = { ...(src as object), lines: lines.slice(0, 3) };
    }
    const a = one(AnswerSchema, src, "answer", warnings); if (a) out.answer = a;
  }
  if (b.routes !== undefined) {
    const src = Array.isArray(b.routes) ? { levels: b.routes } : (b.routes as Record<string, unknown>);
    out.routes = {
      levels: many(LevelSchema, src?.levels, "routes.levels", warnings)
        .map((l) => ({ ...l, doors: many(DoorSchema, l.doors, `routes.${l.id}.doors`, warnings) })),
    };
  }
  if (b.roadmap !== undefined) {
    const r = one(RoadmapSchema, b.roadmap, "roadmap", warnings);
    if (r) out.roadmap = { ...r, tracks: many(TrackSchema, r.tracks, "roadmap.tracks", warnings).map((t) => ({ ...t, steps: many(StepSchema, t.steps, `roadmap.${t.id}.steps`, warnings) })) };
  }
  if (b.stakeholders !== undefined) {
    const src = Array.isArray(b.stakeholders) ? { institutions: b.stakeholders } : (b.stakeholders as Record<string, unknown>);
    out.stakeholders = {
      institutions: many(InstitutionSchema, src?.institutions, "stakeholders", warnings).map((inst) => ({
        ...inst,
        units: many(UnitSchema, inst.units, `stakeholders.${inst.id}.units`, warnings)
          .map((u) => ({ ...u, roles: many(RoleSchema, u.roles, `stakeholders.${inst.id}.${u.id}.roles`, warnings) })),
      })),
    };
  }
  if (b.funding_stack !== undefined) {
    // A need without a figure is left out, not the whole stack (17 Nov: two of
    // eighteen saved boards lost their funding stack this way).
    let fsrc = b.funding_stack;
    const need = (fsrc as { need?: { amount?: unknown } } | null)?.need;
    if (need !== undefined && (typeof need !== "object" || need === null || typeof need.amount !== "number" || !(need.amount > 0))) {
      warnings.push("funding_stack: need has no positive amount, so it is left out");
      const { need: _drop, ...rest } = fsrc as Record<string, unknown>; void _drop; fsrc = rest;
    }
    const f = one(FundingSchema, fsrc, "funding_stack", warnings);
    if (f) out.funding_stack = { ...f, instruments: many(InstrumentSchema, f.instruments, "funding_stack.instruments", warnings) };
  }
  if (b.process !== undefined) {
    const list = Array.isArray(b.process) ? b.process : [b.process];
    out.process = many(ProcessSchema, list, "process", warnings).map((p) => {
      const nodes = many(NodeSchema, p.nodes, `process.${p.id}.nodes`, warnings);
      const ids = new Set(nodes.map((n) => n.id));
      const edges = many(EdgeSchema, p.edges, `process.${p.id}.edges`, warnings).filter((e) => {
        const ok = ids.has(e.from) && ids.has(e.to);
        if (!ok) warnings.push(`process.${p.id}: an edge names a node that is not there (${e.from} to ${e.to})`);
        return ok;
      });
      return { ...p, nodes, edges };
    });
  }
  if (b.process_maps !== undefined) {
    const list = Array.isArray(b.process_maps) ? b.process_maps : [b.process_maps];
    out.process_maps = many(ProcessMapSchema, list.map((m, i) => normaliseMap(m, `process_maps[${i}]`, warnings)), "process_maps", warnings)
      .map((m) => readMap(m, warnings));
  }
  if (b.hierarchies !== undefined) {
    const list = Array.isArray(b.hierarchies) ? b.hierarchies : [b.hierarchies];
    out.hierarchies = many(HierarchySchema, list, "hierarchies", warnings).map((h) => readHierarchy(h, warnings));
  }
  if (b.networks !== undefined) {
    const list = Array.isArray(b.networks) ? b.networks : [b.networks];
    out.networks = many(NetworkSchema, list, "networks", warnings).map((n) => readNetwork(n, warnings));
  }
  if (b.risks_flags !== undefined) out.risks_flags = many(RiskSchema, b.risks_flags, "risks_flags", warnings);
  return out;
}

/** The near-misses a brain makes when it writes a map from memory, read for
 *  what they unambiguously mean instead of dropping the whole map (16 Nov: every
 *  map of six held-out runs was lost this way). Each repair is named in the
 *  warnings, so the drift stays visible:
 *  - an unknown map `kind` (optional) is left out, not the map;
 *  - no `flow`: the steps in the order written;
 *  - a lever's `on` / `type` are `at` / `kind`; a lever without a `label` takes
 *    the start of its `why`.
 *  Anything else that is wrong still fails the schema and is named. */
function normaliseMap(raw: unknown, where: string, warnings: string[]): unknown {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return raw;
  const m = { ...(raw as Record<string, unknown>) };
  if (m.kind !== undefined && !(MAP_KINDS as readonly unknown[]).includes(m.kind)) {
    warnings.push(`${where}: kind "${String(m.kind)}" is not a map kind, so it is left out`);
    delete m.kind;
  }
  if (m.flow === undefined && Array.isArray(m.steps)) {
    const ids = m.steps.map((s) => (s && typeof s === "object" ? (s as Record<string, unknown>).id : undefined)).filter((id): id is string => typeof id === "string");
    m.flow = ids.slice(1).map((to, i) => ({ from: ids[i], to }));
    warnings.push(`${where}: no flow, so the steps are joined in the order written`);
  }
  if (Array.isArray(m.steps)) {
    // a gate written as plain text is kept, labelled unverified (it has no source)
    m.steps = m.steps.map((st, i) => {
      if (!st || typeof st !== "object" || Array.isArray(st)) return st;
      const o = st as Record<string, unknown>;
      if (!Array.isArray(o.gates)) return st;
      let fixed = false;
      const gates = o.gates.map((g) => { if (typeof g === "string" && g.trim()) { fixed = true; return { label: g.trim(), cite: ["unverified"] }; } return g; });
      if (fixed) warnings.push(`${where}.steps[${i}]: a gate without a source is labelled unverified`);
      return { ...o, gates };
    });
  }
  if (Array.isArray(m.leverage)) {
    m.leverage = m.leverage.map((l, i) => {
      if (!l || typeof l !== "object" || Array.isArray(l)) return l;
      const o = { ...(l as Record<string, unknown>) };
      const fixed: string[] = [];
      if (o.at === undefined && typeof o.on === "string") { o.at = o.on; delete o.on; fixed.push("on as at"); }
      if (o.kind === undefined && typeof o.type === "string") { o.kind = o.type; delete o.type; fixed.push("type as kind"); }
      if (o.label === undefined && typeof o.why === "string" && o.why.trim()) {
        const w = o.why.trim();
        o.label = w.length <= 90 ? w : w.slice(0, 87).replace(/\s+\S*$/, "") + "...";
        fixed.push("label from why");
      }
      if (fixed.length) warnings.push(`${where}.leverage[${i}]: read ${fixed.join(", ")}`);
      return o;
    });
  }
  return m;
}

/** A tree's nodes, checked: a node whose parent is not in the tree becomes a
 *  root (named), and a parent chain that loops is cut where it loops (named). */
function readHierarchy(h: z.infer<typeof HierarchySchema>, warnings: string[]): Hierarchy {
  const where = `hierarchies.${h.id}`;
  const nodes = many(HierNodeSchema, h.nodes.map((n) => {
    // a node with no source is labelled, not dropped: the structure is the point
    if (n && typeof n === "object" && !Array.isArray(n) && (n as Record<string, unknown>).cite === undefined) {
      warnings.push(`${where}: node ${String((n as Record<string, unknown>).id)} has no source, labelled unverified`);
      return { ...(n as object), cite: ["unverified"] };
    }
    return n;
  }), `${where}.nodes`, warnings);
  const ids = new Set(nodes.map((n) => n.id));
  for (const n of nodes) if (n.parent && !ids.has(n.parent)) { warnings.push(`${where}: ${n.id}'s parent ${n.parent} is not in the tree, drawn as a root`); delete n.parent; }
  const parent = new Map(nodes.map((n) => [n.id, n.parent]));
  for (const n of nodes) {
    const seen = new Set([n.id]);
    let p = n.parent;
    while (p) { if (seen.has(p)) { warnings.push(`${where}: ${n.id} sits in a loop, drawn as a root`); delete n.parent; parent.set(n.id, undefined); break; } seen.add(p); p = parent.get(p); }
  }
  return { ...h, nodes };
}

/** A network's ties, checked: a tie to an actor that is not there is left out and named. */
function readNetwork(n: z.infer<typeof NetworkSchema>, warnings: string[]): Network {
  const where = `networks.${n.id}`;
  const nodes = many(NetNodeSchema, n.nodes, `${where}.nodes`, warnings);
  const ids = new Set(nodes.map((x) => x.id));
  const edges = many(NetEdgeSchema, n.edges, `${where}.edges`, warnings).filter((e) => {
    const ok = ids.has(e.from) && ids.has(e.to) && e.from !== e.to;
    if (!ok) warnings.push(`${where}: a tie names an actor that is not there (${e.from} to ${e.to})`);
    return ok;
  });
  return { ...n, nodes, edges };
}

/** A map's parts, checked against each other: a flow edge or a lever that
 *  names a step or actor that is not there is left out and named. */
function readMap(m: z.infer<typeof ProcessMapSchema>, warnings: string[]): ProcessMap {
  const where = `process_maps.${m.id}`;
  const actors = many(MapActorSchema, m.actors ?? [], `${where}.actors`, warnings);
  const steps = many(MapStepSchema, m.steps, `${where}.steps`, warnings);
  const stepIds = new Set(steps.map((s) => s.id));
  const flow = many(MapFlowSchema, m.flow, `${where}.flow`, warnings).filter((e) => {
    const ok = stepIds.has(e.from) && stepIds.has(e.to);
    if (!ok) warnings.push(`${where}: a flow edge names a step that is not there (${e.from} to ${e.to})`);
    return ok;
  });
  const lanes = new Set(mapLanes({ actors, steps }).map((l) => l.id));
  const leverage = many(LeverSchema, m.leverage ?? [], `${where}.leverage`, warnings).filter((l) => {
    const ok = stepIds.has(l.at) || lanes.has(l.at);
    if (!ok) warnings.push(`${where}: lever ${l.id} sits on "${l.at}", which is neither a step nor an actor`);
    return ok;
  });
  return { ...m, actors, steps, flow, leverage };
}

/** The swimlanes of a map: one per actor, in the order the steps first meet
 *  them (an actor listed but used by no step comes last). A step's actor is an
 *  actor id, or free text: its own lane, id = its slug. */
export function mapLanes(m: { actors: MapActor[]; steps: MapStep[] }): (MapActor & { steps: string[] })[] {
  const known = new Map(m.actors.map((a) => [a.id, a]));
  const out: (MapActor & { steps: string[] })[] = [];
  for (const s of m.steps) {
    const id = laneOf(m, s);
    let lane = out.find((l) => l.id === id);
    if (!lane) { lane = { ...(known.get(id) ?? { id, name: s.actor }), steps: [] }; out.push(lane); }
    lane.steps.push(s.id);
  }
  for (const a of m.actors) if (!out.some((l) => l.id === a.id)) out.push({ ...a, steps: [] });
  return out;
}
/** The lane id a step sits in. */
export const laneOf = (m: { actors: MapActor[] }, s: MapStep) => (m.actors.some((a) => a.id === s.actor) ? s.actor : slug(s.actor));

// ── finding blocks in a reply ──────────────────────────────────────────────

const BLOCK_RE = new RegExp(String.raw`^(\`{3,}|~{3,})[ \t]*${BOARD_FENCE}[^\n]*\n([\s\S]*?)^\1[ \t]*$`, "gm");
const OPEN_RE = new RegExp(String.raw`^(\`{3,}|~{3,})[ \t]*${BOARD_FENCE}[^\n]*\n[\s\S]*$`, "m");

/** The JSON bodies of every complete board block in a reply, in order. */
export function boardBlocks(text: string): string[] {
  return [...text.matchAll(BLOCK_RE)].map((m) => m[2]);
}

/** The reply without its board blocks (they show on the Board tab). A block
 *  still being written (no closing fence yet) is folded too. */
export function withoutBoard(text: string, marker = "*The board is updated: see the Board tab.*"): string {
  const done = text.replace(BLOCK_RE, () => marker);
  return done.replace(OPEN_RE, "*Drawing the board…*").replace(/\n{3,}/g, "\n\n").trimEnd();
}

/** A model sometimes leaves a trailing comma; nothing more is forgiven. */
function parseJson(body: string): unknown {
  try { return JSON.parse(body); } catch { /* try once more */ }
  return JSON.parse(body.replace(/,(\s*[}\]])/g, "$1"));
}

// ── folding a conversation ─────────────────────────────────────────────────

export type Folded = {
  board: Board;
  /** how many blocks were read, and the reply index of the latest */
  blocks: number;
  latest: number | null;
  /** keys ("routes:eu:eifo-guarantee", "answer") the latest block set: shown as new */
  fresh: Set<string>;
  warnings: string[];
};

const byId = <T extends { id: string }>(a: T[] = [], b: T[], fresh: Set<string> | null, prefix: string, inner?: (x: T, y: T) => T): T[] => {
  const out = [...a];
  for (const item of b) {
    const at = out.findIndex((x) => x.id === item.id);
    fresh?.add(`${prefix}:${item.id}`);
    if (at < 0) out.push(item);
    else out[at] = inner ? inner(out[at], item) : item;
  }
  return out;
};

/** Merge a later (partial) board into an earlier one. */
export function mergeBoard(base: Board, next: Board, fresh: Set<string> | null = null): Board {
  const out: Board = { ...base };
  if (next.title) out.title = next.title;
  if (next.stage) out.stage = next.stage;
  if (next.answer) { out.answer = next.answer; fresh?.add("answer"); }
  if (next.routes) {
    out.routes = { levels: byId(base.routes?.levels, next.routes.levels, null, "level", (x, y) => ({ ...x, ...y, doors: byId(x.doors, y.doors, fresh, `routes:${x.id}`) })) };
    for (const l of next.routes.levels) for (const d of l.doors) fresh?.add(`routes:${l.id}:${d.id}`);
  }
  if (next.roadmap) {
    const r = next.roadmap;
    out.roadmap = {
      ...base.roadmap, ...r,
      tracks: byId(base.roadmap?.tracks, r.tracks, null, "track", (x, y) => ({ ...x, ...y, steps: byId(x.steps, y.steps, null, "") })),
    };
    // a step id is unique across the roadmap: a later block that places a step in another track MOVES it there
    // (4 Dec: "Fund the EU company" moved from Q2 2027 to Later and was drawn in both, a duplicate React key)
    const placedIn = new Map<string, string>();
    for (const t of r.tracks) for (const s of t.steps) placedIn.set(s.id, t.id);
    out.roadmap.tracks = out.roadmap.tracks.map((t) => ({ ...t, steps: t.steps.filter((s) => !placedIn.has(s.id) || placedIn.get(s.id) === t.id) }));
    for (const t of r.tracks) for (const s of t.steps) fresh?.add(`roadmap:${s.id}`);
  }
  if (next.stakeholders) {
    out.stakeholders = {
      institutions: byId(base.stakeholders?.institutions, next.stakeholders.institutions, null, "inst", (x, y) => ({
        ...x, ...y, units: byId(x.units, y.units, null, "unit", (u, v) => ({ ...u, ...v, roles: byId(u.roles, v.roles, null, "") })),
      })),
    };
    for (const i of next.stakeholders.institutions) for (const u of i.units) for (const r of u.roles) fresh?.add(`stakeholders:${i.id}:${u.id}:${r.id}`);
  }
  if (next.funding_stack) {
    const f = next.funding_stack;
    out.funding_stack = { ...base.funding_stack, ...f, instruments: byId(base.funding_stack?.instruments, f.instruments, fresh, "funding") };
  }
  if (next.process) out.process = byId(base.process, next.process, fresh, "process");
  if (next.process_maps) out.process_maps = byId(base.process_maps, next.process_maps, fresh, "pmap");
  if (next.hierarchies) out.hierarchies = byId(base.hierarchies, next.hierarchies, fresh, "hier", (x, y) => ({ ...x, ...y, nodes: byId(x.nodes, y.nodes, fresh, `hier:${x.id}`) }));
  if (next.networks) out.networks = byId(base.networks, next.networks, fresh, "net", (x, y) => {
    const key = (e: NetEdge) => `${e.from}|${e.to}|${e.kind}`;
    const edges = [...x.edges.filter((e) => !y.edges.some((f) => key(f) === key(e))), ...y.edges];
    return { ...x, ...y, nodes: byId(x.nodes, y.nodes, fresh, `net:${x.id}`), edges };
  });
  if (next.risks_flags) out.risks_flags = byId(base.risks_flags, next.risks_flags, fresh, "risk");
  return out;
}

/** The board of a conversation: every block of every agent reply, in order. */
export function foldBoard(messages: { role: string; text: string }[]): Folded {
  let board: Board = {};
  let blocks = 0;
  let latest: number | null = null;
  let fresh = new Set<string>();
  const warnings: string[] = [];
  messages.forEach((m, i) => {
    if (m.role !== "agent" || !m.text) return;
    for (const body of boardBlocks(m.text)) {
      let raw: unknown;
      try { raw = parseJson(body); } catch { warnings.push(`reply ${i + 1}: the board block is not valid JSON`); continue; }
      const w: string[] = [];
      const part = readBoard(raw, w);
      warnings.push(...w.map((x) => `reply ${i + 1}: ${x}`));
      if (latest !== i) fresh = new Set();
      board = mergeBoard(board, part, fresh);
      blocks++;
      latest = i;
    }
  });
  return { board, blocks, latest, fresh, warnings };
}

export const boardIsEmpty = (b: Board) => SECTIONS.every((s) => {
  const v = b[s];
  if (!v) return true;
  if (Array.isArray(v)) return v.length === 0;
  if (s === "routes") return !b.routes?.levels.length;
  if (s === "roadmap") return !b.roadmap?.tracks.length;
  if (s === "stakeholders") return !b.stakeholders?.institutions.length;
  if (s === "funding_stack") return !b.funding_stack?.instruments.length;
  return false;
});

// ── helpers the views share ────────────────────────────────────────────────

const monthIndex = (s: string) => { const [y, m] = s.split("-").map(Number); return y * 12 + (m - 1); };

/** A roadmap time as a month offset from the origin. A date before any origin
 *  is known uses the earliest date in the roadmap as month 0. */
export function monthsOf(when: number | string, origin: string | undefined): number {
  if (typeof when === "number") return when;
  const day = when.length > 7 ? Number(when.slice(8, 10)) : 1;
  const frac = (day - 1) / 30;
  return origin ? monthIndex(when) - monthIndex(origin) + frac : frac;
}

/** The roadmap's origin: as given, else the earliest date it uses. */
export function roadmapOrigin(r: Roadmap): string | undefined {
  if (r.origin) return r.origin;
  const dates = r.tracks.flatMap((t) => t.steps.flatMap((s) => [s.start, s.end])).filter((x): x is string => typeof x === "string").sort();
  return dates[0]?.slice(0, 7);
}

const SYMBOL: Record<string, string> = { EUR: "€", USD: "$", GBP: "£", DKK: "DKK ", CHF: "CHF " };
/** €1.5M, €400K, €12M: compact, for labels. */
export function money(n: number, currency = "EUR"): string {
  const s = SYMBOL[currency.toUpperCase()] ?? `${currency.toUpperCase()} `;
  const fmt = (v: number) => (v >= 10 || Number.isInteger(v) ? Math.round(v).toString() : v.toFixed(1).replace(/\.0$/, ""));
  if (n >= 1e9) return `${s}${fmt(n / 1e9)}B`;
  if (n >= 1e6) return `${s}${fmt(n / 1e6)}M`;
  if (n >= 1e3) return `${s}${fmt(n / 1e3)}K`;
  return `${s}${Math.round(n)}`;
}
export function moneyRange(i: Pick<Instrument, "amount" | "amount_max">, currency = "EUR"): string | null {
  if (i.amount === undefined && i.amount_max === undefined) return null;
  if (i.amount !== undefined && i.amount_max !== undefined && i.amount_max > i.amount) {
    const hi = money(i.amount_max, currency);
    const lo = money(i.amount, currency);
    const unit = hi.slice(-1);
    return lo.endsWith(unit) && /[KMB]/.test(unit) ? `${lo.slice(0, -1)}–${hi.replace(/^[^0-9]+/, "")}` : `${lo}–${hi}`;
  }
  return money(i.amount ?? i.amount_max!, currency);
}
/** The amount a bar draws: the midpoint of a range. */
export const barAmount = (i: Pick<Instrument, "amount" | "amount_max">) =>
  i.amount !== undefined && i.amount_max !== undefined ? (i.amount + i.amount_max) / 2 : i.amount ?? i.amount_max ?? 0;

/** Citation entries split into chips (c/w ids) and labels (judgement, unverified). */
export function splitCite(cite: string[] | undefined): { ids: string[]; labels: string[] } {
  const ids: string[] = [], labels: string[] = [];
  for (const c of cite ?? []) {
    const t = c.replace(/^\[|\]$/g, "").replace(/^\(|\)$/g, "").trim();
    if (/^[cw]\d+$/i.test(t)) ids.push(t.toLowerCase()); else if (t) labels.push(t.toLowerCase());
  }
  return { ids, labels };
}

/** Layers for a left-to-right flow: a node sits one column right of the
 *  furthest node that feeds it; edges that point back (a cycle) stay edges,
 *  drawn as return arcs. */
export function flowLayers(nodes: FlowNode[], edges: FlowEdge[]): { col: Record<string, number>; row: Record<string, number>; cols: number; rows: number; back: Set<number> } {
  const ids = nodes.map((n) => n.id);
  const order = new Map(ids.map((id, i) => [id, i]));
  // forward edges: from a node listed earlier to one listed later, or a DAG edge found by DFS
  const back = new Set<number>();
  const adj = new Map<string, { to: string; i: number }[]>(ids.map((id) => [id, []]));
  edges.forEach((e, i) => adj.get(e.from)?.push({ to: e.to, i }));
  const state = new Map<string, 0 | 1 | 2>();
  const visit = (id: string) => {
    state.set(id, 1);
    for (const { to, i } of adj.get(id) ?? []) {
      const s = state.get(to) ?? 0;
      if (s === 1) back.add(i);
      else if (s === 0) visit(to);
    }
    state.set(id, 2);
  };
  // the author's order decides where a cycle is cut: the first node listed is the start
  for (const id of ids) if (!state.get(id)) visit(id);
  const col: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
  for (let pass = 0; pass < ids.length; pass++) {
    let moved = false;
    edges.forEach((e, i) => {
      if (back.has(i) || e.from === e.to) return;
      if (col[e.to] < col[e.from] + 1) { col[e.to] = col[e.from] + 1; moved = true; }
    });
    if (!moved) break;
  }
  // a node may pin its own place (col, row): the author knows the picture
  for (const n of nodes) if (n.col !== undefined) col[n.id] = n.col;
  const cols = Math.max(0, ...Object.values(col)) + 1;
  const row: Record<string, number> = {};
  const used = new Set<string>();
  for (const n of nodes) if (n.row !== undefined) { row[n.id] = n.row; used.add(`${col[n.id]}:${n.row}`); }
  for (const id of [...ids].sort((a, b) => col[a] - col[b] || order.get(a)! - order.get(b)!)) {
    if (row[id] !== undefined) continue;
    let r = 0;
    while (used.has(`${col[id]}:${r}`)) r++;
    row[id] = r; used.add(`${col[id]}:${r}`);
  }
  return { col, row, cols, rows: Math.max(1, ...Object.values(row).map((r) => r + 1)), back };
}

/** Where each step of a process map sits: its column (left to right, by the
 *  flow; a step may pin `col`), its lane (its actor) and, when two steps of
 *  one actor share a column, its row inside the lane. Flow edges that point
 *  back (a loop: a second reading, a resubmission) are returned in `back`. */
export function mapLayout(m: ProcessMap): {
  lanes: (MapActor & { steps: string[] })[]; col: Record<string, number>; lane: Record<string, number>; sub: Record<string, number>;
  cols: number; subs: number[]; back: Set<number>;
} {
  const lanes = mapLanes(m);
  const L = flowLayers(m.steps.map((s) => ({ id: s.id, label: s.label, col: s.col })), m.flow.map((e) => ({ from: e.from, to: e.to, label: e.label ?? "" })));
  const lane: Record<string, number> = {};
  lanes.forEach((l, i) => l.steps.forEach((id) => { lane[id] = i; }));
  const sub: Record<string, number> = {};
  const used = new Map<string, number>();
  for (const s of m.steps) {
    const k = `${lane[s.id]}:${L.col[s.id]}`;
    const n = used.get(k) ?? 0;
    sub[s.id] = n; used.set(k, n + 1);
  }
  const subs = lanes.map((_, i) => Math.max(1, ...m.steps.filter((s) => lane[s.id] === i).map((s) => sub[s.id] + 1)));
  return { lanes, col: L.col, lane, sub, cols: L.cols, subs, back: L.back };
}

// ── hierarchy and network layouts (pure; the views only scale them) ───────

/** A tidy tree: every leaf takes the next slot left to right, a parent sits
 *  centred over its children; depth is the row. Children keep the order written. */
export function hierarchyLayout(h: { nodes: HierNode[] }): { slot: Record<string, number>; depth: Record<string, number>; slots: number; depths: number; children: Record<string, string[]>; roots: string[] } {
  const children: Record<string, string[]> = {};
  const roots: string[] = [];
  for (const n of h.nodes) {
    if (n.parent) (children[n.parent] ??= []).push(n.id);
    else roots.push(n.id);
  }
  const slot: Record<string, number> = {};
  const depth: Record<string, number> = {};
  let next = 0;
  const place = (id: string, d: number): number => {
    depth[id] = d;
    const kids = children[id] ?? [];
    if (!kids.length) { slot[id] = next++; return slot[id]; }
    const xs = kids.map((k) => place(k, d + 1));
    slot[id] = (xs[0] + xs[xs.length - 1]) / 2;
    return slot[id];
  };
  for (const r of roots) place(r, 0);
  return { slot, depth, slots: Math.max(next, 1), depths: Math.max(0, ...Object.values(depth)) + 1, children, roots };
}

/** A network laid out around its hubs: every non-person actor is a hub on a
 *  ring (most-connected first, so the dense ones sit apart); each person sits
 *  between the hubs they are tied to, pulled toward the centre when they link
 *  several (the brokers), and fanned out when they share a spot. Unit square. */
export function networkLayout(n: { nodes: NetNode[]; edges: NetEdge[] }): Record<string, { x: number; y: number }> {
  const deg = new Map(n.nodes.map((x) => [x.id, 0]));
  for (const e of n.edges) { deg.set(e.from, (deg.get(e.from) ?? 0) + 1); deg.set(e.to, (deg.get(e.to) ?? 0) + 1); }
  const hubs = n.nodes.filter((x) => x.kind !== "person");
  const people = n.nodes.filter((x) => x.kind === "person");
  const pos: Record<string, { x: number; y: number }> = {};
  // interleave by degree so two dense hubs are not neighbours
  const byDeg = [...hubs].sort((a, b) => (deg.get(b.id) ?? 0) - (deg.get(a.id) ?? 0));
  const ring: NetNode[] = [];
  byDeg.forEach((h, i) => (i % 2 ? ring.push(h) : ring.unshift(h)));
  const R = 0.38;
  ring.forEach((h, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(ring.length, 1);
    pos[h.id] = ring.length === 1 ? { x: 0.5, y: 0.5 } : { x: 0.5 + R * Math.cos(a), y: 0.5 + R * Math.sin(a) };
  });
  const taken: { x: number; y: number }[] = [];
  people.forEach((p, i) => {
    const linked = n.edges.flatMap((e) => (e.from === p.id ? [e.to] : e.to === p.id ? [e.from] : [])).filter((id) => pos[id] && !people.some((q) => q.id === id));
    let x: number, y: number;
    if (!linked.length) { const a = (2 * Math.PI * i) / Math.max(people.length, 1); x = 0.5 + 0.08 * Math.cos(a); y = 0.5 + 0.08 * Math.sin(a); }
    else {
      x = linked.reduce((s, id) => s + pos[id].x, 0) / linked.length;
      y = linked.reduce((s, id) => s + pos[id].y, 0) / linked.length;
      // one tie: sit just inside the hub, toward the centre
      if (linked.length === 1) { x = x + (0.5 - x) * 0.42; y = y + (0.5 - y) * 0.42; }
    }
    // fan out from anyone already on this spot
    let k = 0;
    while (taken.some((t) => Math.hypot(t.x - x, t.y - y) < 0.075) && k < 12) { const a = k * 2.4; x += 0.06 * Math.cos(a); y += 0.06 * Math.sin(a); k++; }
    x = Math.min(0.94, Math.max(0.06, x)); y = Math.min(0.94, Math.max(0.06, y));
    taken.push({ x, y }); pos[p.id] = { x, y };
  });
  return pos;
}

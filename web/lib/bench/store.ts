// The bench app's local store. Server only (node:fs).
//
// Mandates and conversations hold client details, so they live OUTSIDE the
// repo, under ~/Mandate-backups/bench/ (MANDATE_BENCH_DATA overrides), one JSON
// file each, owner-only permissions. Every write is atomic (temp file + rename)
// so a crash or a restart mid-write never leaves half a file. All fs calls are
// synchronous: within the one dev-server process a read-modify-write cannot
// interleave with another.
//
// Repo writes (a run's grade, an accepted playbook proposal) go through
// writeRepoFile, which only writes the paths the model allows.
import { execFileSync, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  brainsOfPlaybook, BRAINS, foldFeedback, isId, proposalPathOk, RUN_FILE_RE,
  type AcceptedChange, type BenchConversation, type BenchMandate, type Brain, type ConversationSummary, type FeedbackEvent, type FeedbackItem, type Retest, type ReviewSet,
} from "./model";

/** The owner's real bench folder (what the app shows). */
export const realDataRoot = () => path.join(os.homedir(), "Mandate-backups", "bench");
/** Where the bench reads and writes. Under a test runner it is never the real
 *  folder: test runs once filled the owner's Review runs with junk. */
export const dataRoot = () => {
  const root = process.env.MANDATE_BENCH_DATA ?? realDataRoot();
  if (process.env.VITEST && path.resolve(root) === path.resolve(realDataRoot())) {
    throw new Error("refusing to use the real bench folder under a test: set MANDATE_BENCH_DATA to a temp directory");
  }
  return root;
};
export const repoRoot = () => process.env.MANDATE_BENCH_ROOT ?? path.resolve(process.cwd(), "..");
export const BENCH_RUNS_DIR = "mandate/eval/runs/bench";

const dir = (kind: "mandates" | "conversations") => {
  const d = path.join(dataRoot(), kind);
  mkdirSync(d, { recursive: true, mode: 0o700 });
  return d;
};

export function atomicWrite(file: string, content: string, mode = 0o600): void {
  mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${randomBytes(4).toString("hex")}.tmp`;
  try {
    writeFileSync(tmp, content, { mode });
    renameSync(tmp, file);
  } catch (e) {
    try { unlinkSync(tmp); } catch { /* already gone */ }
    throw e;
  }
}

export const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${randomBytes(5).toString("hex")}`;
export const nowIso = () => new Date().toISOString();

function readJsonFile<T>(file: string): T | null {
  try { return JSON.parse(readFileSync(file, "utf8")) as T; } catch { return null; }
}
function listJson<T>(d: string): T[] {
  return readdirSync(d).filter((f) => f.endsWith(".json")).map((f) => readJsonFile<T>(path.join(d, f))).filter((x): x is T => !!x);
}

// ── mandates ───────────────────────────────────────────────────────────────

/** Mandates written before the portfolio fields default to all brains, one portfolio. */
const withDefaults = (m: BenchMandate): BenchMandate => ({ ...m, portfolio_id: m.portfolio_id ?? "default", brains: m.brains?.length ? m.brains : [...BRAINS] });
export const listMandates = (): BenchMandate[] =>
  listJson<BenchMandate>(dir("mandates")).map(withDefaults).sort((a, b) => b.updated_at.localeCompare(a.updated_at));
export const getMandate = (id: string): BenchMandate | null => {
  const m = isId(id) ? readJsonFile<BenchMandate>(path.join(dir("mandates"), `${id}.json`)) : null;
  return m ? withDefaults(m) : null;
};
export function saveMandate(m: BenchMandate): void {
  if (!isId(m.id)) throw new Error("bad mandate id");
  atomicWrite(path.join(dir("mandates"), `${m.id}.json`), JSON.stringify(m, null, 2));
}

// ── conversations ──────────────────────────────────────────────────────────

export const getConversation = (id: string): BenchConversation | null =>
  isId(id) ? readJsonFile<BenchConversation>(path.join(dir("conversations"), `${id}.json`)) : null;
export function saveConversation(c: BenchConversation): void {
  if (!isId(c.id)) throw new Error("bad conversation id");
  atomicWrite(path.join(dir("conversations"), `${c.id}.json`), JSON.stringify(c, null, 2));
}
export const listConversations = (filter: { mandate_id?: string | null } = {}): BenchConversation[] =>
  listJson<BenchConversation>(dir("conversations"))
    .filter((c) => filter.mandate_id === undefined || c.mandate_id === filter.mandate_id)
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));

export const summarise = (c: BenchConversation, running = false): ConversationSummary => ({
  id: c.id, mandate_id: c.mandate_id, workstream_id: c.workstream_id ?? null, agent: c.agent, brain: c.brain, kind: c.kind, title: c.title,
  created_at: c.created_at, updated_at: c.updated_at, turns: c.messages.filter((m) => m.role === "client").length,
  ...(running ? { running } : {}),
});

/** Read-modify-write one conversation (synchronous, so not interleaved). */
export function updateConversation(id: string, fn: (c: BenchConversation) => void): BenchConversation | null {
  const c = getConversation(id);
  if (!c) return null;
  fn(c);
  c.updated_at = nowIso();
  saveConversation(c);
  return c;
}

// ── repo files: runs, playbooks, scenarios ─────────────────────────────────

/** Absolute path of a repo file the app may read or write, or null. */
export function repoPath(rel: string, kind: "proposal" | "run"): string | null {
  const ok = kind === "run" ? RUN_FILE_RE.test(rel) : proposalPathOk(rel);
  if (!ok) return null;
  const abs = path.resolve(repoRoot(), kind === "run" ? path.join(BENCH_RUNS_DIR, rel) : rel);
  const root = path.resolve(repoRoot()) + path.sep;
  return abs.startsWith(root) ? abs : null;
}

export function readRepoFile(abs: string): string | null {
  try { return readFileSync(abs, "utf8"); } catch { return null; }
}

export function writeRepoFile(abs: string, content: string): void {
  atomicWrite(abs, content, 0o644);
}

// ── the feedback queue ─────────────────────────────────────────────────────

const feedbackFile = () => { mkdirSync(dataRoot(), { recursive: true, mode: 0o700 }); return path.join(dataRoot(), "feedback.jsonl"); };

/** Append one event (one line; O_APPEND keeps concurrent small writes whole). */
export function appendFeedback(e: FeedbackEvent): void {
  appendFileSync(feedbackFile(), `${JSON.stringify(e)}\n`, { mode: 0o600 });
}
export function readFeedback(): FeedbackItem[] {
  let raw = "";
  try { raw = readFileSync(feedbackFile(), "utf8"); } catch { return []; }
  const events: FeedbackEvent[] = [];
  for (const line of raw.split("\n")) { if (!line.trim()) continue; try { events.push(JSON.parse(line)); } catch { /* a torn last line */ } }
  return foldFeedback(events);
}

const git = (args: string[]): string | null => {
  try { return execFileSync("git", args, { cwd: repoRoot(), encoding: "utf8", timeout: 5000, stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return null; }
};

/** The playbooks a brain reads right now, and the commit they are at. */
export function playbooksInForce(brain: Brain): FeedbackItem["playbooks"] {
  let files: string[] = [];
  try { files = readdirSync(path.join(repoRoot(), "mandate/playbooks")).filter((f) => f.endsWith(".md") && f !== "README.md"); } catch { /* none */ }
  files = files.filter((f) => brainsOfPlaybook(f).includes(brain)).map((f) => `mandate/playbooks/${f}`).sort();
  const sha = git(["rev-parse", "--short=10", "HEAD"]);
  const dirty = files.length ? (git(["status", "--porcelain", "--", ...files]) ?? "") !== "" : false;
  return { sha, dirty, files };
}

// ── re-tests ───────────────────────────────────────────────────────────────

const retestDir = () => { const d = path.join(dataRoot(), "retests"); mkdirSync(d, { recursive: true, mode: 0o700 }); return d; };
export const listRetests = (): Retest[] => listJson<Retest>(retestDir()).sort((a, b) => b.created_at.localeCompare(a.created_at));
export const getRetest = (id: string): Retest | null => (isId(id) ? readJsonFile<Retest>(path.join(retestDir(), `${id}.json`)) : null);
export function saveRetest(r: Retest): void {
  if (!isId(r.id)) throw new Error("bad retest id");
  atomicWrite(path.join(retestDir(), `${r.id}.json`), JSON.stringify(r, null, 2));
}

// ── accepted changes (so a re-test can undo one) ───────────────────────────

const changesFile = () => { mkdirSync(dataRoot(), { recursive: true, mode: 0o700 }); return path.join(dataRoot(), "accepted-changes.jsonl"); };
export function appendChange(c: AcceptedChange): void {
  appendFileSync(changesFile(), `${JSON.stringify(c)}\n`, { mode: 0o600 });
}
/** The changes one conversation's proposals made, oldest first. */
export function changesOf(conversationId: string): AcceptedChange[] {
  let raw = "";
  try { raw = readFileSync(changesFile(), "utf8"); } catch { return []; }
  const out: AcceptedChange[] = [];
  for (const line of raw.split("\n")) { if (!line.trim()) continue; try { const c = JSON.parse(line) as AcceptedChange; if (c.conversation_id === conversationId) out.push(c); } catch { /* torn */ } }
  return out;
}

// ── the eval code (Python), shared with the loop ───────────────────────────

/** Where mandate/eval's Python lives: this checkout (web/..), even when the store's
 *  repo (MANDATE_BENCH_ROOT) is a test fixture. */
export const codeRoot = () => path.resolve(process.cwd(), "..");

/** Run one step of mandate/eval/bench_retest.py: stdin in, stdout out. */
export function benchRetestPy(args: string[], input: string): { ok: true; out: string } | { ok: false; error: string } {
  const r = spawnSync(process.env.MANDATE_PYTHON ?? "python3", ["-m", "mandate.eval.bench_retest", ...args],
    { cwd: codeRoot(), env: { ...process.env, PYTHONPATH: codeRoot() }, input, encoding: "utf8", timeout: 60_000, maxBuffer: 20_000_000 });
  if (r.status === 0) return { ok: true, out: r.stdout };
  return { ok: false, error: (r.stderr || r.error?.message || `exit ${r.status}`).trim().split("\n").slice(-2).join(" ") };
}

// ── review sets (runs handed to a reviewer, in order) ──────────────────────

const reviewSetDir = () => { const d = path.join(dataRoot(), "review-sets"); mkdirSync(d, { recursive: true, mode: 0o700 }); return d; };
export const listReviewSets = (): ReviewSet[] => listJson<ReviewSet>(reviewSetDir()).sort((a, b) => b.created_at.localeCompare(a.created_at));
export const getReviewSet = (id: string): ReviewSet | null => (isId(id) ? readJsonFile<ReviewSet>(path.join(reviewSetDir(), `${id}.json`)) : null);
export function saveReviewSet(s: ReviewSet): void {
  if (!isId(s.id)) throw new Error("bad review set id");
  atomicWrite(path.join(reviewSetDir(), `${s.id}.json`), JSON.stringify(s, null, 2));
}

export const SCENARIO_RE =/^[a-z0-9][a-z0-9_-]*$/;
export function readScenario(id: string): string | null {
  if (!SCENARIO_RE.test(id)) return null;
  return readRepoFile(path.join(repoRoot(), "mandate/eval/scenarios", `${id}.yaml`));
}
export function listScenarios(): string[] {
  try { return readdirSync(path.join(repoRoot(), "mandate/eval/scenarios")).filter((f) => /^[a-z0-9][a-z0-9_-]*\.yaml$/.test(f)).map((f) => f.slice(0, -5)).sort(); }
  catch { return []; }
}

/** The interview guides an interview may run (mandate/playbooks/interviews/*.md). */
export const interviewGuides = (): string[] => {
  try { return readdirSync(path.join(repoRoot(), "mandate/playbooks/interviews")).filter((f) => /^[a-z0-9_-]+\.md$/.test(f)).sort(); }
  catch { return []; }
};

export const mtimeOf =(abs: string): string | null => {
  try { return statSync(abs).mtime.toISOString(); } catch { return null; }
};
export const exists = existsSync;

/** The knowledge map held up against the graph-core tables (mandate/eval/knowledge_coverage.py,
 *  read-only): the bench's Knowledge page. */
/** The one list of open loops (mandate/plans/open_loops.yaml), checked, as JSON. */
// Both checks below run Python and block the server while they do; the page polls "Needs you" while a turn runs,
// so they are cached (8 Dec: every bench request took 8-15 s while the groundwork queue ran).
type PyOut = { ok: true; out: string } | { ok: false; error: string };
const PYC = globalThis as unknown as { __benchPyCache?: Map<string, { at: number; key: string; v: PyOut }> };
const pyCache = (PYC.__benchPyCache ??= new Map());
function cached(name: string, key: string, ttlMs: number, run: () => PyOut): PyOut {
  const hit = pyCache.get(name);
  if (hit && hit.key === key && Date.now() - hit.at < ttlMs) return hit.v;
  const v = run();
  if (v.ok) pyCache.set(name, { at: Date.now(), key, v });
  return v;
}
const pyKey = (rel: string) => { try { return String(statSync(path.join(codeRoot(), rel)).mtimeMs); } catch { return "none"; } };

export function openLoopsPy(): PyOut {
  // the ledger changes only when its file does
  return cached("open_loops", pyKey("mandate/plans/open_loops.yaml"), 3600_000, openLoopsRun);
}
function openLoopsRun(): PyOut {
  const r = spawnSync(process.env.MANDATE_PYTHON ?? "python3", ["-m", "mandate.eval.open_loops", "--json"],
    { cwd: codeRoot(), env: { ...process.env, PYTHONPATH: codeRoot() }, encoding: "utf8", timeout: 30_000, maxBuffer: 5_000_000 });
  if (r.status === 0) return { ok: true, out: r.stdout };
  return { ok: false, error: (r.stderr || r.error?.message || `exit ${r.status}`).trim().split("\n").slice(-2).join(" ") };
}

export function knowledgeCoveragePy(): PyOut {
  // the coverage reads the production database: ten minutes is fresh enough for a count on a page
  return cached("knowledge_coverage", pyKey("mandate/brains/wincent/knowledge_map.yaml"), 600_000, knowledgeCoverageRun);
}
function knowledgeCoverageRun(): PyOut {
  const r = spawnSync(process.env.MANDATE_PYTHON ?? "python3", ["-m", "mandate.eval.knowledge_coverage", "--json"],
    { cwd: codeRoot(), env: { ...process.env, PYTHONPATH: codeRoot() }, encoding: "utf8", timeout: 60_000, maxBuffer: 20_000_000 });
  if (r.status === 0) return { ok: true, out: r.stdout };
  return { ok: false, error: (r.stderr || r.error?.message || `exit ${r.status}`).trim().split("\n").slice(-2).join(" ") };
}

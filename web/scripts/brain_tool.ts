/**
 * The bench: Wincent's and Regina's tools, without the model.
 *
 *   npx tsx web/scripts/brain_tool.ts <tool> '<json args>' [--profile <file.json | json>] [--run <ledger.json>]
 *
 * prints one JSON object: { tool, result, citations } on stdout.
 *
 * WHY. Phase 1 of mandate/plans/master_plan.md is a conversation with each
 * brain. Until the API budget returns, the conversation runs inside Claude Code
 * (.claude/agents/wincent.md): Claude Code is the model, and this script is its
 * hands. It runs the SAME handlers production gives the model
 * (wincentTools / reginaTools in web/lib/mandate/agent/mission.ts), so the bench
 * and production cannot drift: a fix to a tool is a fix to both.
 *
 * READ-ONLY. DATABASE_URL is replaced by CAPITAL_RO_DATABASE_URL before any
 * corpus code loads. Citations resolve through mandate.api.citations.resolve
 * (the function behind mandate-api's /grounding/cite) on that read-only
 * connection, via web/scripts/brain_tool_grounding.py. Nothing fetches into
 * grounding, saves to a workspace, or writes the profile; those tools are not
 * offered. No Anthropic call is made (`research` is replaced by the Claude Code
 * session's own WebSearch/WebFetch). fund_requirements embeds the focus with
 * Voyage (cents).
 *
 * USAGE LOG. Every call is logged as one mandate.tool_calls row (caller
 * 'bench'), by the same toolCallRow the agent loop uses: through mandate-api
 * when MANDATE_API_URL and MANDATE_SERVICE_TOKEN are set, otherwise appended to
 * web/.bench/tool_calls.jsonl (gitignored) for a later upload. --no-log skips it.
 *
 * RESEARCH COMPOUNDS: --ground. The long tail is not bulk-loaded (owner, 2026-11-10): what
 * Wincent researches is stored, so the next founder starts from it. With --ground, a page
 * the bench reads is stored the way production's `research` stores it: through mandate-api's
 * POST /grounding/fetch when MANDATE_API_URL + MANDATE_SERVICE_TOKEN are set, otherwise
 * through the bridge's `fetch` (the same store.fetch, extractor and public-host check) on
 * BENCH_GROUNDING_WRITE_URL. It enables the bench tool `ground_source {url, quote, label?}`:
 * store the page, then cite the quote on it, so a [wN] web source becomes a [cN]. A quote
 * that is not on the page as fetched is refused (UNVERIFIED), never cited. Grounding is
 * append-only: a bench fetch adds a source and can change none. Without --ground the bench
 * stays read-only, as before.
 *
 * CITATION IDS. Each call starts a fresh ledger unless --run names a ledger
 * file: then ids continue across calls ([c1], [c2]...) exactly as in one
 * production mission, and every citation is kept in that file.
 */
import { spawn, spawnSync } from "child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { createInterface } from "readline";
import { normaliseProfile, parsePriorLedger } from "./brainToolInputs";
import { loadEnvLocal } from "./loadEnv";

const WINCENT = ["check_brief", "find_instruments", "match_status", "find_intermediaries", "institution_tree", "stakeholders", "processes", "network", "assess_instrument", "fund_requirements", "application_route", "find_precedents", "read_agenda", "profile_get"];
/** Bench-only: production's `research` stores and cites in one model call; the bench's
 *  model (Claude Code) reads the web itself and stores what it cites with this. */
const BENCH_ONLY = ["ground_source"];
const REGINA = ["search_law", "document", "consultations", "actors"];

function usage(msg?: string): never {
  if (msg) console.error(msg);
  console.error(`usage: npx tsx web/scripts/brain_tool.ts <tool> '<json args>' [--profile <file|json>] [--run <ledger.json>] [--ground]
  wincent: ${WINCENT.join(", ")}
  regina:  ${REGINA.join(", ")}
  bench:   ${BENCH_ONLY.join(", ")} (needs --ground)
  --list   print each tool's description and input schema
  --ground store what is read in grounding (mandate-api if MANDATE_API_URL is set, else BENCH_GROUNDING_WRITE_URL)
  --no-log do not record the call in the usage log`);
  process.exit(2);
}

function parseArgs(argv: string[]) {
  const flags: Record<string, string> = {};
  const pos: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--list") flags.list = "1";
    else if (argv[i] === "--no-log") flags.nolog = "1";
    else if (argv[i] === "--ground") flags.ground = "1";
    else if (argv[i].startsWith("--")) flags[argv[i].slice(2)] = argv[++i] ?? "";
    else pos.push(argv[i]);
  }
  return { flags, pos };
}

const readJson = (s: string) => JSON.parse(existsSync(s) ? readFileSync(s, "utf8") : s);

/** The read-only grounding bridge: one Python child for the whole call. */
function groundingBridge(dbUrl: string) {
  const repo = path.resolve(__dirname, "..", "..");
  const child = spawn("python3", [path.join(__dirname, "brain_tool_grounding.py")], {
    cwd: repo, env: { ...process.env, BENCH_GROUNDING_URL: dbUrl, PYTHONPATH: repo }, stdio: ["pipe", "pipe", "inherit"],
  });
  const waiting: ((line: string) => void)[] = [];
  createInterface({ input: child.stdout }).on("line", (l) => waiting.shift()?.(l));
  let chain = Promise.resolve<unknown>(undefined);
  const ask = (req: Record<string, unknown>) => {
    const p = chain.then(() => new Promise<{ ok?: unknown; error?: string }>((res) => {
      waiting.push((l) => res(JSON.parse(l)));
      child.stdin.write(JSON.stringify(req) + "\n");
    }));
    chain = p.catch(() => undefined);
    return p;
  };
  return { ask, close: () => child.stdin.end() };
}

async function main() {
  // Runnable from the repo root as documented: tsx resolves the "@/" alias from
  // the tsconfig in the working directory, so re-enter once with web's tsconfig
  // named (the caller's cwd is kept, so relative paths still mean what they say).
  if (!process.env.TSX_TSCONFIG_PATH) {
    const r = spawnSync(process.execPath, [...process.execArgv, ...process.argv.slice(1)], {
      stdio: "inherit", env: { ...process.env, TSX_TSCONFIG_PATH: path.resolve(__dirname, "..", "tsconfig.json") },
    });
    process.exit(r.status ?? 1);
  }
  const { flags, pos } = parseArgs(process.argv.slice(2));
  // Paths given on the command line are the caller's; resolve them before the
  // env walk moves into web/ (where web/.env.local and its ancestors are found).
  const isPath = (s?: string) => !!s && !s.trim().startsWith("{") && !s.trim().startsWith("[");
  for (const k of ["profile", "run"]) if (isPath(flags[k])) flags[k] = path.resolve(flags[k]);
  if (isPath(pos[1])) pos[1] = path.resolve(pos[1]);
  process.chdir(path.resolve(__dirname, ".."));
  loadEnvLocal();
  // NO LARGE-LANGUAGE-MODEL API SPEND FROM THE BENCH (owner, 18 Nov): the bench thinks on the
  // owner's Claude subscription; Anthropic / OpenAI API credits need his explicit yes first.
  // web/.env.local holds those keys for production, so drop them unless BENCH_ALLOW_LLM_APIS=1.
  // Voyage (embeddings) stays: the owner accepts that cost.
  if (process.env.BENCH_ALLOW_LLM_APIS !== "1") {
    for (const k of ["ANTHROPIC_API_KEY", "OPENAI_API_KEY"]) delete process.env[k];
  }
  const ro = process.env.CAPITAL_RO_DATABASE_URL;
  if (!ro) usage("CAPITAL_RO_DATABASE_URL is not set (repo-root or web/.env.local, or: source mandate/ops/_railway.sh; db_var CAPITAL_RO_DATABASE_PUBLIC_URL)");
  // Read-only, before any corpus module reads the env.
  process.env.DATABASE_URL = ro;

  // --ground: which path stores what the bench reads (see the header). Decided before the
  // bridge starts, because the bridge needs its write URL at spawn.
  const api = flags.ground && process.env.MANDATE_API_URL && process.env.MANDATE_SERVICE_TOKEN
    ? { base: process.env.MANDATE_API_URL.replace(/\/+$/, ""), token: process.env.MANDATE_SERVICE_TOKEN } : null;
  if (flags.ground && !api && !process.env.BENCH_GROUNDING_WRITE_URL) {
    usage("--ground needs MANDATE_API_URL + MANDATE_SERVICE_TOKEN (production's /grounding/fetch) or BENCH_GROUNDING_WRITE_URL");
  }
  if (!flags.ground) delete process.env.BENCH_GROUNDING_WRITE_URL;

  const [{ wincentTools, reginaTools }, { realCapital }, { CitationLedger }, { httpPolicyApi, httpMandateApi, mandateApiFromEnv }, { toolCallRow, logRow }] = await Promise.all([
    import("../lib/mandate/agent/mission"), import("../lib/mandate/agent/capital"),
    import("../lib/mandate/agent/ledger"), import("../lib/mandate/agent/services"),
    import("../lib/mandate/agent/usage"),
  ]);
  type Row = Parameters<typeof logRow>[1];
  // Every bench tool, ground_source included, is logged by the one logRow below.
  const usageApi = mandateApiFromEnv();
  const usageSink = flags.nolog ? undefined : usageApi?.logToolCalls
    ? (rows: Row[]) => usageApi.logToolCalls!(rows)
    : async (rows: Row[]) => {
      const dir = path.resolve(__dirname, "..", ".bench");
      mkdirSync(dir, { recursive: true });
      appendFileSync(path.join(dir, "tool_calls.jsonl"), rows.map((r) => JSON.stringify({ ...r, at: new Date().toISOString() })).join("\n") + "\n");
    };
  type Ctx = Parameters<typeof wincentTools>[0];

  const bridge = groundingBridge(ro);
  const notOnBench = (what: string) => async () => { throw new Error(`${what} is not available on the bench (it writes, or needs the service token)`); };
  const mandate = {
    cite: async (req: Record<string, unknown>) => {
      const r = await bridge.ask({ op: "cite", ...req });
      if (r.error) throw new Error(r.error);
      return r.ok;
    },
    // Production fetches the page into grounding (a write). Without --ground the
    // bench only reports a version grounding already holds; otherwise the row
    // stays a register record, not grounded, which is what the tool then says.
    fetch: async (url: string, opts: { title?: string } = {}) => {
      if (api) return httpMandateApi(api.base, api.token).fetch(url, opts);
      if (flags.ground) {
        const w = await bridge.ask({ op: "fetch", url, title: opts.title });
        if (w.error) throw new Error(w.error);
        return w.ok;
      }
      const r = await bridge.ask({ op: "latest", url });
      if (r.error) throw new Error(r.error);
      if (!r.ok) throw new Error(`${url} is not in grounding (the bench never fetches)`);
      return r.ok;
    },
    verify: notOnBench("verify"), profile: notOnBench("profile"), appendProfile: notOnBench("profile_append"),
    createMission: notOnBench("missions"), getMission: notOnBench("missions"), addMessage: async () => ({}),
    save: notOnBench("workspace saves"), findActors: notOnBench("actors_register_find"),
    addActor: notOnBench("actors_register_add"), applyEmailFormat: notOnBench("suggest_email"),
  };

  // Off-vocabulary values are mapped where unambiguous, otherwise dropped and named in
  // profile_warnings on every result: the screen never silently runs on less.
  const read = flags.profile ? normaliseProfile(readJson(flags.profile)) : { profile: { name: "bench" }, mapped: [], warnings: [] };
  const profile = read.profile;
  const ledger = new CitationLedger();
  type Entry = ReturnType<typeof ledger.all>[number];
  const prior = parsePriorLedger<Entry>(flags.run && existsSync(flags.run) ? readFileSync(flags.run, "utf8") : null);
  for (const e of prior) ledger.add(e.citation, e.specialist, e.via, e.label);
  const before = ledger.all().length;

  const ctx = {
    deps: {
      client: { create: async () => { throw new Error("no model on the bench: Claude Code is the model"); } },
      mandate, policy: httpPolicyApi(), capital: realCapital,
    },
    ledger, missionId: "bench", profileId: "bench", profile: { version: 0, payload: profile },
    emit: () => {}, budget: { wrapUpAt: Infinity, stopAt: Infinity, note: "" },
  } as unknown as Ctx;

  const w = wincentTools(ctx);
  const r = reginaTools(ctx);
  const offered = new Map<string, { tool: unknown; handler: (typeof w.handlers)[string]; who: string }>();
  for (const [set, names, who] of [[w, WINCENT, "wincent"], [r, REGINA, "regina"]] as const) {
    for (const n of names) offered.set(n, { tool: set.tools.find((t) => t.name === n), handler: set.handlers[n], who });
  }
  offered.set("ground_source", {
    who: "wincent",
    tool: { name: "ground_source", description: "Bench only, with --ground: store a web page you read in grounding and cite a verbatim quote on it, so the source compounds for the next founder. Refuses a quote that is not on the page as fetched.",
      input_schema: { type: "object", properties: { url: { type: "string" }, quote: { type: "string" }, label: { type: "string" } }, required: ["url", "quote"] } },
    handler: { required: ["url", "quote"], run: async (i: Record<string, unknown>) => {
      if (!flags.ground) throw new Error("ground_source needs --ground (it writes to grounding)");
      const label = String(i.label ?? i.url);
      const v = (await mandate.fetch(String(i.url), { title: label })) as { citable: boolean; sha256: string };
      if (!v.citable) return { stored: v, citation: null, note: "stored, but no text could be extracted (scanned?): not citable" };
      try {
        const c = await mandate.cite({ sha256: v.sha256, quote: String(i.quote) });
        return { stored: v, citation: ledger.add(c as never, "wincent", "ground_source", label) };
      } catch (e) {
        return { stored: v, citation: null, note: `UNVERIFIED: the quote is not on the page as fetched (${e instanceof Error ? e.message : String(e)})` };
      }
    } } as (typeof w.handlers)[string],
  });

  if (flags.list) {
    console.log(JSON.stringify([...offered.entries()].map(([n, o]) => ({ who: o.who, ...(o.tool as object), name: n })), null, 1));
    bridge.close();
    return;
  }
  const [name, raw] = pos;
  if (!name) usage();
  const o = offered.get(name);
  if (!o) usage(`unknown tool ${name}`);
  const input = raw ? readJson(raw) : {};
  const missing = (o.handler.required ?? []).filter((k) => input[k] === undefined || input[k] === null || input[k] === "");
  if (missing.length) usage(`missing required input: ${missing.join(", ")}`);

  let result: unknown;
  let error: string | undefined;
  const t0 = Date.now();
  try {
    result = await o.handler.run(input);
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }
  await logRow(usageSink, toolCallRow({ brain: o.who as "wincent" | "regina", tool: name, input, result, error,
    ms: Date.now() - t0, missionId: flags.run ? `bench:${path.basename(flags.run)}` : null, caller: "bench" }));
  bridge.close();
  const fresh = ledger.all().slice(before);
  if (flags.run) writeFileSync(flags.run, JSON.stringify(ledger.all(), null, 1));
  console.log(JSON.stringify({
    tool: name, brain: o.who, ...(error ? { error } : { result }),
    ...(read.warnings.length ? { profile_warnings: read.warnings } : {}),
    ...(read.mapped.length ? { profile_mapped: read.mapped } : {}),
    citations: Object.fromEntries(fresh.map((e) => [e.id, {
      quote: e.citation.quote, label: e.label, canonical_url: e.citation.canonical_url,
      sha256: e.citation.sha256, span: e.citation.span, fetched_at: e.citation.fetched_at,
    }])),
  }, null, 1));
  process.exit(error ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });

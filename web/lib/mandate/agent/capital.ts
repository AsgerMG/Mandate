/**
 * Wincent's capital tools over the functions the brief already runs on. Nothing
 * here re-derives eligibility: it wraps computeVerdict (the model-free screen),
 * assessInstrument and evaluateEligibility (the decision boundary),
 * retrieveDemands and resolveRoute, after hydrateDbInstruments.
 *
 * Gate citations. A gate's quote is cited through grounding when capital has
 * linked it there (capital.eligibility_grounding, migration 034): the linked
 * version's sha256 plus the quote go to mandate-api, which locates the words in
 * the stored text. A gate that does not resolve comes back with `cited: null`
 * and the quote as corpus text: the agent may report it, never as cited, and
 * an uncited gate never disqualifies (evidence tiers).
 */
import { openPg } from "@/lib/db";
import { resolveRoute } from "@/lib/intelligence/applicationRoute";
import {
  hydrateDbInstruments, hydrateGatesFor, loadDbInstruments, type DbInstrument,
} from "@/lib/intelligence/corpus";
import { retrieveDemands } from "@/lib/intelligence/demandRetrieval";
import { evaluateEligibility } from "@/lib/intelligence/eligibility";
import { computeVerdict } from "@/lib/intelligence/pipeline";
import { isCited, isFilter } from "@/lib/intelligence/evidenceTier";
import { assessInstrument } from "@/lib/intelligence/verdict";
import { toCapitalRequest, validateProfile, type CompanyProfile } from "../profile";
import { MARKET_TIER, type MarketTier } from "./marketTiers.generated";

/** One award record that is a precedent. */
export interface PrecedentRow {
  company: string; company_country: string | null; subsector: string | null; sector_top: string | null;
  amount_eur: number | null; kind: string; started: string | null; programme: string | null;
  granting_authority: string | null; source: string; raw_source_url: string | null;
  /** award (public_funding_events) or equity_stake (public_equity_stakes). Absent = award. */
  record?: "award" | "equity_stake";
  holder_type?: string | null; stake?: string | null; exited?: boolean;
}

export interface PrecedentQuery {
  /** Scope by instrument: its own sources, and for a scheme child its parent's
   *  sources narrowed to the child's notified scheme and granting body. */
  instrument?: { sources: string[]; schemeCode?: string | null; body?: string | null };
  /** Or by institution + instrument type. */
  institution?: string;
  move?: string;
  country?: string;
  limit: number;
}

export interface GateGrounding { gateKey: string; instrumentId: string; sha256: string }

/** One located quote in a status-layer row (capital migration 039). */
export interface LayerCitation {
  sha256: string; url: string; quote: string; char_start?: number; char_end?: number; located: boolean;
}
export interface StatusKeyRow { key: string; label: string; kind: string; country: string | null; how_obtained: string; citations: LayerCitation[] }
export interface StatusRuleRow {
  rule_key: string; country: string; level: string; nuts: string | null; product_family: string;
  instrument_ids: string[]; role: string; status_key: string; effect: string; any_of: string | null;
  activity_tags: string[]; statement: string; verify_note: string | null; citations: LayerCitation[];
}
export interface RegionPriorityRow {
  nuts: string; country: string; region: string; strategy: string; priority: string;
  activity_tags: string[]; citations: LayerCitation[];
}
/** One intermediary carrying EIF/InvestEU or national fund-of-funds backing (capital migration 041). */
/** The graph core (capital migration 042): one node of the institution tree. */
export interface InstitutionRow {
  key: string; parent_key: string | null; market: string; level: string; region: string | null; kind: string;
  name: string; role: string | null; website: string | null; citations: LayerCitation[];
}
/** The graph core: one role-holder, as printed in the institution's official org chart. */
export interface StakeholderRow {
  key: string; institution_key: string; role: string; holder_name: string | null; last_verified: string;
  citations: (LayerCitation & { association?: string })[];
}

/** The graph core: a process with its steps (each with the gates to pass it), and the product it is for. */
export interface ProcessRow {
  key: string; institution_key: string; title: string; explains: string | null; citations: LayerCitation[];
  product_name: string | null; product_type: string | null; channel_key: string | null; applicant: string | null;
  terms: { items?: { field: string; value: string; citation: LayerCitation }[] } | null;
  steps: { step_no: number; label: string; kind: string; actor: string; timing: string | null;
           gates: { label: string; citations: LayerCitation[] }[]; citations: LayerCitation[] }[];
}

/** The graph core: a stated tie between two institutions (migration 043). */
export interface LinkRow { from_key: string; to_key: string; kind: string; detail: string | null; citations: LayerCitation[]; to_product?: string | null }

export interface IntermediaryRow {
  key: string; market: string; name: string; kind: string; product_types: string[]; backing: string;
  backing_detail: { programme: string; support: string; currency?: string; amount?: number }[];
  as_of: string | null; website: string | null; note: string | null; citations: LayerCitation[];
}
/** An instrument whose own region gate names a NUTS region (eligibility_gates, op region_within). */
export interface RegionGatedRow { instrument_id: string; name: string; capital_type: string | null; allowed: string[] }

/** Everything the capital tools read, behind one seam so tests can fake it. */
export interface CapitalPort {
  hydrate(): Promise<void>;
  instruments(): DbInstrument[];
  hydrateGates(ids: string[]): Promise<void>;
  verdict(profile: CompanyProfile, objective: string, capitalSought: string[]): ReturnType<typeof computeVerdict>;
  demands(id: string, focus: string, k: number): ReturnType<typeof retrieveDemands>;
  gateGrounding(instrumentIds: string[]): Promise<GateGrounding[]>;
  /** The source families an instrument's awards are loaded under. */
  instrumentSources(id: string): Promise<string[]>;
  precedents(q: PrecedentQuery): Promise<PrecedentRow[]>;
  /** The status layer (capital migration 039). Empty when the tables are not there yet. */
  statusLayer(countries: string[]): Promise<{ keys: StatusKeyRow[]; rules: StatusRuleRow[]; regions: RegionPriorityRow[] }>;
  regionGated(nuts: string[]): Promise<RegionGatedRow[]>;
  /** The intermediaries layer (capital migration 041) for these markets. Optional: a port
   *  without it has none, and the tool says the layer is not loaded. */
  intermediaries?(markets: string[]): Promise<IntermediaryRow[]>;
  /** The graph core (migration 042): the institution tree and the role-holders of a market. Optional. */
  institutions?(market: string): Promise<InstitutionRow[]>;
  stakeholders?(institutionKeys: string[]): Promise<StakeholderRow[]>;
  processes?(market: string): Promise<ProcessRow[]>;
  links?(): Promise<LinkRow[]>;
  /** Public equity stakes (capital.public_equity_stakes): who holds whom. Optional: a port without it has none. */
  equityStakes?(q: EquityQuery): Promise<PrecedentRow[]>;
  /** The relevant signals articles (capital.signals_articles, is_relevant = 1). Optional. */
  agenda?(q: AgendaQuery): Promise<AgendaRow[]>;
}

// What each move looks like in the award records. SATR encodes the aid
// instrument (StateAidInstrumentG = guarantee, SL = soft loan, Lradv = loan or
// repayable advance, DG = direct grant, PRVRISKFIN = private risk finance,
// Taote = tax advantage); Norway's register writes Garanti / Lån / Tilskudd.
const MOVE_SQL: Record<string, string> = {
  guarantee: "(e.aid_instrument IN ('StateAidInstrumentG', 'Garanti') OR e.aid_instrument ~* '(guarant|garanz|bürgsch)' OR e.source ~* '(guarant|garanz)')",
  loan: "(e.debt_amount_eur > 0 OR e.aid_instrument IN ('StateAidInstrumentSL', 'StateAidInstrumentLradv', 'Lån', 'StateAidInstrumentG', 'Garanti'))",
  raise: "(e.equity_amount_eur > 0 OR e.instrument_class IN ('equity', 'quasi_equity', 'risk_finance') OR e.aid_instrument = 'StateAidInstrumentPRVRISKFIN')",
  equity: "(e.equity_amount_eur > 0 OR e.instrument_class IN ('equity', 'quasi_equity', 'risk_finance'))",
  grant: "(e.grant_amount_eur > 0 OR e.aid_instrument IN ('StateAidInstrumentDG', 'Tilskudd'))",
  export: "(e.aid_objective ~* '(export|internationali)' OR e.programme_name ~* '(export|internationali)' OR e.source ~* 'export')",
  rnd: "(e.aid_objective ~* '(research|innovation|R&D)' OR e.source ~* '(horizon|eic|cdti|innovate|_rnd)')",
};

async function pgQuery<T>(sql: string, params: unknown[]): Promise<T[]> {
  const url = process.env.DATABASE_URL;
  if (!url) return [];
  const client = await openPg(url, { connectMs: 3000, statementMs: 15000 });
  try {
    return (await client.query(sql, params)).rows as T[];
  } finally {
    await client.end().catch(() => {});
  }
}

/** Live counts for the bench's opening screen (owner 6 Dec: "an opening screen with the figures"): per focus
 *  market, the bodies, the units, the named people in post and the units that say what they handle. Read-only. */
export async function graphFigures(): Promise<{ market: string; bodies: number; units: number; people: number; remits: number }[]> {
  return pgQuery(`
    with latest as (select distinct on (key) key, institution_key, holder_name from capital.stakeholders
                     order by key, last_verified desc, recorded_at desc),
         rc as (select distinct on (row_key) row_key, value from capital.graph_corrections
                 where table_name = 'institutions' and column_name = 'role' order by row_key, recorded_at desc),
         ppl as (select j.market, count(*)::int n from latest l join capital.institutions j on j.key = l.institution_key
                  where l.holder_name is not null group by j.market)
    select i.market,
           count(*) filter (where i.kind <> 'unit')::int as bodies,
           count(*) filter (where i.kind = 'unit')::int as units,
           coalesce(max(ppl.n), 0)::int as people,
           count(*) filter (where i.kind = 'unit' and coalesce(rc.value, i.role, '') <> '')::int as remits
      from capital.institutions i left join rc on rc.row_key = i.key left join ppl on ppl.market = i.market
     where i.market in ('DE', 'FR', 'IT', 'UK', 'EU') group by i.market order by i.market`, []);
}

export const realCapital: CapitalPort = {
  equityStakes: (q) => equityStakesSql(q),
  agenda: (q) => agendaSql(q),
  hydrate: () => hydrateDbInstruments(),
  instruments: () => loadDbInstruments(),
  hydrateGates: (ids) => hydrateGatesFor(ids),
  verdict: (profile, objective, capitalSought) => {
    const req = toCapitalRequest(validateProfile(profile));
    return computeVerdict(req.company, req.country, req.eligibility, {
      capitalSought: capitalSought.length ? capitalSought : req.capitalSought,
      description: [objective, req.description].filter(Boolean).join("\n\n"),
    });
  },
  demands: (id, focus, k) => retrieveDemands([id], focus, k),
  instrumentSources: async (id) => (await pgQuery<{ source: string }>(
    `SELECT source FROM funding_instrument_sources WHERE instrument_id = $1 ORDER BY 1`, [id])).map((r) => r.source),
  precedents: async (q) => {
    const where = ["e.is_duplicate = 0", "c.canonical_name IS NOT NULL"];
    const params: unknown[] = [];
    const p = (v: unknown) => { params.push(v); return `$${params.length}`; };
    if (q.instrument) {
      if (!q.instrument.sources.length) return [];
      where.push(`e.source = ANY(${p(q.instrument.sources)})`);
      if (q.instrument.schemeCode) where.push(`(e.call_id = ${p(q.instrument.schemeCode)} OR e.satr_tm_id = $${params.length})`);
      if (q.instrument.body) where.push(`e.granting_authority = ${p(q.instrument.body)}`);
    } else if (q.institution) {
      const pat = p(`%${q.institution}%`);
      where.push(`(e.granting_authority ILIKE ${pat} OR e.entrusted_entity ILIKE ${pat} OR e.financial_intermediaries ILIKE ${pat} OR e.programme_name ILIKE ${pat})`);
    } else return [];
    if (q.move && MOVE_SQL[q.move]) where.push(MOVE_SQL[q.move]);
    if (q.country) where.push(`(c.country = ${p(q.country)} OR e.deployment_country = $${params.length} OR e.granting_authority_country = $${params.length})`);
    return pgQuery<PrecedentRow>(
      `SELECT c.canonical_name AS company, c.country AS company_country, c.subsector, c.sector_top,
              COALESCE(e.debt_amount_eur, e.equity_amount_eur, e.grant_amount_eur) AS amount_eur,
              CASE WHEN e.debt_amount_eur > 0 THEN 'debt/guarantee' WHEN e.equity_amount_eur > 0 THEN 'equity'
                   WHEN e.grant_amount_eur > 0 THEN 'grant' ELSE coalesce(e.instrument_class, e.aid_instrument, 'unknown') END AS kind,
              e.project_started AS started, coalesce(e.programme_name, e.aid_instrument, e.project_title) AS programme,
              e.granting_authority, e.source, e.raw_source_url
         FROM public_funding_events e JOIN companies c ON c.id = e.company_id
        WHERE ${where.join(" AND ")}
        ORDER BY e.project_started DESC NULLS LAST
        LIMIT ${Math.min(Math.max(q.limit, 1), 400)}`, params);
  },
  statusLayer: async (countries) => {
    const cc = countries.map((c) => c.toUpperCase());
    try {
      const [keys, rules, regions] = await Promise.all([
        pgQuery<StatusKeyRow>(`SELECT key, label, kind, country, how_obtained, citations FROM status_keys ORDER BY key`, []),
        pgQuery<StatusRuleRow>(
          `SELECT rule_key, country, level, nuts, product_family, instrument_ids, role, status_key, effect,
                  any_of, activity_tags, statement, verify_note, citations
             FROM status_rules r
            WHERE (cardinality($1::text[]) = 0 OR country = ANY($1))
              AND NOT EXISTS (SELECT 1 FROM status_rules s WHERE s.supersedes = r.rule_key)
            ORDER BY product_family, role, rule_key`, [cc]),
        pgQuery<RegionPriorityRow>(
          `SELECT nuts, country, region, strategy, priority, activity_tags, citations FROM region_priorities
            WHERE cardinality($1::text[]) = 0 OR country = ANY($1) ORDER BY nuts, id`, [cc]),
      ]);
      return { keys, rules, regions };
    } catch (e) {
      // migration 039 not applied here yet: say so through empty results, never crash the tool
      console.error("[mandate/capital] status layer unavailable:", String(e));
      return { keys: [], rules: [], regions: [] };
    }
  },
  institutions: async (market) => {
    try {
      try {
        // the newest name / parent / role (= the unit's REMIT) correction (migrations 044, 045, 047) wins over the value as first loaded;
        // a same_as correction (047) merges an alias into its canonical body (see mergeAliases)
        return mergeAliases(await pgQuery<InstitutionRow & { same_as: string | null }>(
          `SELECT key,
                  COALESCE((SELECT c.value FROM graph_corrections c WHERE c.table_name = 'institutions'
                              AND c.row_key = i.key AND c.column_name = 'parent_key'
                            ORDER BY c.recorded_at DESC, c.id DESC LIMIT 1), parent_key) AS parent_key,
                  market, level, region, kind,
                  COALESCE((SELECT c.value FROM graph_corrections c WHERE c.table_name = 'institutions'
                              AND c.row_key = i.key AND c.column_name = 'name'
                            ORDER BY c.recorded_at DESC, c.id DESC LIMIT 1), name) AS name,
                  COALESCE((SELECT c.value FROM graph_corrections c WHERE c.table_name = 'institutions'
                              AND c.row_key = i.key AND c.column_name = 'role'
                            ORDER BY c.recorded_at DESC, c.id DESC LIMIT 1), role) AS role,
                  website, citations,
                  (SELECT c.value FROM graph_corrections c WHERE c.table_name = 'institutions'
                     AND c.row_key = i.key AND c.column_name = 'same_as'
                   ORDER BY c.recorded_at DESC, c.id DESC LIMIT 1) AS same_as
             FROM institutions i WHERE market = $1 ORDER BY key`, [market]));
      } catch {
        // 044 not applied here yet: the names as first loaded
        return await pgQuery<InstitutionRow>(
          `SELECT key, parent_key, market, level, region, kind, name, role, website, citations
             FROM institutions WHERE market = $1 ORDER BY key`, [market]);
      }
    } catch (e) {
      console.error("[mandate/capital] graph core unavailable:", String(e));
      return [];
    }
  },
  stakeholders: async (keys) => {
    try {
      // the newest row per role: a re-verification or a new holder is a new row. A canonical body's
      // aliases (same_as, 047) bring their people too, shown under the canonical key; a person held
      // under both is shown once (the newest).
      const aliases = await pgQuery<{ alias: string; canonical: string }>(
        `SELECT DISTINCT ON (row_key) row_key AS alias, value AS canonical FROM graph_corrections
          WHERE table_name = 'institutions' AND column_name = 'same_as' AND value = ANY($1)
          ORDER BY row_key, recorded_at DESC, id DESC`, [keys]).catch(() => []);
      const toCanon = new Map(aliases.map((a) => [a.alias, a.canonical]));
      const rows = await pgQuery<StakeholderRow>(
        `SELECT DISTINCT ON (key) key, institution_key, role, holder_name, last_verified::text AS last_verified, citations
           FROM stakeholders WHERE institution_key = ANY($1) ORDER BY key, last_verified DESC, recorded_at DESC`,
        [[...keys, ...toCanon.keys()]]);
      const seen = new Map<string, StakeholderRow>();
      for (const r of rows) {
        const inst = toCanon.get(r.institution_key) ?? r.institution_key;
        // one person once per unit, whatever language the two sources wrote the role in
        const holder = (r.holder_name ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
        const id = holder ? `${inst}|${holder}` : `${inst}|${r.key}`;
        const prev = seen.get(id);
        if (!prev || (r.last_verified ?? "") > (prev.last_verified ?? "")) seen.set(id, { ...r, institution_key: inst });
      }
      return [...seen.values()];
    } catch (e) {
      console.error("[mandate/capital] stakeholders unavailable:", String(e));
      return [];
    }
  },
  links: async () => {
    try {
      return await pgQuery<LinkRow>(`SELECT DISTINCT ON (from_key, to_key, kind) from_key, to_key, kind, detail, citations
                                       FROM institution_links ORDER BY from_key, to_key, kind, recorded_at DESC`, []);
    } catch (e) {
      console.error("[mandate/capital] network unavailable:", String(e));
      return [];
    }
  },
  processes: async (market) => {
    try {
      return await pgQuery<ProcessRow>(
        `SELECT p.key, p.institution_key, p.title, p.explains, p.citations,
                o.product_name, o.product_type, o.channel_key, o.applicant, o.terms,
                COALESCE((SELECT json_agg(json_build_object('step_no', s.step_no, 'label', s.label, 'kind', s.kind,
                   'actor', s.actor, 'timing', s.timing, 'gates', s.gates, 'citations', s.citations) ORDER BY s.step_no)
                   FROM process_steps s WHERE s.process_key = p.key), '[]'::json) AS steps
           FROM processes p
           JOIN institutions i ON i.key = p.institution_key AND i.market = $1
           LEFT JOIN institution_offers o ON o.id = p.offer_id
          ORDER BY p.key`, [market]);
    } catch (e) {
      console.error("[mandate/capital] processes unavailable:", String(e));
      return [];
    }
  },
  intermediaries: async (markets) => {
    try {
      return await pgQuery<IntermediaryRow>(
        `SELECT key, market, name, kind, product_types, backing, backing_detail, as_of::text AS as_of,
                website, note, citations
           FROM intermediaries WHERE market = ANY($1) ORDER BY market, key`, [markets]);
    } catch (e) {
      // migration 041 not applied here yet: empty, and the tool says so
      console.error("[mandate/capital] intermediaries layer unavailable:", String(e));
      return [];
    }
  },
  regionGated: async (nuts) => {
    if (!nuts.length) return [];
    try {
      const rows = await pgQuery<{ instrument_id: string; name: string; capital_type: string | null; value_spec: string }>(
        `SELECT g.instrument_id, i.name, i.capital_type, g.value_spec
           FROM eligibility_gates g JOIN funding_instruments i ON i.id = g.instrument_id
          WHERE g.value_spec LIKE '%region_within%' AND g.gate_role = 'filter'
            AND EXISTS (SELECT 1 FROM unnest($1::text[]) n WHERE g.value_spec LIKE '%"' || n || '%')
          ORDER BY i.event_count DESC NULLS LAST LIMIT 60`, [nuts]);
      return rows.map((r) => {
        let allowed: string[] = [];
        try { allowed = (JSON.parse(r.value_spec).allowed ?? []).map(String); } catch { /* keep empty */ }
        return { instrument_id: r.instrument_id, name: r.name, capital_type: r.capital_type, allowed };
      });
    } catch (e) {
      console.error("[mandate/capital] region-gated lookup failed:", String(e));
      return [];
    }
  },
  gateGrounding: async (ids) => {
    const url = process.env.DATABASE_URL;
    if (!url || !ids.length) return [];
    const client = await openPg(url, { connectMs: 3000, statementMs: 5000 });
    try {
      const r = await client.query(
        `SELECT eg.instrument_id, eg.source_key, v.sha256
           FROM eligibility_grounding eg
           JOIN grounding.document_versions v ON v.id = eg.grounding_version_id
          WHERE eg.source_type = 'gate' AND eg.instrument_id = ANY($1)`, [ids]);
      return r.rows.map((x: { instrument_id: string; source_key: string; sha256: string }) =>
        ({ instrumentId: x.instrument_id, gateKey: x.source_key, sha256: x.sha256 }));
    } catch (e) {
      console.error("[mandate/capital] eligibility_grounding lookup failed:", String(e));
      return [];
    } finally {
      await client.end().catch(() => {});
    }
  },
};

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function summarise(i: DbInstrument) {
  return {
    instrument_id: i.id, name: i.name, country: i.country, capital_type: i.capitalType,
    administering_body: i.administeringBody, parent_id: i.parentId,
    last_award_year: i.lastYear, awards_recorded: i.eventCount,
    description: i.description ? i.description.slice(0, 400) : undefined,
    who_may_apply: i.eligibilityText ? i.eligibilityText.slice(0, 400) : undefined,
  };
}

/** The corpus's guarantee capital types. The screen's vocabulary folds them
 *  into "loan" (CAPITAL_SOUGHT_TO_DB), where the far more numerous loans crowd
 *  them out of its pool: asked as "loan", a guarantee question saw none of the
 *  corpus's guarantee instruments (alignment run, 2026-11-10). */
const GUARANTEE_TYPES = new Set(["guarantee", "counter_guarantee"]);
const GUARANTEE_ASK = /(guarant|b(ü|ue|u)rgsch|garanz|garanti)/i;

/** What the question asks for. A guarantee question is a guarantee question
 *  whether the caller typed "guarantee" or, as the screen's vocabulary taught
 *  it, "loan": "loan" alone with a guarantee objective reads as guarantee. */
export function interpretTypes(objective: string, types: string[]): { types: string[]; guarantee: boolean; inferred: boolean } {
  const t = types.map((x) => x.toLowerCase());
  if (t.some((x) => GUARANTEE_TYPES.has(x))) return { types: t, guarantee: true, inferred: false };
  if (GUARANTEE_ASK.test(objective) && (!t.length || t.every((x) => x === "loan"))) {
    return { types: ["guarantee"], guarantee: true, inferred: true };
  }
  return { types: t, guarantee: false, inferred: false };
}

export async function findInstruments(port: CapitalPort, profile: CompanyProfile, input: {
  objective: string; instrument_types?: string[]; jurisdictions?: string[]; name_query?: string; limit?: number;
  /** "national" keeps instruments with no delivery region; "regional" keeps those with one. */
  level?: string;
  /** A NUTS code or an Italian region name: keeps that region's instruments (and, unless
   *  level is "regional", the national ones a company there can also use). */
  region?: string;
}) {
  await port.hydrate();
  const limit = Math.min(Math.max(input.limit ?? 8, 1), 15);
  const juris = (input.jurisdictions ?? []).map((j) => j.toUpperCase());
  const market = offeredMarkets(profile, juris);
  const level = input.level?.toLowerCase();
  const nuts = input.region ? toNuts(input.region) : undefined;
  const byId = new Map(port.instruments().map((i) => [i.id, i]));
  // Where the money is delivered: national (no delivery region) or a region's own.
  const placeOk = (id?: string | null) => {
    if (!level && !input.region) return true;
    const r = (id ? byId.get(id)?.deliveryRegion : null) ?? null;
    if (level === "national" && r) return false;
    if (level === "regional" && !r) return false;
    if (input.region && r && !(nuts && (r.startsWith(nuts) || nuts.startsWith(r)))) return false;
    return true;
  };
  const namedJuris = (c?: string, id?: string | null) =>
    (!juris.length || (c ? juris.includes(c.toUpperCase()) : false)) && placeOk(id);
  // a lookup by name is explicit, so it is not held to the market default
  const inJuris = (c?: string, id?: string | null) => namedJuris(c, id) && market.offered(c);
  const out: Record<string, unknown>[] = [];
  const seen = new Set<string>();
  const asked = interpretTypes(input.objective, input.instrument_types ?? []);
  // The screen knows no guarantee type: it is asked for "loan" and its rows are
  // then kept to guarantees unless loans were asked for too.
  const screenTypes = [...new Set(asked.types.map((t) => (GUARANTEE_TYPES.has(t) ? "loan" : t)))];
  const loansToo = asked.types.includes("loan");
  if (asked.guarantee) {
    const g = port.instruments()
      .filter((i) => GUARANTEE_TYPES.has(String(i.capitalType)) && inJuris(i.country, i.id))
      .sort((a, b) => (b.eventCount ?? 0) - (a.eventCount ?? 0));
    for (const i of g) {
      if (out.length >= limit) break;
      seen.add(i.id);
      out.push({ ...summarise(i), matched: "guarantee" });
    }
  }
  if (input.name_query?.trim()) {
    const terms = norm(input.name_query).split(/\s+/).filter((t) => t.length > 2);
    for (const i of port.instruments()) {
      const hay = norm(`${i.name} ${i.administeringBody ?? ""} ${i.description ?? ""}`);
      if (terms.every((t) => hay.includes(t)) && namedJuris(i.country, i.id) && !seen.has(i.id)) {
        seen.add(i.id);
        out.push({ ...summarise(i), matched: "name" });
        if (out.length >= limit) break;
      }
    }
  }
  // The screen is the richer half, but name matches already found must not be
  // lost if it fails (a missing generated index, a database timeout).
  let verdict: Awaited<ReturnType<CapitalPort["verdict"]>> | undefined;
  let screenError: string | undefined;
  try {
    verdict = await port.verdict(profile, input.objective, screenTypes);
  } catch (e) {
    screenError = e instanceof Error ? e.message.slice(0, 160) : String(e);
    console.error("[mandate/capital] the screen failed; returning name matches only:", screenError);
  }
  for (const row of verdict?.instrumentTable ?? []) {
    if (out.length >= limit * 2) break;
    if (!row.instrumentId || seen.has(row.instrumentId) || !inJuris(row.country, row.instrumentId)) continue;
    if (asked.guarantee && !loansToo && !GUARANTEE_TYPES.has(String(row.capitalType))) continue;
    seen.add(row.instrumentId);
    out.push({
      instrument_id: row.instrumentId, name: row.instrument, country: row.country,
      capital_type: row.capitalType, administering_body: row.administeringBody,
      ticket: row.ticket, fit: row.fit || undefined, application_url: row.applicationUrl,
      matched: "screen",
    });
  }
  return {
    instruments: out.map((o): Record<string, unknown> => {
      const r = byId.get(String(o.instrument_id))?.deliveryRegion;
      return { ...o, level: r ? "regional" : "national", ...(r ? { region: r } : {}) };
    }),
    ...(input.region && !nuts ? { region_unrecognised: `${input.region}: give a NUTS code (e.g. ITC4) or an Italian region name` } : {}),
    ...(asked.guarantee ? { interpreted_as: asked.inferred
      ? "guarantee (the objective asks for a guarantee; 'loan' alone was read as guarantee)" : "guarantee" } : {}),
    note: "Corpus rows, uncited. Use assess_instrument for cited gates before relying on any.",
    withheld: verdict?.withheld?.note,
    ...market.note(),
    ...(screenError ? { screen_unavailable: `The eligibility screen did not run (${screenError}); only name and guarantee matches are listed, so this is NOT the full candidate list. Fix the cause (a profile value off the vocabulary is the usual one) or use name_query to look up instruments by name.` } : {}),
  };
}

/** The one intake field that would settle this instrument for the founder. */
function decidingQuestion(inst: DbInstrument, answers: Record<string, unknown>): string | undefined {
  for (const g of inst.gates) {
    if (!isFilter(g)) continue;
    const field = (g.valueSpec as { field?: string } | null)?.field;
    if (field && answers[field] === undefined) return `${field}: ${g.requirement}`;
  }
  return undefined;
}

export async function assess(port: CapitalPort, profile: CompanyProfile, id: string,
  cite: (sha256: string | null, url: string | null, quote: string, label: string) => Promise<string | null>) {
  await port.hydrate();
  const inst = port.instruments().find((i) => i.id === id);
  if (!inst) return { error: `no instrument ${id} in the corpus` };
  await port.hydrateGates([id]);
  const fresh = port.instruments().find((i) => i.id === id) ?? inst;
  const answers = toCapitalRequest(validateProfile(profile)).eligibility ?? {};
  const a = assessInstrument(fresh, answers);
  const screen = evaluateEligibility(answers, [id]);
  const grounding = await port.gateGrounding([id, ...(fresh.parentId ? [fresh.parentId] : [])]);
  const sha = new Map(grounding.map((g) => [`${g.instrumentId}:${g.gateKey}`, g.sha256]));
  const gates = [];
  for (const g of fresh.gates.slice(0, 12)) {
    let citation: string | null = null;
    if (g.quote?.trim()) {
      const s = sha.get(`${id}:${g.id}`) ?? (fresh.parentId ? sha.get(`${fresh.parentId}:${g.id}`) : undefined);
      const url = /^https?:\/\//.test(g.source.file) ? g.source.file : null;
      if (s || url) citation = await cite(s ?? null, s ? null : url, g.quote, `${fresh.name}: ${g.requirement}`.slice(0, 160));
    }
    gates.push({
      requirement: g.requirement, role: g.gateRole, filter: isFilter(g),
      evidence_tier: isCited(g) ? "cited in the corpus" : "uncited (never disqualifies)",
      quote: g.quote ? g.quote.slice(0, 500) : undefined, citation,
      source: g.source.file ? `${g.source.file}${g.source.locator ? ` ${g.source.locator}` : ""}` : undefined,
    });
  }
  return {
    instrument: summarise(fresh),
    status: a.status, checked: a.checked, passed: a.passed,
    blockers: a.blockers.map((b) => ({ requirement: b.requirement, field: b.field, cited: b.cited, borrowed: b.borrowed })),
    deciding_question: decidingQuestion(fresh, answers as Record<string, unknown>),
    framework_checks: screen.map((c) => ({ check: c.check, status: c.status, finding: c.finding, cure: c.cure })),
    gates,
  };
}

export async function requirements(port: CapitalPort, id: string, focus: string) {
  const chunks = await port.demands(id, focus, 5);
  return {
    instrument_id: id, focus,
    requirements: chunks.map((c) => c.text),
    note: chunks.length ? "Corpus requirement text, uncited: assess_instrument cites the gates."
      : "No indexed requirement text for this instrument (or retrieval unavailable).",
  };
}

export async function route(port: CapitalPort, id: string) {
  await port.hydrate();
  const all = port.instruments();
  const leaf = all.find((i) => i.id === id);
  if (!leaf) return { error: `no instrument ${id} in the corpus` };
  const parent = leaf.parentId ? all.find((i) => i.id === leaf.parentId) : undefined;
  const r = resolveRoute({
    application: leaf.application, applicationOwn: leaf.applicationOwn,
    ownApplicationUrl: leaf.applicationUrl, administeringBody: leaf.administeringBody,
    schemeOperators: leaf.schemeOperators, parentName: parent?.name,
  });
  return {
    instrument_id: id, name: leaf.name, administering_body: leaf.administeringBody,
    scheme_operators: leaf.schemeOperators ?? [], channel: r.channel, timeline: r.timeline,
    url: r.url, provenance: r.provenance, recorded_for: r.recordedFor, withheld_because: r.withheldBecause,
    note: "Curated route, uncited. Research the url to cite the current process.",
  };
}


/** Precedents (owner's playbook 1c): companies the same instrument, or the
 *  same kind of instrument at the same institution, backed in a similar
 *  situation. Ranked by how close the situation is, never by name. Each row's
 *  register link is its source; the top few are cited through grounding when
 *  the register page names the company. */
export async function precedents(port: CapitalPort, input0: {
  instrument_id?: string; institution?: string; move?: string;
  situation?: { stage?: string; sector?: string; subsector?: string; country?: string; raise_size_eur?: number };
  k?: number;
}, cite: (url: string, quote: string, label: string) => Promise<string | null>) {
  let input = { ...input0 };
  const k = Math.min(Math.max(input.k ?? 5, 1), 10);
  const sit = input.situation ?? {};
  let scope: PrecedentQuery["instrument"];
  let scopeLabel = "";
  if (input.instrument_id) {
    await port.hydrate();
    const all = port.instruments();
    const inst = all.find((i) => i.id === input.instrument_id);
    if (!inst) return { error: `no instrument ${input.instrument_id} in the corpus` };
    const own = await port.instrumentSources(inst.id);
    const sources = own.length ? own : inst.parentId ? await port.instrumentSources(inst.parentId) : [];
    if (sources.length) {
      scope = { sources, schemeCode: own.length ? null : inst.schemeCode, body: own.length ? null : inst.administeringBody };
      scopeLabel = `awards under ${inst.name}${own.length ? "" : " (the parent programme's records, narrowed to this scheme and body)"}`;
    } else if (inst.administeringBody) {
      // No award source is loaded for this instrument itself: fall back to its
      // administering body, said so, so the agent does not read it as this fund's own record.
      input = { ...input, institution: inst.administeringBody.split("/")[0].trim() };
      scopeLabel = `no award records are loaded for ${inst.name} itself; showing awards by its administering body, ${input.institution}${input.move ? ` (${input.move})` : ""}`;
    } else {
      return { scope: `awards under ${inst.name}`, precedents: [], none_found: true,
        note: "NO award records are loaded for this instrument. Research the institution's own published transaction lists." };
    }
  } else if (input.institution) {
    scopeLabel = `awards by ${input.institution}${input.move ? ` (${input.move})` : ""}`;
  } else {
    throw new Error("give instrument_id, or institution (with a move)");
  }
  // Pull widely within scope, then rank by situation: a precedent need not be
  // a competitor, only the same situation (playbook 1c).
  const rows = [
    ...await port.precedents({ instrument: scope, institution: scope ? undefined : input.institution,
      move: input.move, limit: 300 }),
    ...await equityPrecedentRows(port, { scope, institution: scope ? undefined : input.institution, move: input.move }),
  ];
  const score = (r: PrecedentRow) => {
    let s = 0;
    if (sit.subsector && r.subsector === sit.subsector) s += 3;
    if (sit.sector && r.sector_top === sit.sector) s += 2;
    if (sit.country && r.company_country === sit.country.toUpperCase()) s += 2;
    if (sit.raise_size_eur && r.amount_eur) {
      const ratio = r.amount_eur / sit.raise_size_eur;
      if (ratio >= 0.25 && ratio <= 4) s += 1.5;
    }
    const year = Number(String(r.started ?? "").slice(0, 4));
    if (year >= 2021) s += 0.5;
    return s;
  };
  const ranked = rows.map((r) => ({ r, s: score(r) })).sort((a, b) => b.s - a.s).slice(0, k);
  if (!ranked.length) {
    return { scope: scopeLabel, precedents: [], none_found: true,
      note: "NO PRECEDENT in Wincent's award records for this scope. That is itself information: a first-of-a-kind ask needs a stronger case. Research the institution's own published transaction lists before concluding there is none." };
  }
  const out = [];
  for (const [i, { r, s }] of ranked.entries()) {
    const citation = i < 3 && r.raw_source_url ? await cite(r.raw_source_url, r.company, `${r.company}: ${r.programme ?? r.source}`) : null;
    out.push({ ...r, similarity: Number(s.toFixed(1)), citation,
      evidence: citation ? "cited (register page names the company)"
        : r.record === "equity_stake" ? "equity-stake register record (raw_source_url), not grounded"
          : "register record (raw_source_url), not grounded" });
  }
  return { scope: scopeLabel, precedents: out, none_found: false,
    note: "Award records, and equity stakes (record: equity_stake: who invested in whom), from Wincent's corpus. Cite [cN] where given; otherwise say 'register record' with the source URL, and do not present it as cited." };
}


// ── Data wiring (data_audit.md, 10 Nov): market tiers, equity stakes, the agenda ──

/** core | hub | out for an instrument's country (EU is core). Unknown is out. */
export function marketTier(code?: string | null): MarketTier {
  if (!code) return "out";
  const c = code.trim().toUpperCase();
  return MARKET_TIER[c === "UK" ? "GB" : c === "EL" ? "GR" : c] ?? "out";
}

/** OUT-market instruments are frozen context: not offered unless the company is
 *  established there (incorporation or an entity country) or the caller named
 *  the country. Counts what it held back, so the agent can say so. */
export function offeredMarkets(profile: CompanyProfile, jurisdictions: string[]) {
  const here = new Set([profile.incorporationCountry, ...(profile.entityCountries ?? []), ...jurisdictions]
    .filter((c): c is string => !!c).map((c) => c.toUpperCase()));
  const held = new Map<string, number>();
  return {
    offered(c?: string | null): boolean {
      if (marketTier(c) !== "out" || (c && here.has(c.toUpperCase()))) return true;
      const k = (c ?? "unknown").toUpperCase();
      held.set(k, (held.get(k) ?? 0) + 1);
      return false;
    },
    note(): { not_offered?: string } {
      if (!held.size) return {};
      const list = [...held.entries()].sort((a, b) => b[1] - a[1]).map(([c, n]) => `${c} ${n}`).join(", ");
      return { not_offered: `Instruments in markets outside Mandate's core and hubs were held back (${list}): frozen context, not refreshed. Name the country in jurisdictions to see them.` };
    },
  };
}

export interface EquityQuery { sources?: string[]; holder?: string; limit: number }

const EQUITY_MOVES = new Set(["equity", "raise"]);

/** Equity stakes as precedents: for an equity or raise move (or no move), the
 *  companies the same holder (by its register source, or by name) holds. */
export async function equityPrecedentRows(port: CapitalPort, q: {
  scope?: PrecedentQuery["instrument"]; institution?: string; move?: string;
}): Promise<PrecedentRow[]> {
  if (!port.equityStakes || (q.move && !EQUITY_MOVES.has(q.move))) return [];
  if (q.scope?.sources.length) return port.equityStakes({ sources: q.scope.sources, limit: 200 });
  if (q.institution?.trim()) return port.equityStakes({ holder: q.institution.trim(), limit: 200 });
  return [];
}

async function equityStakesSql(q: EquityQuery): Promise<PrecedentRow[]> {
  const where = ["c.canonical_name IS NOT NULL"];
  const params: unknown[] = [];
  if (q.sources?.length) { params.push(q.sources); where.push(`s.source = ANY($${params.length})`); }
  else if (q.holder) { params.push(`%${q.holder}%`); where.push(`(s.holder ILIKE $${params.length} OR s.via_fund ILIKE $${params.length})`); }
  else return [];
  return pgQuery<PrecedentRow>(
    `SELECT c.canonical_name AS company, c.country AS company_country, c.subsector, c.sector_top,
            s.ticket_eur AS amount_eur, 'equity stake' AS kind, coalesce(s.as_of, s.first_seen) AS started,
            coalesce(s.via_fund, s.holder) AS programme, s.holder AS granting_authority, s.source, s.raw_source_url,
            'equity_stake' AS record, s.holder_type,
            CASE WHEN s.stake_pct_min IS NULL THEN NULL
                 WHEN s.stake_pct_max IS NULL OR s.stake_pct_max = s.stake_pct_min THEN s.stake_pct_min || '%'
                 ELSE s.stake_pct_min || '-' || s.stake_pct_max || '%' END AS stake,
            s.exited = 1 AS exited
       FROM public_equity_stakes s JOIN companies c ON c.id = s.company_id
      WHERE ${where.join(" AND ")}
      ORDER BY coalesce(s.as_of, s.first_seen) DESC NULLS LAST
      LIMIT ${Math.min(Math.max(q.limit, 1), 400)}`, params);
}

export interface AgendaQuery {
  institution?: string; region?: string; topic?: string; since?: string; limit: number;
}

export interface AgendaRow {
  article_id: number; title: string; url: string; published_at: string | null;
  source: string; source_tier: string; country: string | null; language: string | null;
  signals: { type: string; summary: string }[] | null; excerpt: string | null;
}

async function agendaSql(q: AgendaQuery): Promise<AgendaRow[]> {
  const where = ["a.is_relevant = 1"];
  const params: unknown[] = [];
  const p = (v: unknown) => { params.push(v); return `$${params.length}`; };
  if (q.institution?.trim()) {
    const pat = p(`%${q.institution.trim()}%`);
    where.push(`(a.title ILIKE ${pat} OR a.raw_text ILIKE ${pat} OR EXISTS (SELECT 1 FROM signals_article_entities e
      WHERE e.article_id = a.id AND e.entity_type IN ('investor', 'program') AND e.mention_text ILIKE ${pat}))`);
  }
  if (q.topic?.trim()) {
    const pat = p(`%${q.topic.trim()}%`);
    where.push(`(a.title ILIKE ${pat} OR a.raw_text ILIKE ${pat} OR EXISTS (SELECT 1 FROM signals_article_signals g
      WHERE g.article_id = a.id AND g.summary ILIKE ${pat}))`);
  }
  if (q.region?.trim()) {
    const r = q.region.trim().toUpperCase();
    where.push(`(src.country = ${p(r === "UK" ? "GB" : r)} OR src.country IS NULL AND $${params.length} = 'EU')`);
  }
  if (q.since?.trim()) where.push(`coalesce(a.published_at, a.fetched_at) COLLATE "C" >= ${p(q.since.trim())}`);
  return pgQuery<AgendaRow>(
    `SELECT a.id AS article_id, a.title, coalesce(a.resolved_url, a.url) AS url, a.published_at,
            src.name AS source, src.tier AS source_tier, src.country, a.language,
            (SELECT json_agg(json_build_object('type', g.signal_type, 'summary', g.summary) ORDER BY g.confidence DESC)
               FROM signals_article_signals g WHERE g.article_id = a.id) AS signals,
            left(a.raw_text, 400) AS excerpt
       FROM signals_articles a JOIN signals_sources src ON src.id = a.source_id
      WHERE ${where.join(" AND ")}
      ORDER BY coalesce(a.published_at, a.fetched_at) COLLATE "C" DESC NULLS LAST, a.id DESC
      LIMIT ${Math.min(Math.max(q.limit, 1), 50)}`, params);
}

/** The agenda: what the press Wincent's corpus follows (the 3,984 articles its
 *  classifier marked relevant) says about an institution, a region or a topic
 *  since a date. The first few are cited through grounding when the article's
 *  page is already stored (by URL); otherwise the article URL is the source. */
export async function agenda(port: CapitalPort, input: {
  institution?: string; region?: string; topic?: string; since?: string; k?: number;
}, cite: (url: string, quote: string, label: string) => Promise<string | null>) {
  if (!input.institution && !input.region && !input.topic) throw new Error("give institution, region or topic");
  if (input.since && !/^\d{4}-\d{2}(-\d{2})?$/.test(input.since)) throw new Error("since is an ISO date, e.g. 2026-06-01");
  if (!port.agenda) return { articles: [], note: "The agenda store is not available here." };
  const k = Math.min(Math.max(input.k ?? 8, 1), 20);
  const rows = await port.agenda({ ...input, limit: k });
  const articles = [];
  for (const [i, r] of rows.entries()) {
    const citation = i < 3 ? await cite(r.url, r.title, `${r.source}: ${r.title}`.slice(0, 160)) : null;
    articles.push({ ...r, excerpt: r.excerpt ? r.excerpt.slice(0, 400) : null, citation,
      evidence: citation ? "cited (stored article page)" : "news article (url), not grounded" });
  }
  return {
    articles, none_found: !articles.length,
    note: articles.length
      ? "News the corpus marked relevant, newest first. It says what was reported, not what the rules are: cite [cN] where given, otherwise name the outlet and URL as unverified."
      : "Nothing in the relevant news matches. Use research for current coverage.",
  };
}

// ── Status matching and economic geography (playbook §4d.2, §4e) ───────────

/** Italy's NUTS-2 regions by name, for a caller who says "Lombardia" rather than ITC4. */
export const IT_NUTS2: Record<string, string> = {
  piemonte: "ITC1", "valle d'aosta": "ITC2", liguria: "ITC3", lombardia: "ITC4", bolzano: "ITH1",
  trento: "ITH2", veneto: "ITH3", "friuli-venezia giulia": "ITH4", "emilia-romagna": "ITH5",
  toscana: "ITI1", umbria: "ITI2", marche: "ITI3", lazio: "ITI4", abruzzo: "ITF1", molise: "ITF2",
  campania: "ITF3", puglia: "ITF4", basilicata: "ITF5", calabria: "ITF6", sicilia: "ITG1", sardegna: "ITG2",
};

/** A region as a NUTS code: a code passes through, an Italian region name is looked up. */
export function toNuts(region: string): string | undefined {
  const r = region.trim();
  if (/^[A-Za-z]{2}[A-Za-z0-9]{1,3}$/.test(r) && /\d/.test(r)) return r.toUpperCase();
  const flat = (s: string) => norm(s).replace(/[-\s]+/g, " ").trim();
  return Object.entries(IT_NUTS2).find(([k]) => flat(k) === flat(r))?.[1];
}

/** Common names for the status vocabulary, so a caller need not know the keys. The keys
 *  themselves always pass; anything unrecognised is returned as unknown, never guessed. */
const STATUS_ALIASES: [RegExp, string][] = [
  [/^(lic\.it\.)?tub_?106$|^art\.? ?106|^106$|106 tub|^art106/i, "lic.it.tub106"],
  [/^(lic\.it\.)?bank(_tub13)?$|^banca$|banking licen[cs]e/i, "lic.it.bank_tub13"],
  [/confidi/i, "lic.it.confidi"],
  [/leasing/i, "lic.it.leasing_intermediary"],
  [/start-?up[ _]innovativ|innovative start-?up/i, "status.it.startup_innovativa"],
  [/pmi[ _]innovativ|innovative sme/i, "status.it.pmi_innovativa"],
  [/^(status\.eu\.)?sme(_annex_i)?$|^pmi$/i, "status.eu.sme_annex_i"],
  [/^estab(lished)?[._ ]it$|^italian (entity|establishment|company)$/i, "estab.it"],
];

export function normaliseStatus(s: string): { key?: string; nuts?: string } {
  const t = s.trim();
  const estab = t.match(/^estab\.it\.([A-Za-z0-9]{3,5})$/);
  if (estab) return { key: "estab.it", nuts: estab[1].toUpperCase() };
  for (const [re, key] of STATUS_ALIASES) if (re.test(t)) return { key };
  if (/^(lic|status|estab|age|reg|raise)\.[a-z0-9_.]+$/.test(t)) return { key: t };
  return {};
}

/** Words an activity is described in -> the activity tags region_priorities and
 *  status_rules carry. A caller may also pass the tags themselves. */
const ACTIVITY_TAGS: [RegExp, string[]][] = [
  [/robot|cobot|automat|mechatron|meccatron/i, ["robotics", "automation", "advanced_manufacturing"]],
  [/manufactur|manifattur|industr(y|ia) ?4|factory|fabbrica|machin|macchin/i, ["advanced_manufacturing", "industry_4_0", "machinery"]],
  [/defen[cs]e|difesa|security|sicurezza|dual.?use/i, ["defence", "security"]],
  [/aero|space|spazi/i, ["aerospace", "space"]],
  [/automotive|vehicle|mobility|mobilit/i, ["automotive", "mobility"]],
  [/\bai\b|artificial intelligence|software|digital|data|cloud/i, ["digital", "ai"]],
  [/logistic|warehouse|magazzin/i, ["logistics"]],
  [/health|medic|life ?science|salute|biotech/i, ["health", "life_sciences", "medtech"]],
  [/agri|food|alimentar/i, ["agrifood"]],
  [/energy|energia|clean|climate|green|circular/i, ["energy", "cleantech"]],
  [/construct|edilizi|building/i, ["construction"]],
  [/lend|loan|credit|guarant|fintech/i, ["lending", "guarantee", "sme_finance"]],
  [/equity|raise|round|invest/i, ["equity_raise"]],
  [/lease|leasing|as.a.service|raas/i, ["leasing", "robots_as_a_service"]],
];

export function activityTags(activity?: string): string[] {
  if (!activity?.trim()) return [];
  const out = new Set<string>();
  for (const [re, tags] of ACTIVITY_TAGS) if (re.test(activity)) tags.forEach((t) => out.add(t));
  for (const w of activity.toLowerCase().split(/[\s,;]+/)) if (/^[a-z0-9]+_[a-z0-9_]+$/.test(w)) out.add(w);
  return [...out];
}

type LayerCite = (sha256: string, quote: string, label: string, span?: [number, number]) => Promise<string | null>;

async function citeAll(cs: LayerCitation[], label: string, cite: LayerCite) {
  const ids: string[] = [];
  const uncited: string[] = [];
  for (const c of cs) {
    const span: [number, number] | undefined = c.char_start != null && c.char_end != null ? [c.char_start, c.char_end] : undefined;
    let id = c.located ? await cite(c.sha256, c.quote, label, span) : null;
    // a register prints a person's first name and surname as separate fields, so the joined name is
    // not one string in the page: cite the surname as the register prints it (23 Nov, census)
    if (!id && (c as { association?: string }).association === "register_entry") {
      const surname = c.quote.trim().split(/\s+/).pop() ?? "";
      if (surname.length >= 3) id = await cite(c.sha256, surname, label);
    }
    if (id) ids.push(id);
    else uncited.push(c.quote.slice(0, 200));
  }
  return { citations: ids, ...(uncited.length ? { uncited_quotes: uncited } : {}) };
}

const sumTags = (rows: { activity_tags: string[] }[], tags: string[]) =>
  rows.reduce((n, r) => n + r.activity_tags.filter((t) => tags.includes(t)).length, 0);

/**
 * match_status: the products a set of statuses opens, at each level, in each role, cited.
 *
 * The statuses are what the company HOLDS OR PLANS: a planned status is matched like a held
 * one, and its how-to-obtain comes back cited, because getting it is a plan step (§4d.2).
 * Per product family and role it says whether the door is open, which status opens it and
 * what is still required. A rule whose quote does not resolve in grounding comes back with
 * `uncited_quotes`, never as cited.
 */
export async function matchStatus(port: CapitalPort, input: {
  status: string[]; level?: string; activity?: string; country?: string; region?: string;
}, cite: LayerCite) {
  const country = (input.country ?? "IT").toUpperCase();
  const parsed = (input.status ?? []).map((s) => ({ asked: s, ...normaliseStatus(String(s)) }));
  const unknown = parsed.filter((p) => !p.key).map((p) => p.asked);
  const held = new Set(parsed.flatMap((p) => (p.key ? [p.key] : [])));
  const nutsHeld = new Set(parsed.flatMap((p) => (p.nuts ? [p.nuts] : [])));
  const regionNuts = input.region ? toNuts(input.region) : undefined;
  if (regionNuts) nutsHeld.add(regionNuts);
  if (nutsHeld.size) held.add("estab.it");
  const level = input.level?.toLowerCase();
  const tags = activityTags(input.activity);

  const layer = await port.statusLayer([country]);
  if (!layer.rules.length && !layer.keys.length) {
    return { error: `no status rules are loaded for ${country} (capital migration 039 and its batch load). Research the statute and cite it.` };
  }
  const keyInfo = new Map(layer.keys.map((k) => [k.key, k]));

  const byFamily = new Map<string, StatusRuleRow[]>();
  for (const r of layer.rules) {
    if (level && r.level !== level) continue;
    const k = `${r.product_family}|${r.role}`;
    byFamily.set(k, [...(byFamily.get(k) ?? []), r]);
  }
  const doors = [];
  for (const [k, rules] of byFamily) {
    const [family, role] = k.split("|");
    const bearing = rules.filter((r) => held.has(r.status_key));
    if (!bearing.length) continue;                       // nothing the company holds bears on it
    const required = rules.filter((r) => r.effect === "required");
    const groups = new Map<string, StatusRuleRow[]>();
    for (const r of rules) if (r.effect === "one_of" && r.any_of) groups.set(r.any_of, [...(groups.get(r.any_of) ?? []), r]);
    const missing = [
      ...required.filter((r) => !held.has(r.status_key)).map((r) => r.status_key),
      ...[...groups.values()].filter((g) => !g.some((r) => held.has(r.status_key))).map((g) => g.map((r) => r.status_key).join(" | ")),
    ];
    const excluded = rules.filter((r) => r.effect === "excludes" && held.has(r.status_key)).map((r) => r.status_key);
    const gated = required.length > 0 || groups.size > 0;
    const door = excluded.length ? "shut by a held status"
      : !gated ? "status helps (priority), does not open a door"
      : missing.length ? "not yet: still required" : "open for this role";
    const evidence = [];
    for (const r of bearing) {
      evidence.push({
        rule: r.rule_key, status: r.status_key, effect: r.effect, statement: r.statement,
        ...(r.verify_note ? { verify: r.verify_note } : {}),
        ...(await citeAll(r.citations, `${family} (${role}): ${r.status_key}`, cite)),
      });
    }
    doors.push({
      product_family: family, level: rules[0].level, ...(rules[0].nuts ? { nuts: rules[0].nuts } : {}), role, door,
      instruments_held: [...new Set(rules.flatMap((r) => r.instrument_ids))],
      ...(missing.length ? { still_required: missing } : {}),
      ...(excluded.length ? { excluded_by: excluded } : {}),
      // an uncited rule narrows, never decides (evidence tiers): say which this door rests on
      evidence_tier: evidence.every((e) => e.citations.length) ? "cited" : evidence.some((e) => e.citations.length) ? "partly uncited" : "uncited: research and cite before relying on it",
      activity_relevance: tags.length ? sumTags(rules, tags) : 0, evidence,
    });
  }
  doors.sort((a, b) => (Number(b.door === "open for this role") - Number(a.door === "open for this role"))
    || b.activity_relevance - a.activity_relevance);

  const statuses = [];
  for (const key of held) {
    const info = keyInfo.get(key);
    if (!info) continue;
    statuses.push({ status: key, label: info.label, how_obtained: info.how_obtained,
      ...(await citeAll(info.citations, `status ${key}`, cite)) });
  }

  const regional = nutsHeld.size && (!level || level === "regional")
    ? (await port.regionGated([...nutsHeld])).map((r) => ({ ...r, note: "the instrument's own region gate; assess_instrument cites it" }))
    : [];

  const region_fit = [];
  if (tags.length) {
    const fit = new Map<string, RegionPriorityRow[]>();
    for (const p of layer.regions) if (p.activity_tags.some((t) => tags.includes(t))) fit.set(p.nuts, [...(fit.get(p.nuts) ?? []), p]);
    const ranked = [...fit.values()].sort((a, b) => sumTags(b, tags) - sumTags(a, tags));
    for (const ps of ranked) {
      const priorities = [];
      for (const p of ps) {
        priorities.push({ priority: p.priority, matched_tags: p.activity_tags.filter((t) => tags.includes(t)),
          ...(await citeAll(p.citations, `${p.region} S3: ${p.priority}`, cite)) });
      }
      region_fit.push({ region: ps[0].region, nuts: ps[0].nuts, strategy: ps[0].strategy, fit_score: sumTags(ps, tags), priorities });
    }
  }

  return {
    country, statuses_matched: [...held],
    ...(unknown.length ? { unknown_statuses: unknown, known_statuses: [...keyInfo.keys()] } : {}),
    activity_tags: tags, doors, statuses,
    ...(regional.length ? { regional_instruments: regional } : {}),
    ...(tags.length ? { region_fit } : {}),
    note: "Rules from the status layer, each cited [cN] to the statute or operating rules. 'open for this role' means the status requirement is met, not that a deal is approved. A product family missing here is a gap in the layer, not proof the door is shut: research the institution's own rules and cite them.",
  };
}

// ── the graph core: institution_tree, stakeholders ─────────────────────────

const NODE_LIMIT = 60;
const PEOPLE_LIMIT = 40;

/** The node a query names: its key, or the best name match (all words of the query in the name). */
function findNode(rows: InstitutionRow[], q: string): InstitutionRow | undefined {
  const t = q.trim().toLowerCase();
  const exact = rows.find((r) => r.key === t);
  if (exact) return exact;
  const words = t.split(/\s+/).filter(Boolean);
  const hits = rows.filter((r) => words.every((w) => `${r.name} ${r.key}`.toLowerCase().includes(w)));
  // the body CALLED that beats a body that only mentions it (4 Dec: "Invitalia" resolved to "Infratel
  // Italia (Invitalia group, ...)", which has no people, and the brain got an empty answer)
  const main = (r: InstitutionRow) => fold(r.name.replace(/\([^)]*\)/g, " ")).replace(/\s+/g, " ").trim();
  const ft = fold(t);
  const score = (r: InstitutionRow) => main(r) === ft ? 0 : main(r).startsWith(ft) ? 1 : words.every((w) => main(r).includes(fold(w))) ? 2 : 3;
  return hits.sort((a, b) => score(a) - score(b) || a.key.split(".").length - b.key.split(".").length)[0];
}

/**
 * institution_tree: who sits under whom in a market (the official org charts, migration 042):
 * from a node down (or the market's top), each node with its kind and remit, cited to its chart.
 * Feeds the board's `hierarchies`. Capped: deeper levels come from asking for a sub-node.
 */
export async function institutionTree(port: CapitalPort, input: { market: string; institution?: string; depth?: number; query?: string }, cite: LayerCite) {
  const market = toMarket(String(input.market ?? ""));
  if (!market) return { error: `market '${input.market}' is not an ISO2 code or a known country name` };
  const rows = port.institutions ? await port.institutions(market) : [];
  if (!rows.length) return { error: `no institution tree is loaded for ${market} yet (the graph core). Research the official org charts and cite them.` };
  const kids = new Map<string, InstitutionRow[]>();
  for (const r of rows) if (r.parent_key) kids.set(r.parent_key, [...(kids.get(r.parent_key) ?? []), r]);
  const root = input.institution ? findNode(rows, String(input.institution)) : undefined;
  if (input.institution && !root) return { error: `no node matches '${input.institution}' in ${market}`, top: rows.filter((r) => !r.parent_key).map((r) => ({ key: r.key, name: r.name })) };
  const q = (input.query ?? "").toLowerCase().trim();
  const depth = Math.max(1, Math.min(4, Number(input.depth ?? 2)));
  const out: (Omit<InstitutionRow, "citations"> & { depth: number })[] = [];
  let queryNote: string | undefined;
  const words = queryWords(q);
  if (words.length) {
    // a query searches the WHOLE tree (under the root if one is given), any word, best match first
    // (24 Nov: "Bayern LfA Bürgschaftsbank" asked for two bodies and matched none)
    const scope = root ? subtreeOf(root.key, kids, rows) : rows;
    const depthOf = (k: string) => { let d = 0; let c = rows.find((x) => x.key === k)?.parent_key; while (c && d < 12 && c !== root?.key) { d++; c = rows.find((x) => x.key === c)?.parent_key; } return d; };
    const scored = scope.map((r) => ({ r, s: words.filter((w) => fold(`${r.name} ${r.role ?? ""} ${r.key}`).includes(w)).length }))
      .filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.r.key.length - b.r.key.length).slice(0, NODE_LIMIT);
    // each hit comes WITH its chain of parents up to the root (4 Dec: hits came back as a flat list, so the brief
    // and the board stayed at one layer while the graph holds 5-7: the brain never saw ministry > directorate > unit)
    const byKeyQ = new Map(rows.map((r) => [r.key, r]));
    const seen = new Set<string>();
    for (const { r } of scored) {
      const chain: InstitutionRow[] = [];
      for (let c: InstitutionRow | undefined = r; c && chain.length < 12; c = c.parent_key ? byKeyQ.get(c.parent_key) : undefined) {
        chain.unshift(c);
        if (root && c.key === root.key) break;
      }
      for (const c of chain) if (!seen.has(c.key)) { seen.add(c.key); out.push({ ...c, citations: undefined, depth: depthOf(c.key), ...(c.key === r.key ? { match: true } : {}) } as never); }
      if (out.length >= NODE_LIMIT) break;
    }
    if (!out.length) queryNote = `no body or unit matched '${input.query}'; the top of the tree is shown instead: ask by a body's name or key`;
  }
  const walk = (r: InstitutionRow, d: number) => {
    if (out.length >= NODE_LIMIT) return;
    out.push({ ...r, citations: undefined, depth: d } as never);
    if (d < depth) for (const k of kids.get(r.key) ?? []) walk(k, d + 1);
  };
  if (!words.length || !out.length) for (const r of root ? [root] : rows.filter((x) => !x.parent_key)) walk(r, 0);
  const byKey = new Map(rows.map((r) => [r.key, r]));
  const nodes = [];
  for (const n of out) {
    const r = byKey.get(n.key)!;
    nodes.push({ key: r.key, parent: r.parent_key, kind: r.kind, level: r.level, name: r.name, depth: n.depth,
      ...((n as { match?: boolean }).match ? { match: true } : {}),
      ...(r.role ? { remit: r.role } : {}), ...(r.website ? { website: r.website } : {}),
      children: (kids.get(r.key) ?? []).length, ...(await citeAll(r.citations, r.name, cite)) });
  }
  return { market, root: root?.key ?? null, depth, nodes, truncated: out.length >= NODE_LIMIT,
    ...(queryNote ? { query_note: queryNote } : {}), note: "From the institutions' official org charts. With a query, each match (match: true) comes with its chain of parents: draw the chain from the ministry down to the unit as a `hierarchies` entry. Ask for a sub-node (institution: its key) or a higher depth (up to 4) to go deeper." };
}

/** One step of the drill-down explorer (owner 7 Dec: "Ministry > Units > Person, Government > Committees > people;
 *  only expand on people once we have drilled down to the correct unit"). For a node (or, without one, the market's
 *  top): the path down to it, its child units (each with how many units and named people sit below it, the busiest
 *  first) and the people AT this node only, most senior first. */
export async function drillDown(port: CapitalPort, market: string, nodeKey?: string | null) {
  const rows = port.institutions ? await port.institutions(market) : [];
  const byKey = new Map(rows.map((r) => [r.key, r]));
  const kids = new Map<string, InstitutionRow[]>();
  for (const r of rows) if (r.parent_key && byKey.has(r.parent_key)) kids.set(r.parent_key, [...(kids.get(r.parent_key) ?? []), r]);
  const node = nodeKey ? byKey.get(nodeKey) ?? null : null;
  if (nodeKey && !node) return { error: `no node '${nodeKey}' in ${market}` };
  const children = node ? (kids.get(node.key) ?? []) : rows.filter((r) => !r.parent_key || !byKey.has(r.parent_key));
  const below = (k: string): string[] => { const out: string[] = []; const st = [...(kids.get(k) ?? [])]; while (st.length && out.length < 20000) { const r = st.pop()!; out.push(r.key); st.push(...(kids.get(r.key) ?? [])); } return out; };
  const scope = node ? [node.key, ...below(node.key)] : rows.map((r) => r.key);
  const people = port.stakeholders ? (await port.stakeholders(scope)).filter((p) => p.holder_name) : [];
  const perKey = new Map<string, number>();
  for (const p of people) perKey.set(p.institution_key, (perKey.get(p.institution_key) ?? 0) + 1);
  const path: { key: string; name: string; kind: string }[] = [];
  for (let c: InstitutionRow | undefined = node ?? undefined; c && path.length < 14; c = c.parent_key ? byKey.get(c.parent_key) : undefined) path.unshift({ key: c.key, name: c.name, kind: c.kind });
  const kidRows = children.map((c) => {
    const sub = below(c.key);
    return { key: c.key, name: c.name, kind: c.kind, remit: c.role ?? null, units: sub.length,
      people: (perKey.get(c.key) ?? 0) + sub.reduce((n, k) => n + (perKey.get(k) ?? 0), 0) };
  }).sort((a, b) => b.people - a.people || b.units - a.units || a.name.localeCompare(b.name)).slice(0, 80);
  const here = node ? people.filter((p) => p.institution_key === node.key)
    .sort((a, b) => roleRank(a.role) - roleRank(b.role))
    .map((p) => ({ holder: p.holder_name, role: p.role, as_of: p.last_verified, seniority: ["head", "deputy", "director / unit head", "other", "staff"][roleRank(p.role)] })) : [];
  return { market, node: node ? { key: node.key, name: node.name, kind: node.kind, remit: node.role ?? null } : null, path, children: kidRows, people: here };
}

/**
 * stakeholders: who holds which role in an institution or unit (and the units under it), as
 * printed in the official org chart, with the date it was verified and how the person is tied to
 * the unit (`quote_names_unit`, or `chart_layout`: a strong hint, say so). Feeds `networks` and
 * the stakeholders section. Public professional roles only.
 */
/** Fold accents and case: "Förderung" finds "forderung", "Trésor" finds "tresor". */
export const fold = (s: string) => (s ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/** The words of a query worth matching (3+ letters), folded. */
export const queryWords = (q: string) => fold(q).split(/[^a-z0-9]+/).filter((w) => w.length > 2);
function subtreeOf(rootKey: string, kids: Map<string, InstitutionRow[]>, rows: InstitutionRow[]): InstitutionRow[] {
  const out: InstitutionRow[] = []; const stack = [...(kids.get(rootKey) ?? [])];
  const self = rows.find((r) => r.key === rootKey); if (self) out.push(self);
  while (stack.length) { const r = stack.pop()!; out.push(r); stack.push(...(kids.get(r.key) ?? [])); }
  return out;
}

/** same_as (migration 047): one body, whatever the source called it. The alias row is hidden, its
 *  children hang under the canonical body; chains resolve to the end. */
export function mergeAliases<T extends { key: string; parent_key: string | null; same_as?: string | null }>(rows: T[]): T[] {
  const alias = new Map(rows.filter((r) => r.same_as && r.same_as !== r.key).map((r) => [r.key, r.same_as as string]));
  const canon = (k: string | null): string | null => { let c = k; for (let i = 0; c && alias.has(c) && i < 8; i++) c = alias.get(c) ?? c; return c; };
  return rows.filter((r) => !alias.has(r.key)).map((r) => ({ ...r, parent_key: canon(r.parent_key) }));
}

/** Role level from the role's own words, any of our languages: 0 head, 1 deputy, 2 director or unit
 *  head, 3 other, 4 staff (assistants, secretaries, members, advisers). Deputy before head: "deputy
 *  director-general" is a deputy. */
export function roleRank(role: string | null | undefined): number {
  const r = (role ?? "").toLowerCase();
  const topSecretary = /(secretary[- ]of[- ]state|secretary[- ]general|secrétaire d'état|secrétaire général|segretario generale|sottosegretario|staatssekret)/.test(r);
  // a board member is a senior role, not staff ("Member of the Management Board", "Vorstandsmitglied")
  const boardMember = /(member of the (management|executive|supervisory) board|board member|vorstandsmitglied|mitglied des vorstands|membre du (directoire|comit[ée] ex[ée]cutif)|componente del consiglio di amministrazione)/.test(r);
  // staff first: "assistant to the director-general" is staff, not a head
  if (!topSecretary && !boardMember && /(assistant|adviser|advisor|conseill|consigliere|\bmember\b|membre|componente|chargé|referent|sachbearbeit|segreteri|secrétariat|secretary)/.test(r)) return 4;
  if (/(deputy|adjoint|\bvice\b|stellvertret|vicedirettore|vicario)/.test(r)) return 1;
  // the head OF a named sub-unit is a unit head even when the unit's name holds a top title
  // ("Head of CEO Office", "Chef du bureau du président", "Leiter des Büros des Präsidenten")
  const headsAUnit = /^(head|chief|chef|cheffe|leiter|leiterin|responsabile|director|directeur|directrice|direttore)\s+(of|du|de|des|der|dell[ao']?|della|di)\b/.test(r) && !topSecretary;
  if (headsAUnit) return 2;
  if (topSecretary || /(\bchair\b|chairman|chairwoman|chairperson|vorsitzende|vorstandsvorsitz|minist|director[- ]general|directeur général|directrice générale|direttore generale|generaldirektor|président|presidente|präsident|chief executive|\bceo\b|commissioner|commissaire|amministratore delegato)/.test(r)) return 0;
  if (boardMember || /(director|directeur|directrice|direttore|\bhead\b|chef|cheffe|leiter|responsabile|dirigente|manager|coordinat)/.test(r)) return 2;
  return 3;
}

export async function findStakeholders(port: CapitalPort, input: { market: string; institution: string; query?: string }, cite: LayerCite) {
  const market = toMarket(String(input.market ?? ""));
  if (!market) return { error: `market '${input.market}' is not an ISO2 code or a known country name` };
  const rows = port.institutions ? await port.institutions(market) : [];
  const root = findNode(rows, String(input.institution ?? ""));
  if (!root) return { error: `no institution matches '${input.institution}' in ${market}; call institution_tree first` };
  const under = new Set([root.key]);
  for (let grew = true; grew;) {
    grew = false;
    for (const r of rows) if (r.parent_key && under.has(r.parent_key) && !under.has(r.key)) { under.add(r.key); grew = true; }
  }
  const people = port.stakeholders ? await port.stakeholders([...under]) : [];
  const unitName = new Map(rows.map((r) => [r.key, r.name]));
  const unitRemit = new Map(rows.filter((r) => r.role).map((r) => [r.key, r.role as string]));   // what the unit handles, from its official source
  const parentOf = new Map(rows.map((r) => [r.key, r.parent_key]));
  const depthOf = (k: string): number => { let d = 0; let c: string | null | undefined = k; while (c && c !== root.key && d < 12) { c = parentOf.get(c); d++; } return d; };
  let words = queryWords(input.query ?? "");
  // someone the newest reading of their chart no longer lists is simply gone: no row (a register's
  // placeholder, by contrast, is evidence of a vacant post and is shown as one)
  const current = people.filter((p) => p.holder_name || (p.citations[0] as { association?: string } | undefined)?.association !== "absent_from_newest_reading");
  let fit = current.filter((p) => !words.length || words.some((w) => fold(`${p.role} ${unitName.get(p.institution_key) ?? ""} ${unitRemit.get(p.institution_key) ?? ""} ${p.holder_name ?? ""}`).includes(w)));
  let queryNote: string | undefined;
  if (words.length && !fit.length && current.length) {
    // never an empty answer for a body that has people (24 Nov: "Kredit Haftung Förderung" on LfA
    // returned nothing and the brain fell back on general knowledge)
    queryNote = `no role or unit matched '${input.query}'; the body's leaders are shown: ask by a unit's name to go deeper`;
    words = []; fit = current;
  }
  // SENIORITY FIRST (owner 24 Nov: more names must not mean more confusion): shallower in the
  // structure first, and within a level the head before deputies before directors before staff.
  // Without a query only the structure's leaders are returned; ask with a topic to go deeper.
  const ranked = fit.map((p) => ({ p, depth: depthOf(p.institution_key), rank: roleRank(p.role) }))
    .filter((x) => words.length || fit.length <= 15 || x.rank <= 2 || (x.depth === 0 && x.rank === 3))   // a small body: everyone
    .sort((a, b) => a.depth - b.depth || a.rank - b.rank);
  const out = [];
  for (const { p, depth, rank } of ranked.slice(0, PEOPLE_LIMIT)) {
    // a post whose register names no one ("-- --", "Vacante") has no holder: say so, never print a placeholder
    // the unit's full path from the body asked about ("BMWE > Abteilung I > Unterabteilung I B > Referat I B 3"):
    // the chain a client is walked down (4 Dec: briefs stopped at one layer)
    const path: string[] = [];
    for (let c: string | null | undefined = p.institution_key; c && path.length < 12; c = c === root.key ? null : parentOf.get(c)) path.unshift(unitName.get(c) ?? c);
    out.push({ unit_path: path.join(" > "), role: p.role, holder: p.holder_name, ...(p.holder_name ? {} : { holder_note: "the official source names no holder for this post (vacant or not stated)" }), unit: unitName.get(p.institution_key) ?? p.institution_key, unit_key: p.institution_key,
      ...(unitRemit.get(p.institution_key) ? { remit: unitRemit.get(p.institution_key) } : {}),
      level: depth, seniority: ["head", "deputy", "director / unit head", "other", "staff"][rank], as_of: p.last_verified,
      // a register the bodies fill in themselves is only as current as they keep it (IndicePA: 118 of
      // 527 bodies not updated since before 2024): say so, so the brain says "verify before contacting"
      ...((p.citations[0] as { register?: string } | undefined)?.register === "it_indicepa"
        ? { freshness: "self-reported to IndicePA by the body; verify before contacting" } : {}),
      tie: p.citations[0]?.association ?? "quote_names_unit",
      ...(await citeAll(p.citations, `${p.holder_name ?? "no named holder"}: ${p.role}`, cite)) });
  }
  return { institution: root.key, name: root.name, ...(queryNote ? { query_note: queryNote } : {}), people: out, total: fit.length, shown: out.length,
    truncated: ranked.length > PEOPLE_LIMIT,
    note: out.length ? "Most senior first (level 0 = this body; deeper levels are its units). Without a query only leaders are shown: ask with a topic (e.g. 'innovation', 'export') for the unit heads that handle it. as_of is when the source last confirmed the holder; older than 18 months, say 'verify before contacting'. A 'chart_layout' tie rests on where the name sits in the chart: say so." : "No role-holders loaded under this node; research the official org chart." };
}

/**
 * processes: how a product is applied for and decided, step by step, with the GATES to pass each
 * step (eligibility, documents, timing) and the product's terms, all from official pages and
 * cited. Feeds the board's `process_maps` (steps with gates). Search by institution or product.
 */
export async function findProcesses(port: CapitalPort, input: { market: string; query?: string }, cite: LayerCite) {
  const market = toMarket(String(input.market ?? ""));
  if (!market) return { error: `market '${input.market}' is not an ISO2 code or a known country name` };
  const rows = port.processes ? await port.processes(market) : [];
  if (!rows.length) return { error: `no processes are loaded for ${market} yet (the graph core). Research the official procedure pages and cite them.` };
  const words = String(input.query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  const fit = rows.filter((r) => words.every((w) => `${r.title} ${r.product_name ?? ""} ${r.institution_key} ${r.key}`.toLowerCase().includes(w)));
  const out = [];
  for (const r of (fit.length ? fit : rows).slice(0, 4)) {
    const steps = [];
    for (const s of r.steps) {
      const gates = [];
      for (const g of s.gates ?? []) gates.push({ label: g.label, ...(await citeAll(g.citations, g.label, cite)) });
      steps.push({ step_no: s.step_no, label: s.label, kind: s.kind, actor: s.actor, ...(s.timing ? { timing: s.timing } : {}),
        gates, ...(await citeAll(s.citations, s.label, cite)) });
    }
    const terms = [];
    for (const t of r.terms?.items ?? []) terms.push({ field: t.field, value: t.value, ...(await citeAll([t.citation], `${r.product_name}: ${t.field}`, cite)) });
    out.push({ key: r.key, title: r.title, institution: r.institution_key, ...(r.explains ? { explains: r.explains } : {}),
      ...(r.product_name ? { product: { name: r.product_name, type: r.product_type, applicant: r.applicant, channel: r.channel_key, terms } } : {}),
      steps, ...(await citeAll(r.citations, r.title, cite)) });
  }
  return { market, processes: out, matched: fit.length, available: rows.map((r) => ({ key: r.key, title: r.title })),
    note: "From official procedure and product pages. Draw it as a `process_maps` entry: each step with its `gates`." };
}

/**
 * network: how an institution is tied to others (who oversees, funds, mandates, owns, sits on,
 * appoints to or delegates to whom), each tie cited to the official page that states it, plus the
 * PEOPLE who appear in the org charts of more than one institution (the bridges). Draw it as the
 * board's `networks` graph. Public professional roles only.
 */
export async function findNetwork(port: CapitalPort, input: { market: string; institution: string }, cite: LayerCite) {
  const market = toMarket(String(input.market ?? ""));
  if (!market) return { error: `market '${input.market}' is not an ISO2 code or a known country name` };
  const rows = port.institutions ? await port.institutions(market) : [];
  const root = findNode(rows, String(input.institution ?? ""));
  if (!root) return { error: `no institution matches '${input.institution}' in ${market}; call institution_tree first` };
  const name = new Map(rows.map((r) => [r.key, r.name]));
  // the institution and its own units: a tie of a unit is a tie of the institution
  const under = new Set([root.key]);
  for (let grew = true; grew;) {
    grew = false;
    for (const r of rows) if (r.parent_key && under.has(r.parent_key) && !under.has(r.key)) { under.add(r.key); grew = true; }
  }
  const all = port.links ? await port.links() : [];
  const ties = all.filter((l) => under.has(l.from_key) || under.has(l.to_key)).slice(0, 40);
  const links = [];
  for (const l of ties) links.push({ from: name.get(l.from_key) ?? l.from_key, from_key: l.from_key, kind: l.kind,
    to: name.get(l.to_key) ?? l.to_key, to_key: l.to_key, ...(l.detail ? { detail: l.detail } : {}),
    ...(await citeAll(l.citations, `${l.from_key} ${l.kind} ${l.to_key}`, cite)) });
  // bridges: the same printed name in this institution and in another top-level institution
  // the ORGANISATION a person sits in: the nearest ministry, institution or regional body above
  // their unit (not the root: a ministry and the bank it oversees share the same government root)
  const ORG = new Set(["ministry", "institution", "regional_body"]);
  const top = (k: string): string => {
    let r = rows.find((x) => x.key === k);
    while (r && !ORG.has(r.kind) && r.parent_key) r = rows.find((x) => x.key === r!.parent_key);
    return r?.key ?? k;
  };
  const people = port.stakeholders ? await port.stakeholders(rows.map((r) => r.key)) : [];
  const norm = (s: string | null) => (s ?? "").toLowerCase().replace(/^(dr\.|prof\.|mr\.?|ms\.?|mme|m\.)\s*/g, "").replace(/\s+/g, " ").trim();
  const byName = new Map<string, StakeholderRow[]>();
  for (const p of people) if (norm(p.holder_name).split(" ").length >= 2) byName.set(norm(p.holder_name), [...(byName.get(norm(p.holder_name)) ?? []), p]);
  const bridges = [];
  for (const [, ps] of byName) {
    const tops = new Set(ps.map((p) => top(p.institution_key)));
    if (tops.size < 2 || !ps.some((p) => under.has(p.institution_key))) continue;
    const seats = [];
    for (const p of ps.slice(0, 4)) seats.push({ institution: name.get(p.institution_key) ?? p.institution_key, role: p.role,
      ...(await citeAll(p.citations, `${p.holder_name}: ${p.role}`, cite)) });
    bridges.push({ person: ps[0].holder_name, seats });
    if (bridges.length >= 15) break;
  }
  return { institution: root.key, name: root.name, links, bridges,
    note: links.length || bridges.length ? "Ties from official pages; bridges are the same printed name in two institutions' org charts (a strong hint, say so). Draw it as `networks`."
      : "No ties loaded for this institution yet; research its governance page and cite it." };
}

// ── find_intermediaries ────────────────────────────────────────────────────

const MARKETS: [RegExp, string][] = [
  [/^(dk|denmark|danmark)$/i, "DK"], [/^(de|germany|deutschland)$/i, "DE"], [/^(it|italy|italia)$/i, "IT"],
  [/^(fr|france)$/i, "FR"], [/^(nl|netherlands|the netherlands|nederland|holland)$/i, "NL"],
  [/^(se|sweden|sverige)$/i, "SE"], [/^(be|belgium|belgi[eë]|belgique)$/i, "BE"], [/^(es|spain|espa[nñ]a)$/i, "ES"],
  [/^(uk|gb|united kingdom|great britain|britain)$/i, "UK"], [/^(eu|europe|european union)$/i, "EU"],
];
/** A market as the layer's code: ISO2 (UK for the United Kingdom, EU for the Union). */
export function toMarket(m: string): string | undefined {
  const t = m.trim();
  return MARKETS.find(([re]) => re.test(t))?.[1] ?? (/^[A-Za-z]{2}$/.test(t) ? t.toUpperCase() : undefined);
}

/** What the company needs from the intermediary, in the layer's vocabulary. */
export function toProductType(p: string): string | undefined {
  const t = p.trim().toLowerCase();
  if (/leas|as.a.service|raas|rental/.test(t)) return "lease";
  if (/guarant|b[uü]rgschaft|garanti|counter/.test(t)) return "guarantee";
  if (/equity|venture|\bvc\b|fund|invest|round/.test(t)) return "equity";
  if (/loan|lend|credit|debt|kredit|pr[eê]t|prestito/.test(t)) return "loan";
  return undefined;
}

const LEGAL = new Set(["a/s", "as", "aps", "ag", "sa", "s.a.", "s.a", "spa", "s.p.a.", "s.p.a", "nv", "n.v.", "nv/sa",
  "bv", "b.v.", "ab", "gmbh", "plc", "ltd", "u.a.", "kg", "co.", "&", "scpa", "sas"]);
const GENERIC = new Set(["bank", "banken", "banca", "banco", "banque", "capital", "finance", "finans", "leasing",
  "group", "groupe", "gruppo", "investment", "invest", "fund", "partners", "management", "the", "of", "de", "di", "del"]);
const nameTokens = (s: string) => s.toLowerCase().replace(/[(),]/g, " ").split(/\s+/).filter((w) => w && !LEGAL.has(w));

/** Whether a bank the client names is this intermediary: every word of the client's name in the
 *  listed name ('Danske Bank' = 'Danske Bank A/S'), or its acronym ('SEB', 'BBVA'). */
export function sameInstitution(client: string, listed: string): boolean {
  const c = nameTokens(client), l = nameTokens(listed);
  if (!c.length || !l.length) return false;
  // a name made only of common words ('Bank', 'Leasing') identifies no one
  if (c.every((w) => l.includes(w))) return c.some((w) => !GENERIC.has(w));
  if (c.length === 1 && c[0].length >= 3 && c[0].length <= 6) return l.map((w) => w[0]).join("") === c[0];
  return false;
}

const KIND_ORDER = ["bank", "lessor", "specialised_lender", "guarantee_institution", "promotional_bank", "fund", "fund_manager"];

/**
 * find_intermediaries: the banks, lessors, guarantee institutions and funds in a market that
 * already carry EIF/InvestEU (or KfW Capital fund-of-funds) backing for a product type, each
 * cited to the publishing list's own line. With client_banks, says which of the company's OWN
 * banks are already backed (the first call to make) and which are not on the list.
 */
export async function findIntermediaries(port: CapitalPort, input: {
  market: string; product_type: string; client_banks?: string[];
}, cite: LayerCite) {
  const market = toMarket(String(input.market ?? ""));
  const product = toProductType(String(input.product_type ?? ""));
  if (!market) return { error: `market '${input.market}' is not an ISO2 code or a known country name` };
  if (!product) return { error: `product_type '${input.product_type}' is not one of loan, lease, guarantee, equity` };
  const rows = port.intermediaries ? await port.intermediaries([market, "EU"]) : [];
  if (!rows.length) {
    return { error: "no intermediaries are loaded (capital migration 041 and its batch load). Read the EIF's InvestEU intermediary lists and cite them." };
  }
  const partner = rows.filter((r) => r.market === "EU" && r.kind === "implementing_partner");
  const inMarket = rows.filter((r) => r.market === market && r.kind !== "implementing_partner");
  const fit = inMarket.filter((r) => r.product_types.includes(product));
  const clients = (input.client_banks ?? []).map(String).filter((b) => b.trim());
  const isClient = (r: IntermediaryRow) => clients.some((c) => sameInstitution(c, r.name));
  const total = (r: IntermediaryRow) => r.backing_detail.reduce((n, d) => n + (d.amount ?? 0), 0);
  fit.sort((a, b) => Number(isClient(b)) - Number(isClient(a))
    || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || total(b) - total(a));
  const LIMIT = 20;
  const intermediaries = [];
  for (const r of fit.slice(0, LIMIT)) {
    intermediaries.push({
      name: r.name, kind: r.kind, product_types: r.product_types, backing: r.backing,
      programmes: r.backing_detail, ...(r.as_of ? { as_of: r.as_of } : {}), ...(r.website ? { website: r.website } : {}),
      ...(r.note ? { note: r.note } : {}), ...(clients.length ? { is_client_bank: isClient(r) } : {}),
      ...(await citeAll(r.citations, `${r.name}: ${r.backing}`, cite)),
    });
  }
  const backed = clients.filter((c) => inMarket.some((r) => sameInstitution(c, r.name)));
  const otherProducts = [...new Set(inMarket.filter((r) => !r.product_types.includes(product)).flatMap((r) => r.product_types))]
    .filter((p) => p !== product);
  const implementing_partner = [];
  for (const p of partner) {
    implementing_partner.push({ name: p.name, ...(p.note ? { note: p.note } : {}),
      ...(await citeAll(p.citations, `${p.name}: implementing partner`, cite)) });
  }
  return {
    market, product_type: product, intermediaries,
    ...(fit.length > LIMIT ? { more_not_shown: fit.length - LIMIT } : {}),
    ...(clients.length ? { client_banks_backed: backed, client_banks_not_listed: clients.filter((c) => !backed.includes(c)) } : {}),
    ...(otherProducts.length ? { other_products_in_market: otherProducts } : {}),
    implementing_partner,
    note: "Each row is an intermediary already signed with the EIF under InvestEU (or in KfW Capital's fund portfolio), cited [cN] to the publishing list as of its date. A bank NOT listed may still apply to the EIF's open call; absence here is a gap in a curated core (about 60 rows), not proof it has no backing. The backing is the intermediary's: the company still passes the intermediary's own credit process.",
  };
}

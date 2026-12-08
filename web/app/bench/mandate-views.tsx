"use client";

// Mandates: the client level above conversations (pa_os.md §2). The overview
// cards, one mandate's page (its brief, profile, conversations and what landed
// across them), and the create / edit form.
import { useCallback, useEffect, useState } from "react";
import {
  BRAIN_DOMAIN, BRAIN_LABEL, BRAINS, isBrainAgent, MANDATE_STATUS,
  type BenchMandate, type Brain, type ConversationSummary, type LandedItem, type MandateStatus, type Rollup,
} from "@/lib/bench/model";
import { api, when } from "./api";
import { Markdown } from "./markdown";
import { ReadyForYou } from "./ready-view";
import type { ActionView } from "@/lib/bench/actions";
import { SETUP_PROMPT, WORKSTREAM_STATUS, type Charter, type Quote, type SetupProposal, type Workstream } from "@/lib/bench/setup";

type Card = { mandate: BenchMandate; conversations: number; decisions: string[]; steps: string[]; counts: { decisions: number; steps: number; flags: number; watches: number }; last_activity: string };

export function StatusPill({ status }: { status: MandateStatus }) {
  return <span className="bench-status" data-status={status}>{status}</span>;
}

export function MandatesHome({ onOpen, onNew, refreshKey }: { onOpen: (id: string) => void; onNew: () => void; refreshKey: number }) {
  const [cards, setCards] = useState<Card[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    api<{ mandates: Card[] }>("/api/bench/mandates").then((r) => setCards(r.mandates)).catch((e) => setErr((e as Error).message));
  }, [refreshKey]);
  return (
    <section className="bench-page">
      <header className="bench-page__head">
        <div>
          <p className="bench-eyebrow">Portfolio</p>
          <h1 className="bench-page__title">Mandates</h1>
          <p className="bench-page__lede">The team&apos;s portfolio: one mandate per client project. Deploy the brains it needs; they share its client profile and what has landed across every conversation.</p>
        </div>
        <button className="bench-btn" onClick={onNew}>New mandate</button>
      </header>
      {err && <div className="bench-alert"><p>{err}</p></div>}
      {!cards && !err && <div className="bench-grid">{[0, 1, 2].map((i) => <div key={i} className="bench-skel h-44" />)}</div>}
      {cards?.length === 0 && (
        <div className="bench-empty-state">
          <h2>No mandates yet.</h2>
          <p>Create one for a client: a name, a one-paragraph brief, the markets, and a short profile. Every conversation you start inside it begins from that profile.</p>
          <button className="bench-btn mt-4" onClick={onNew}>Create the first mandate</button>
        </div>
      )}
      {cards && cards.length > 0 && (
        <div className="bench-grid">
          {cards.map(({ mandate: m, ...c }) => (
            <button key={m.id} className="bench-card" onClick={() => onOpen(m.id)}>
              <div className="flex items-start justify-between gap-2">
                <span className="bench-card__title">{m.client}</span>
                <StatusPill status={m.status} />
              </div>
              <span className="bench-card__markets">
                {m.brains.map((b) => <span key={b} className="mr-2 inline-flex items-center gap-1"><span className="bench-brain-dot" data-brain={b} />{BRAIN_LABEL[b]}</span>)}
                {m.markets.length > 0 && <>· {m.markets.join(" · ")}</>}
              </span>
              <span className="bench-card__brief">{m.brief || "No brief yet."}</span>
              <span className="bench-card__stats">
                <span><b>{c.counts.decisions}</b> decisions</span>
                <span><b>{c.counts.steps}</b> next steps</span>
                <span><b>{c.counts.flags}</b> flags</span>
                <span><b>{c.conversations}</b> conversations</span>
              </span>
              {c.steps.length > 0 && <span className="bench-card__next"><span className="bench-eyebrow">Latest next step</span>{c.steps[c.steps.length - 1]}</span>}
              <span className="bench-card__when">Last activity {when(c.last_activity)}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export function MandateForm({ initial, onSaved, onCancel }: { initial?: BenchMandate; onSaved: (m: BenchMandate) => void; onCancel: () => void }) {
  const [f, setF] = useState({
    client: initial?.client ?? "", brief: initial?.brief ?? "", markets: initial?.markets.join(", ") ?? "",
    status: initial?.status ?? "active" as MandateStatus, profile: initial?.profile ?? "", brains: initial?.brains ?? [...BRAINS] as Brain[],
  });
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!f.client.trim()) { setErr("Give the client a name."); return; }
    if (!f.brains.length) { setErr("Deploy at least one brain."); return; }
    setSaving(true); setErr(null);
    try {
      const r = await api<{ mandate: BenchMandate }>("/api/bench/mandates", { method: initial ? "PATCH" : "POST", json: { ...(initial ? { id: initial.id } : {}), ...f } });
      onSaved(r.mandate);
    } catch (e) { setErr((e as Error).message); setSaving(false); }
  }
  return (
    <section className="bench-page">
      <header className="bench-page__head">
        <div>
          <p className="bench-eyebrow">{initial ? "Edit mandate" : "New mandate"}</p>
          <h1 className="bench-page__title">{initial ? initial.client : "A new client"}</h1>
        </div>
      </header>
      <form className="bench-form" onSubmit={save}>
        <label><span>Client</span><input autoFocus value={f.client} maxLength={200} onChange={(e) => setF({ ...f, client: e.target.value })} placeholder="e.g. Acme Lending GmbH" /></label>
        <label><span>Brief <em>one paragraph: what the client wants from us</em></span><textarea rows={3} maxLength={4000} value={f.brief} onChange={(e) => setF({ ...f, brief: e.target.value })} placeholder="Secure public guarantees for the SME loan book in DE, FR and IT, and follow the KfW reform." /></label>
        <div className="grid grid-cols-[1fr_12rem] gap-4">
          <label><span>Markets <em>comma separated</em></span><input value={f.markets} onChange={(e) => setF({ ...f, markets: e.target.value })} placeholder="EU, DE, FR, IT" /></label>
          <label><span>Status</span>
            <select value={f.status} onChange={(e) => setF({ ...f, status: e.target.value as MandateStatus })}>{MANDATE_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}</select>
          </label>
        </div>
        <fieldset className="bench-deploy">
          <legend>Brains deployed <em>they share this mandate&apos;s profile and what landed</em></legend>
          <div className="flex gap-2">
            {BRAINS.map((b) => {
              const on = f.brains.includes(b);
              return (
                <button type="button" key={b} className="bench-deploy__chip" data-on={on || undefined} aria-pressed={on}
                  onClick={() => setF({ ...f, brains: on ? f.brains.filter((x) => x !== b) : BRAINS.filter((x) => x === b || f.brains.includes(x)) })}>
                  <span className="bench-brain-dot" data-brain={b} /> {BRAIN_LABEL[b]} <span className="bench-muted">{BRAIN_DOMAIN[b]}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
        <label><span>Client profile <em>the brains read this before the first message of every conversation</em></span>
          <textarea rows={7} maxLength={8000} value={f.profile} onChange={(e) => setF({ ...f, profile: e.target.value })} placeholder={"Legal form and seat, group size (staff, turnover), what the product does and for whom, licences held, funding raised, where the customers are."} />
        </label>
        {err && <div className="bench-alert"><p>{err}</p></div>}
        <div className="flex gap-2">
          <button className="bench-btn" disabled={saving}>{saving ? "Saving…" : initial ? "Save changes" : "Create mandate"}</button>
          <button type="button" className="bench-btn bench-btn--ghost" onClick={onCancel}>Cancel</button>
        </div>
        <p className="bench-panel-foot">Stored on this laptop only (~/Mandate-backups/bench), never in the repo.</p>
      </form>
    </section>
  );
}

type MandateData = {
  mandate: BenchMandate; rollup: Rollup; streams: Record<string, Rollup>; conversations: ConversationSummary[];
  setup: { conversation: string; running: boolean; proposal: SetupProposal | null; error: string | null; summary: string } | null;
  actions: ActionView[];
  this_week: ActionView[];
  synthesis: { conversation: string; state: "queued" | "running" | "done" | "none"; place?: number; error?: string } | null;
  groundwork: Record<string, { conversation: string; state: "queued" | "running" | "done" | "none"; place?: number; error?: string }>;
};

export function MandateOverview({ id, ws, onOpenConversation, onOpenWorkstream, onNewConversation, onEdit, refreshKey }: {
  id: string; ws?: string; onOpenConversation: (id: string) => void; onOpenWorkstream: (ws: string | null) => void;
  onNewConversation: (brain: Brain, ws?: string) => void; onEdit: (m: BenchMandate) => void; refreshKey: number;
}) {
  const [data, setData] = useState<MandateData | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = useCallback(() => {
    api<MandateData>(`/api/bench/mandates?id=${id}`).then(setData).catch((e) => setErr((e as Error).message));
  }, [id]);
  useEffect(() => { load(); }, [load, refreshKey]);
  // while the setup is being drafted, look again every few seconds
  const drafting = !!data?.setup?.running;
  const working = [...Object.values(data?.groundwork ?? {}), ...(data?.synthesis ? [data.synthesis] : [])].some((g) => g.state === "queued" || g.state === "running");
  useEffect(() => { if (!drafting && !working) return; const t = setInterval(load, drafting ? 4000 : 15000); return () => clearInterval(t); }, [drafting, working, load]);
  if (err) return <section className="bench-page"><div className="bench-alert"><p>{err}</p></div></section>;
  if (!data) return <section className="bench-page"><div className="bench-skel h-24" /><div className="bench-skel mt-6 h-64" /></section>;
  const { mandate: m, conversations } = data;
  const streams = m.workstreams ?? [];
  const current = ws ? streams.find((w) => w.id === ws) : undefined;
  if (ws && current) return <WorkstreamPage m={m} w={current} data={data} onBack={() => onOpenWorkstream(null)} onOpenConversation={onOpenConversation} onNew={(b) => onNewConversation(b, current.id)} onChanged={load} />;

  const general = conversations.filter((c) => c.id !== m.synthesis && (!c.workstream_id || !streams.some((w) => w.id === c.workstream_id)));
  const lead = m.brains[0] ?? "wincent";
  const streamTitle = (sid: string | null) => streams.find((w) => w.id === sid)?.title ?? "General";
  const noGroundwork = streams.filter((w) => w.status === "active" && !data.groundwork[w.id]);
  async function startGroundwork() { await api("/api/bench/mandates/groundwork", { json: { id: m.id } }); load(); }
  return (
    <section className="bench-page bench-mandate">
      <header className="bench-mandate__head">
        <p className="bench-eyebrow">Mandate{m.markets.length > 0 && <> · {m.markets.join(" · ")}</>} <StatusPill status={m.status} /></p>
        <h1 className="bench-page__title">{m.client}</h1>
        {(m.charter?.objectives || m.brief) && <p className="bench-mandate__brief">{m.charter?.objectives || m.brief}</p>}
        <div className="bench-mandate__actions">
          {streams.length > 0 && m.brains.map((b) => <button key={b} className="bench-link" onClick={() => onNewConversation(b)}>General conversation with {BRAIN_LABEL[b]}</button>)}
          <button className="bench-link" onClick={() => onEdit(m)}>Edit</button>
        </div>
      </header>

      {data.synthesis && (data.synthesis.state === "queued" || data.synthesis.state === "running") && (
        <p className="bench-note">{data.synthesis.state === "running" ? "Wincent is turning the workstreams' groundwork into this week's list…" : "When the groundwork is done, Wincent turns it into one list for this week."}</p>
      )}
      {data.this_week.length > 0
        ? <ReadyForYou title="This week" mandateId={m.id} actions={data.this_week} onChanged={load} onOpenConversation={onOpenConversation} />
        : <ReadyForYou mandateId={m.id} actions={data.actions} streamTitle={streamTitle} onChanged={load} onOpenConversation={onOpenConversation} />}
      {streams.length > 0 && (data.setup?.proposal?.questions.length ?? 0) > 0 && (data.this_week.length > 0 ? (
        // once this week's list exists, the founder brief carries these: kept, folded
        <details className="bench-mandate__fold">
          <summary>The setup&apos;s open questions · {data.setup!.proposal!.questions.length} <span className="bench-muted">now asked in the founder brief</span></summary>
          <ol className="bench-setup__qs">{data.setup!.proposal!.questions.map((q, i) => <li key={i}>{q}</li>)}</ol>
          <button className="bench-link" onClick={() => onOpenConversation(data.setup!.conversation)}>Answer in the setup conversation</button>
        </details>
      ) : (
        <div className="bench-mandate__asks">
          <p className="bench-eyebrow">{BRAIN_LABEL[lead]} needs from you before work starts</p>
          <ol>{data.setup!.proposal!.questions.map((q, i) => <li key={i}>{q}</li>)}</ol>
          <button className="bench-btn bench-btn--small" onClick={() => onOpenConversation(data.setup!.conversation)}>Answer in the setup conversation</button>
        </div>
      ))}

      {noGroundwork.length > 0 && (
        <div className="bench-mandate__asks">
          <p className="bench-eyebrow">Groundwork not started</p>
          <p className="text-[14px]">{noGroundwork.length} {noGroundwork.length === 1 ? "workstream has" : "workstreams have"} no groundwork yet. The brains research each one (who decides down to the unit, the route, the political side, the media) and draft the actions for you.</p>
          <button className="bench-btn bench-btn--small mt-3" onClick={() => void startGroundwork()}>Start the groundwork</button>
        </div>
      )}

      {streams.length === 0 ? <SetupCard m={m} setup={data.setup} onChanged={load} onOpenConversation={onOpenConversation} /> : (
        <div className="bench-mandate__block">
          <p className="bench-eyebrow">Workstreams</p>
          <div className="bench-ws-grid">
            {streams.map((w) => {
              const r = data.streams[w.id];
              const n = conversations.filter((c) => c.workstream_id === w.id).length;
              const next = w.deliverables.filter((d) => d.due).sort((a, b) => (a.due ?? "").localeCompare(b.due ?? ""))[0];
              const gw = data.groundwork[w.id];
              const ready = data.actions.filter((a) => a.workstream === w.id && (!a.state || a.state.status === "ready")).length;
              return (
                <button key={w.id} type="button" className="bench-ws-card" data-status={w.status} onClick={() => onOpenWorkstream(w.id)}>
                  <span className="mb-chain__kind">{BRAIN_LABEL[w.brain]}{w.status !== "active" ? ` · ${w.status}` : ""}</span>
                  <span className="bench-ws-card__title">{w.title}</span>
                  <span className="bench-ws-card__goal">{w.goal.length > 150 ? `${w.goal.slice(0, 149)}…` : w.goal}</span>
                  <span className="bench-ws-card__foot">
                    {ready > 0 && <b className="bench-ws-card__ask">{ready} ready for you</b>}
                    {gw?.state === "running" && <b className="bench-ws-card__gw">groundwork running…</b>}
                    {gw?.state === "queued" && <span className="bench-ws-card__gw">groundwork queued{gw.place ? ` (#${gw.place})` : ""}</span>}
                    {gw?.state === "done" && gw.error && <span className="bench-ws-card__gw">groundwork stopped: {gw.error.slice(0, 60)}</span>}
                    {r?.questions.length ? <b className="bench-ws-card__ask">{r.questions.length} questions for you</b> : null}
                    <span>{n} {n === 1 ? "conversation" : "conversations"}</span>
                    {next && <span>next due {next.due}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {general.length > 0 && (
        <div className="bench-mandate__block">
          <p className="bench-eyebrow">{streams.length ? "General conversations" : "Conversations"}</p>
          <ul className="bench-mandate__list">
            {general.map((c) => (
              <li key={c.id} className="bench-mandate__row">
                <button className="bench-conv-row" onClick={() => onOpenConversation(c.id)}>
                  <span className="bench-brain-dot" data-brain={isBrainAgent(c.agent) ? c.brain : "interviewer"} />
                  <span className="min-w-0 flex-1 truncate">{c.title}</span>
                  {c.running && <span className="bench-live">working</span>}
                  <span className="bench-muted">{when(c.updated_at)}</span>
                </button>
                {streams.length > 0 && (
                  <select aria-label="Move to a workstream" className="bench-mandate__move" value="" onChange={async (e) => {
                    await api("/api/bench/mandates", { method: "PATCH", json: { id: m.id, moveConversation: c.id, toWorkstream: e.target.value } }); load();
                  }}>
                    <option value="">Move to…</option>
                    {streams.map((w) => <option key={w.id} value={w.id}>{w.title}</option>)}
                  </select>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {streams.length === 0 && general.length === 0 && !data.setup && (
        <p className="bench-mandate__alt">Or skip the setup: <button className="bench-link" onClick={() => onNewConversation(lead)}>start a conversation with {BRAIN_LABEL[lead]}</button>.</p>
      )}

      {streams.length > 0 && <FilesPanel mandateId={m.id} />}

      {m.charter && (
        <details className="bench-mandate__fold">
          <summary>Charter <span className="bench-muted">from the proposal and the contract</span></summary>
          <CharterView c={m.charter} />
        </details>
      )}
      <details className="bench-mandate__fold">
        <summary>Client profile{m.profile ? "" : " · empty"} <span className="bench-muted">what the brains read first</span></summary>
        {m.profile ? <p className="bench-mandate__profile">{m.profile}</p>
          : <p className="bench-panel-empty"><button className="bench-link" onClick={() => onEdit(m)}>Add a profile</button>: the brains then skip the questions it answers.</p>}
      </details>
    </section>
  );
}

function CharterView({ c }: { c: Charter }) {
  const row = (label: string, v?: string) => (v ? <p className="bench-charter__row"><b>{label}</b> {v}</p> : null);
  return (
    <div className="bench-charter">
      {row("Objectives", c.objectives)}{row("Scope", c.scope)}{row("Out of scope", c.out_of_scope)}{row("Red lines", c.red_lines)}{row("Term", c.term)}
      {c.deliverables.length > 0 && <div className="bench-charter__row"><b>Deliverables</b><ul>{c.deliverables.map((d, i) => <li key={i}>{d.what}{d.due ? ` · due ${d.due}` : ""}</li>)}</ul></div>}
    </div>
  );
}

function Quotes({ from }: { from: Quote[] }) {
  if (!from.length) return <p className="bench-quote bench-quote--none">No sentence from the documents given.</p>;
  const missing = from.filter((q) => !q.found).length;
  // folded to one line; open by itself when a quote is not in the files (that is what needs checking)
  return (
    <details className="bench-quotes" open={missing > 0 || undefined}>
      <summary data-found={missing ? "no" : "yes"}>{from.length} {from.length === 1 ? "sentence" : "sentences"} from the documents · {missing ? `${missing} NOT found: check` : "all found"}</summary>
      {from.map((q, i) => (
        <p key={i} className="bench-quote" data-found={q.found ? "yes" : "no"}>“{q.quote}” <span>{q.file} · {q.found ? "found" : "NOT found in the files"}</span></p>
      ))}
    </details>
  );
}

/** Step one of a mandate: the proposal and the contract in, a drafted charter and workstreams out, approved by the owner. */
function SetupCard({ m, setup, onChanged, onOpenConversation }: { m: BenchMandate; setup: MandateData["setup"]; onChanged: () => void; onOpenConversation: (id: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [nFiles, setNFiles] = useState(0);
  async function draft() {
    setBusy(true); setErr(null);
    try {
      const res = await fetch("/api/bench/chat", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ agent: m.brains[0] ?? "wincent", mandateId: m.id, kind: "setup", title: `Mandate setup: ${m.client}`, message: SETUP_PROMPT }) });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? `The app answered ${res.status}.`);
      void res.body?.cancel(); // the turn runs on the server; the page looks again until it is done
      setTimeout(onChanged, 1500);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  return (
    <div className="bench-setup">
      <p className="bench-eyebrow">Set up this mandate</p>
      {setup?.proposal && !setup.running ? <SetupReview m={m} setup={setup} onApplied={onChanged} onRedo={() => void draft()} onOpenConversation={onOpenConversation} /> : (
        <>
          <ol className="bench-setup__steps">
            <li><b>Add the proposal and the contract</b> (and anything else that defines the job). They stay on this Mac.</li>
            <li><b>Draft the setup.</b> {BRAIN_LABEL[m.brains[0] ?? "wincent"]} reads them and proposes the charter, the workstreams and the questions for you, each tied to the sentence it comes from.</li>
            <li><b>Review and apply.</b> Nothing is set until you approve it.</li>
          </ol>
          <FilesPanel mandateId={m.id} onCount={setNFiles} />
          {setup?.running ? (
            <p className="bench-note">{BRAIN_LABEL[m.brains[0] ?? "wincent"]} is reading the documents and drafting the setup… <button className="bench-link" onClick={() => onOpenConversation(setup.conversation)}>watch</button></p>
          ) : (
            <>
              {setup?.error && <div className="bench-alert"><p>The last draft could not be read: {setup.error}</p></div>}
              {setup && !setup.proposal && !setup.error && setup.summary && <div className="bench-alert"><p>The last draft came back without a setup block. <button className="bench-link" onClick={() => onOpenConversation(setup.conversation)}>Open it</button> or draft again.</p></div>}
              <button className="bench-btn" disabled={busy || nFiles === 0} onClick={() => void draft()}>{busy ? "Starting…" : setup ? "Draft the setup again" : "Draft the setup"}</button>
              {nFiles === 0 && <span className="bench-muted"> add at least one document first</span>}
            </>
          )}
          {err && <div className="bench-alert"><p>{err}</p></div>}
        </>
      )}
    </div>
  );
}

function SetupReview({ m, setup, onApplied, onRedo, onOpenConversation }: { m: BenchMandate; setup: NonNullable<MandateData["setup"]>; onApplied: () => void; onRedo: () => void; onOpenConversation: (id: string) => void }) {
  const p = setup.proposal!;
  const [charter, setCharter] = useState<Charter>(p.charter);
  const [streams, setStreams] = useState(p.workstreams.map((w) => ({ ...w, on: true })));
  const [saving, setSaving] = useState(false);
  const [startWork, setStartWork] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const missing = [...p.charter.from, ...p.workstreams.flatMap((w) => w.from)].filter((q) => !q.found).length;
  async function apply() {
    setSaving(true); setErr(null);
    try {
      await api("/api/bench/mandates", { method: "PATCH", json: {
        id: m.id, charter, workstreams: streams.filter((w) => w.on).map((w) => { const rest: Partial<typeof w> = { ...w }; delete rest.on; return rest; }),
        ...(charter.markets.length ? { markets: charter.markets } : {}), ...(charter.objectives && !m.brief ? { brief: charter.objectives.slice(0, 4000) } : {}),
      } });
      // the brains start the analyst work at once, one workstream at a time
      if (startWork) await api("/api/bench/mandates/groundwork", { json: { id: m.id } });
      onApplied();
    } catch (e) { setErr((e as Error).message); setSaving(false); }
  }
  const field = (k: "objectives" | "scope" | "out_of_scope" | "red_lines", label: string) => (
    <label className="bench-setup__field"><span>{label}</span><textarea rows={2} value={charter[k]} onChange={(e) => setCharter({ ...charter, [k]: e.target.value })} /></label>
  );
  return (
    <div className="bench-setup__review">
      {setup.summary && <div className="bench-setup__summary"><Markdown text={setup.summary} /></div>}
      {missing > 0 && <div className="bench-alert"><p>{missing} quoted {missing === 1 ? "sentence was" : "sentences were"} not found in the files: check those items before applying.</p></div>}

      <h3 className="bench-setup__h">Charter</h3>
      {field("objectives", "Objectives")}{field("scope", "Scope")}{field("out_of_scope", "Out of scope")}{field("red_lines", "Red lines")}
      {charter.deliverables.length > 0 && <div className="bench-setup__field"><span>Deliverables</span><ul>{charter.deliverables.map((d, i) => <li key={i}>{d.what}{d.due ? ` · due ${d.due}` : ""}</li>)}</ul></div>}
      <Quotes from={p.charter.from} />

      <h3 className="bench-setup__h">Workstreams <span className="bench-muted">untick what you do not want</span></h3>
      {streams.map((w, i) => (
        <div key={i} className="bench-setup__ws" data-off={!w.on || undefined}>
          <label className="bench-setup__wshead">
            <input type="checkbox" checked={w.on} onChange={(e) => setStreams(streams.map((x, j) => (j === i ? { ...x, on: e.target.checked } : x)))} />
            <input className="bench-setup__title" value={w.title} onChange={(e) => setStreams(streams.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} />
            <select value={w.brain} onChange={(e) => setStreams(streams.map((x, j) => (j === i ? { ...x, brain: e.target.value as Brain } : x)))}>
              {BRAINS.map((b) => <option key={b} value={b}>{BRAIN_LABEL[b]}</option>)}
            </select>
          </label>
          <textarea rows={2} value={w.goal} onChange={(e) => setStreams(streams.map((x, j) => (j === i ? { ...x, goal: e.target.value } : x)))} />
          {w.deliverables.length > 0 && <ul className="bench-setup__dl">{w.deliverables.map((d, k) => <li key={k}>{d.what}{d.due ? ` · due ${d.due}` : ""}</li>)}</ul>}
          <Quotes from={w.from} />
        </div>
      ))}

      {p.questions.length > 0 && (
        <>
          <h3 className="bench-setup__h">Questions before work starts</h3>
          <ol className="bench-setup__qs">{p.questions.map((q, i) => <li key={i}>{q}</li>)}</ol>
          <button className="bench-link" onClick={() => onOpenConversation(setup.conversation)}>Answer them in the setup conversation</button>
        </>
      )}
      {err && <div className="bench-alert"><p>{err}</p></div>}
      <div className="bench-setup__go">
        <button className="bench-btn" disabled={saving || !streams.some((w) => w.on)} onClick={() => void apply()}>{saving ? "Applying…" : `Apply: ${streams.filter((w) => w.on).length} workstreams`}</button>
        <label className="bench-setup__start"><input type="checkbox" checked={startWork} onChange={(e) => setStartWork(e.target.checked)} /> and start the groundwork on each workstream</label>
        <button className="bench-link" onClick={onRedo}>Draft again</button>
      </div>
    </div>
  );
}

function WorkstreamPage({ m, w, data, onBack, onOpenConversation, onNew, onChanged }: {
  m: BenchMandate; w: Workstream; data: MandateData; onBack: () => void; onOpenConversation: (id: string) => void; onNew: (b: Brain) => void; onChanged: () => void;
}) {
  const convs = data.conversations.filter((c) => c.workstream_id === w.id);
  const r = data.streams[w.id];
  const latest = convs[0];
  const settled = r ? r.decisions.length + r.steps.length + r.flags.length : 0;
  async function setStatus(status: Workstream["status"]) {
    await api("/api/bench/mandates", { method: "PATCH", json: { id: m.id, workstreams: (m.workstreams ?? []).map((x) => (x.id === w.id ? { ...x, status } : x)) } });
    onChanged();
  }
  return (
    <section className="bench-page bench-mandate">
      <header className="bench-mandate__head">
        <p className="bench-eyebrow"><button className="bench-link" onClick={onBack}>{m.client}</button> › Workstream · {BRAIN_LABEL[w.brain]}</p>
        <h1 className="bench-page__title">{w.title}</h1>
        <p className="bench-mandate__brief">{w.goal}</p>
        <div className="bench-mandate__actions">
          {latest ? <button className="bench-btn" onClick={() => onOpenConversation(latest.id)}>Continue with {BRAIN_LABEL[latest.agent]}</button>
            : <button className="bench-btn" onClick={() => onNew(w.brain)}>Start with {BRAIN_LABEL[w.brain]}</button>}
          {latest && <button className="bench-link" onClick={() => onNew(w.brain)}>New conversation</button>}
          <select className="bench-mandate__move" value={w.status} onChange={(e) => void setStatus(e.target.value as Workstream["status"])} aria-label="Status">
            {WORKSTREAM_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </header>

      {data.groundwork[w.id]?.state === "running" && <p className="bench-note">{BRAIN_LABEL[w.brain]} is doing the groundwork now: who decides down to the unit, the route, the political side, the media; the actions land here. <button className="bench-link" onClick={() => onOpenConversation(data.groundwork[w.id].conversation)}>watch</button></p>}
      {data.groundwork[w.id]?.state === "queued" && <p className="bench-note">Groundwork queued{data.groundwork[w.id].place ? ` (#${data.groundwork[w.id].place} in line)` : ""}: the workstreams run one at a time.</p>}
      <ReadyForYou mandateId={m.id} actions={data.actions.filter((a) => a.workstream === w.id)} onChanged={onChanged} onOpenConversation={onOpenConversation} />
      {r && r.questions.length > 0 && (
        <div className="bench-mandate__asks">
          <p className="bench-eyebrow">{BRAIN_LABEL[w.brain]} needs from you</p>
          <ol>{r.questions.map((q, i) => <li key={i}><Markdown text={q.text} /></li>)}</ol>
          <button className="bench-btn bench-btn--small" onClick={() => onOpenConversation(r.questions[0].conversation)}>Answer in the conversation</button>
        </div>
      )}

      {w.deliverables.length > 0 && (
        <div className="bench-mandate__block">
          <p className="bench-eyebrow">Deliverables</p>
          <ul className="bench-mandate__list">{w.deliverables.map((d, i) => <li key={i} className="bench-ws-dl"><span>{d.what}</span>{d.due && <span className="bench-muted">due {d.due}</span>}</li>)}</ul>
        </div>
      )}

      <div className="bench-mandate__block">
        <p className="bench-eyebrow">Conversations</p>
        {convs.length === 0 ? <p className="bench-panel-empty">None yet. {BRAIN_LABEL[w.brain]} starts from the charter, this workstream&apos;s goal and the files.</p> : (
          <ul className="bench-mandate__list">
            {convs.map((c) => (
              <li key={c.id}><button className="bench-conv-row" onClick={() => onOpenConversation(c.id)}>
                <span className="bench-brain-dot" data-brain={c.brain} /><span className="min-w-0 flex-1 truncate">{c.title}</span>
                {c.running && <span className="bench-live">working</span>}<span className="bench-muted">{when(c.updated_at)}</span>
              </button></li>
            ))}
          </ul>
        )}
      </div>

      {r && settled > 0 && (
        <details className="bench-mandate__fold">
          <summary>Where it stands · {r.decisions.length} decided · {r.steps.length} next steps · {r.flags.length} flags</summary>
          <RollupList title="Decisions" items={r.decisions} convTitle={(id) => convs.find((c) => c.id === id)?.title ?? ""} onOpen={onOpenConversation} />
          <RollupList title="Next steps" items={r.steps} convTitle={(id) => convs.find((c) => c.id === id)?.title ?? ""} onOpen={onOpenConversation} />
          <RollupList title="Flags" items={r.flags} convTitle={(id) => convs.find((c) => c.id === id)?.title ?? ""} onOpen={onOpenConversation} />
        </details>
      )}
      <details className="bench-mandate__fold">
        <summary>Where this comes from <span className="bench-muted">the proposal and contract</span></summary>
        <Quotes from={w.from} />
      </details>
    </section>
  );
}

function RollupList({ title, items, empty, convTitle, onOpen }: { title: string; items: LandedItem[]; empty?: string; convTitle: (id: string) => string; onOpen: (id: string) => void }) {
  if (!items.length && !empty) return null;
  return (
    <div className="bench-panel-card">
      <h3 className="bench-eyebrow">{title} <span className="bench-count">{items.length}</span></h3>
      {items.length === 0 ? <p className="bench-panel-empty">{empty}</p> : (
        <ul className="mt-2 space-y-2.5">
          {[...items].reverse().map((it, i) => (
            <li key={i} className="bench-landed-item">
              <Markdown text={it.text} />
              <button className="bench-from" onClick={() => onOpen(it.conversation)}>{convTitle(it.conversation)} · {when(it.at)}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

type MFile = { stored: string; name: string; kind: "upload" | "note"; bytes: number; chars: number; added_at: string };
const size = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

/** The mandate's file room: the client's documents and the owner's notes, read by the brains (owner 7 Dec: "register
 *  them and work on their files"). Drop files anywhere on the card; a note can be pasted (an email, call notes). */
export function FilesPanel({ mandateId, onChanged, onCount }: { mandateId: string; onChanged?: () => void; onCount?: (n: number) => void }) {
  const [files, setFiles] = useState<MFile[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const [note, setNote] = useState<{ title: string; text: string } | null>(null);
  const [view, setView] = useState<{ name: string; text: string } | null>(null);
  const load = useCallback(() => {
    api<{ files: MFile[] }>(`/api/bench/mandates/files?id=${mandateId}`).then((r) => setFiles(r.files)).catch((e) => setErr((e as Error).message));
  }, [mandateId]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (files) onCount?.(files.length); }, [files, onCount]);

  async function upload(list: FileList | File[]) {
    const arr = [...list];
    if (!arr.length) return;
    setBusy(`Reading ${arr.length === 1 ? arr[0].name : `${arr.length} files`}…`); setErr(null);
    const fd = new FormData(); fd.set("id", mandateId); for (const f of arr) fd.append("file", f);
    try {
      const res = await fetch("/api/bench/mandates/files", { method: "POST", body: fd });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ?? `The app answered ${res.status}.`);
      setFiles(j.files); onChanged?.();
    } catch (e) { setErr((e as Error).message); } finally { setBusy(null); }
  }
  async function saveNote() {
    if (!note || note.text.trim().length < 2) return;
    setBusy("Saving the note…"); setErr(null);
    try { const r = await api<{ files: MFile[] }>("/api/bench/mandates/files", { json: { id: mandateId, ...note } }); setFiles(r.files); setNote(null); onChanged?.(); }
    catch (e) { setErr((e as Error).message); } finally { setBusy(null); }
  }
  async function archive(f: MFile) {
    if (!confirm(`Take “${f.name}” off this mandate? It is archived, not destroyed.`)) return;
    try { const r = await api<{ files: MFile[] }>(`/api/bench/mandates/files?id=${mandateId}&stored=${encodeURIComponent(f.stored)}`, { method: "DELETE" }); setFiles(r.files); }
    catch (e) { setErr((e as Error).message); }
  }
  async function open(f: MFile) {
    try { const r = await api<{ text: string }>(`/api/bench/mandates/files?id=${mandateId}&stored=${encodeURIComponent(f.stored)}`); setView({ name: f.name, text: r.text }); }
    catch (e) { setErr((e as Error).message); }
  }

  return (
    <div className="bench-panel-card bench-files" data-drag={drag || undefined}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); void upload(e.dataTransfer.files); }}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="bench-eyebrow">Files <span className="bench-count">{files?.length ?? 0}</span> <span className="bench-muted">read by the brains</span></h3>
        <div className="flex gap-2">
          <label className="bench-btn bench-btn--small">Add files<input type="file" multiple hidden accept=".pdf,.doc,.docx,.rtf,.odt,.pages,.txt,.md,.csv,.tsv,.html,.eml,.json,.xlsx,.pptx,.key"
            onChange={(e) => { if (e.target.files) void upload(e.target.files); e.target.value = ""; }} /></label>
          <button type="button" className="bench-btn bench-btn--small bench-btn--ghost" onClick={() => setNote(note ? null : { title: "", text: "" })}>Add a note</button>
        </div>
      </div>
      {note && (
        <div className="bench-files__note">
          <input placeholder="Title, e.g. Call with the founders, 7 Dec" value={note.title} onChange={(e) => setNote({ ...note, title: e.target.value })} />
          <textarea rows={6} placeholder="Paste an email, call notes, figures, what the client asked for…" value={note.text} onChange={(e) => setNote({ ...note, text: e.target.value })} />
          <div className="flex gap-2"><button type="button" className="bench-btn bench-btn--small" onClick={() => void saveNote()} disabled={!!busy}>Save note</button>
            <button type="button" className="bench-btn bench-btn--small bench-btn--ghost" onClick={() => setNote(null)}>Cancel</button></div>
        </div>
      )}
      {busy && <p className="bench-note">{busy}</p>}
      {err && <div className="bench-alert"><p>{err}</p></div>}
      {files && files.length === 0 && !note && <p className="bench-panel-empty">Drop the deck, a one-pager, the financials or a term sheet here. Wincent reads them before he answers, so he asks less and cites the client&apos;s own figures.</p>}
      {files && files.length > 0 && (
        <ul className="bench-files__list">
          {[...files].reverse().map((f) => (
            <li key={f.stored}>
              <button type="button" className="bench-files__name" onClick={() => void open(f)} disabled={!f.chars} title={f.chars ? "Show the text the brains read" : ""}>
                <span className="bench-files__kind">{f.kind === "note" ? "Note" : (f.name.split(".").pop() ?? "").toUpperCase()}</span>{f.name}
              </button>
              <span className="bench-muted">{f.added_at.slice(0, 10)} · {size(f.bytes)} · {f.chars ? `${Math.round(f.chars / 6).toLocaleString("en-GB")} words read` : <b className="bench-files__warn">no text read: upload a PDF</b>}</span>
              <button type="button" className="bench-link" onClick={() => void archive(f)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      {view && (
        <div className="bench-files__view">
          <div className="flex items-baseline justify-between"><p className="bench-eyebrow">What the brains read · {view.name}</p><button type="button" className="bench-link" onClick={() => setView(null)}>Close</button></div>
          <pre>{view.text || "(no text)"}</pre>
        </div>
      )}
    </div>
  );
}

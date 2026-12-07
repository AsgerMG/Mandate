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

export function MandateOverview({ id, onOpenConversation, onNewConversation, onEdit, refreshKey }: {
  id: string; onOpenConversation: (id: string) => void; onNewConversation: (brain: Brain) => void; onEdit: (m: BenchMandate) => void; refreshKey: number;
}) {
  const [data, setData] = useState<{ mandate: BenchMandate; rollup: Rollup; conversations: ConversationSummary[] } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = useCallback(() => {
    api<{ mandate: BenchMandate; rollup: Rollup; conversations: ConversationSummary[] }>(`/api/bench/mandates?id=${id}`).then(setData).catch((e) => setErr((e as Error).message));
  }, [id]);
  useEffect(() => { load(); }, [load, refreshKey]);
  if (err) return <section className="bench-page"><div className="bench-alert"><p>{err}</p></div></section>;
  if (!data) return <section className="bench-page"><div className="bench-skel h-24" /><div className="bench-skel mt-6 h-64" /></section>;
  const { mandate: m, rollup: r, conversations } = data;
  const convTitle = (cid: string) => conversations.find((c) => c.id === cid)?.title ?? "";
  const lead = m.brains[0] ?? "wincent";
  const latest = conversations[0];
  const asks = r.questions.length ? r.questions : r.question ? [{ text: r.question, conversation: latest?.id ?? "", at: "" }] : [];
  const settled = r.decisions.length + r.steps.length + r.flags.length;
  return (
    <section className="bench-page bench-mandate">
      <header className="bench-mandate__head">
        <p className="bench-eyebrow">Mandate{m.markets.length > 0 && <> · {m.markets.join(" · ")}</>} <StatusPill status={m.status} /></p>
        <h1 className="bench-page__title">{m.client}</h1>
        {m.brief && <p className="bench-mandate__brief">{m.brief}</p>}
        <div className="bench-mandate__actions">
          {latest ? <button className="bench-btn" onClick={() => onOpenConversation(latest.id)}>Continue with {BRAIN_LABEL[latest.agent]}</button>
            : <button className="bench-btn" onClick={() => onNewConversation(lead)}>Start with {BRAIN_LABEL[lead]}</button>}
          {m.brains.map((b) => <button key={b} className="bench-link" onClick={() => onNewConversation(b)}>New conversation with {BRAIN_LABEL[b]}</button>)}
          <button className="bench-link" onClick={() => onEdit(m)}>Edit</button>
        </div>
      </header>

      {asks.length > 0 && (
        <div className="bench-mandate__asks">
          <p className="bench-eyebrow">{BRAIN_LABEL[latest?.agent ?? lead]} needs from you</p>
          <ol>{asks.map((q, i) => <li key={i}><Markdown text={q.text} /></li>)}</ol>
          {asks[0].conversation && <button className="bench-btn bench-btn--small" onClick={() => onOpenConversation(asks[0].conversation)}>Answer in the conversation</button>}
        </div>
      )}

      <div className="bench-mandate__block">
        <p className="bench-eyebrow">Conversations</p>
        {conversations.length === 0 ? <p className="bench-panel-empty">None yet. Start one: it begins from the profile and the files.</p> : (
          <ul className="bench-mandate__list">
            {conversations.map((c) => (
              <li key={c.id}>
                <button className="bench-conv-row" onClick={() => onOpenConversation(c.id)}>
                  <span className="bench-brain-dot" data-brain={isBrainAgent(c.agent) ? c.brain : "interviewer"} />
                  <span className="min-w-0 flex-1 truncate">{c.title}</span>
                  {c.running && <span className="bench-live">working</span>}
                  <span className="bench-muted">{when(c.updated_at)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <FilesPanel mandateId={m.id} />

      {settled > 0 && (
        <details className="bench-mandate__fold">
          <summary>Where it stands · {r.decisions.length} decided · {r.steps.length} next steps · {r.flags.length} flags</summary>
          <RollupList title="Decisions" items={r.decisions} convTitle={convTitle} onOpen={onOpenConversation} />
          <RollupList title="Next steps" items={r.steps} convTitle={convTitle} onOpen={onOpenConversation} />
          <RollupList title="Flags" items={r.flags} convTitle={convTitle} onOpen={onOpenConversation} />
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
export function FilesPanel({ mandateId, onChanged }: { mandateId: string; onChanged?: () => void }) {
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

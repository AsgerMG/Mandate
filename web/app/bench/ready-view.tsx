"use client";
// "Ready for you" (owner 7 Dec: "when I go in, the ground work is done and I operationalise: send this person an
// email, send this brief to the founder, engage with this unit and present them this"). Each action the brains
// drafted, with its ready-to-send text: the owner edits, copies or opens it in Mail, sends it himself, and marks it.
import { useState } from "react";
import type { ActionView } from "@/lib/bench/actions";
import { api } from "./api";

const VERB: Record<ActionView["kind"], string> = { email: "Email", brief: "Brief", meeting: "Meeting", call: "Call", submit: "Submit", prepare: "Prepare" };
const isMailbox = (s?: string) => !!s && /^[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}$/i.test(s.trim());

export function ReadyForYou({ mandateId, actions, streamTitle, onChanged, onOpenConversation, title = "Ready for you" }: {
  mandateId: string; actions: ActionView[]; streamTitle?: (id: string | null) => string; onChanged: () => void; onOpenConversation: (id: string) => void; title?: string;
}) {
  // a hand-off between the brains is the platform's to do, not the owner's (8 Dec)
  const internal = (a: ActionView) => /^(mandate|internal)$/i.test(a.to.institution ?? "") || /^(regina|wincent)\b/i.test(a.to.name ?? "") || /^internal$/i.test(a.to.channel ?? "");
  const mine = actions.filter((a) => !internal(a));
  const theirs = actions.filter(internal);
  const open = mine.filter((a) => !a.state || a.state.status === "ready");
  const handled = mine.filter((a) => a.state && a.state.status !== "ready");
  if (!actions.length) return null;
  return (
    <div className="bench-ready">
      <p className="bench-eyebrow">{title} <span className="bench-count">{open.length}</span></p>
      {open.length === 0 && <p className="bench-panel-empty">Everything drafted so far is handled.</p>}
      <ul className="bench-ready__list">
        {open.map((a) => <ActionCard key={a.key} a={a} mandateId={mandateId} stream={streamTitle?.(a.workstream)} onChanged={onChanged} onOpenConversation={onOpenConversation} />)}
      </ul>
      {theirs.length > 0 && (
        <details className="bench-mandate__fold">
          <summary>Handled by the platform · {theirs.length} hand-offs between Wincent and Regina</summary>
          <ul className="bench-ready__list">{theirs.map((a) => <li key={a.key} className="bench-ready__item"><p className="bench-ready__title">{a.title}</p><p className="bench-ready__why">{a.why}</p></li>)}</ul>
        </details>
      )}
      {handled.length > 0 && (
        <details className="bench-mandate__fold">
          <summary>Handled · {handled.filter((a) => a.state?.status === "sent").length} sent · {handled.filter((a) => a.state?.status === "later").length} later · {handled.filter((a) => a.state?.status === "dropped").length} dropped</summary>
          <ul className="bench-ready__list">
            {handled.map((a) => <ActionCard key={a.key} a={a} mandateId={mandateId} stream={streamTitle?.(a.workstream)} onChanged={onChanged} onOpenConversation={onOpenConversation} />)}
          </ul>
        </details>
      )}
    </div>
  );
}

function ActionCard({ a, mandateId, stream, onChanged, onOpenConversation }: { a: ActionView; mandateId: string; stream?: string; onChanged: () => void; onOpenConversation: (id: string) => void }) {
  const [openDraft, setOpenDraft] = useState(false);
  const [subject, setSubject] = useState(a.state?.subject ?? a.draft.subject ?? "");
  const [body, setBody] = useState(a.state?.body ?? a.draft.body);
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const who = [a.to.name, a.to.role, a.to.unit, a.to.institution].filter(Boolean).join(" · ");
  const edited = body !== a.draft.body || subject !== (a.draft.subject ?? "");
  async function mark(status: "sent" | "later" | "dropped" | "ready") {
    try { await api("/api/bench/mandates", { method: "PATCH", json: { id: mandateId, action: a.key, status, ...(edited ? { body, subject } : {}) } }); onChanged(); }
    catch (e) { setErr((e as Error).message); }
  }
  async function copy() {
    await navigator.clipboard.writeText(subject ? `${subject}\n\n${body}` : body);
    setCopied(true); setTimeout(() => setCopied(false), 1500);
  }
  return (
    <li className="bench-ready__item" data-status={a.state?.status ?? "ready"}>
      <div className="bench-ready__line">
        <span className="bench-ready__kind" data-kind={a.kind}>{VERB[a.kind]}</span>
        <div className="min-w-0 flex-1">
          <p className="bench-ready__title">{a.title}</p>
          {who && <p className="bench-ready__who">{who}</p>}
          <p className="bench-ready__why">{a.why}</p>
          <p className="bench-ready__meta">
            {a.due && <span>due {a.due}</span>}
            {stream && <span>{stream}</span>}
            {a.state && a.state.status !== "ready" && <span className="bench-ready__done">{a.state.status} {a.state.at.slice(0, 10)}</span>}
            <button className="bench-link" onClick={() => onOpenConversation(a.conversation)}>the groundwork behind it</button>
          </p>
        </div>
        <button className="bench-btn bench-btn--small" onClick={() => setOpenDraft(!openDraft)}>{openDraft ? "Close" : "Draft"}</button>
      </div>
      {openDraft && (
        <div className="bench-ready__draft">
          {a.to.channel && <p className="bench-ready__channel">To: {/^https?:\/\//.test(a.to.channel) ? <a href={a.to.channel} target="_blank" rel="noopener noreferrer">{a.to.channel}</a> : a.to.channel}</p>}
          {(a.draft.subject !== undefined || a.kind === "email") && <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />}
          <textarea rows={Math.min(18, Math.max(6, body.split("\n").length + 1))} value={body} onChange={(e) => setBody(e.target.value)} />
          <div className="bench-ready__btns">
            <button className="bench-btn bench-btn--small bench-btn--ghost" onClick={() => void copy()}>{copied ? "Copied" : "Copy"}</button>
            {isMailbox(a.to.channel) && <a className="bench-btn bench-btn--small bench-btn--ghost" href={`mailto:${a.to.channel!.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>Open in Mail</a>}
            {(!a.state || a.state.status === "ready")
              ? <><button className="bench-btn bench-btn--small" onClick={() => void mark("sent")}>I sent it</button>
                  <button className="bench-link" onClick={() => void mark("later")}>Later</button>
                  <button className="bench-link" onClick={() => void mark("dropped")}>Drop</button></>
              : <button className="bench-link" onClick={() => void mark("ready")}>Back to ready</button>}
          </div>
          {a.sources.length > 0 && <p className="bench-ready__src">Sources: {a.sources.map((s, i) => /^https?:\/\//.test(s) ? <a key={i} href={s} target="_blank" rel="noopener noreferrer">{new URL(s).hostname.replace(/^www\./, "")}</a> : <span key={i}>{s}</span>)}</p>}
          {err && <div className="bench-alert"><p>{err}</p></div>}
        </div>
      )}
    </li>
  );
}

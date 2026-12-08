// The bench's work queue: turns that run unattended, one at a time (the groundwork after a mandate's setup). One at
// a time keeps the owner's Claude plan inside its usage limits and leaves room for his own conversations. The queue
// is a file in the bench folder, so a restarted dev server picks up where it stopped (pump() is called on every
// mandate read). Server only.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { atomicWrite, dataRoot, getConversation, nowIso, updateConversation } from "./store";
import { isRunning, startTurn, TurnBusy } from "./turns";
import { synthesisPrompt } from "./synthesis";

export type QueueItem = { conversation: string; message: string; added_at: string; started_at?: string; done_at?: string; error?: string;
  /** the process running it: only that process can tell whether its turn is still alive */
  pid?: number;
  /** stopped by the plan's usage limit: run again after this time */
  retry_after?: string; tries?: number;
  /** build the message when the item starts (it reads work finished after it was queued) */
  build?: { kind: "synthesis"; mandate: string } };

const alive = (pid?: number) => { if (!pid) return false; try { process.kill(pid, 0); return true; } catch { return false; } };

const file = () => path.join(dataRoot(), "queue.json");
export function readQueue(): QueueItem[] {
  if (!existsSync(file())) return [];
  try { return JSON.parse(readFileSync(file(), "utf8")) as QueueItem[]; } catch { return []; }
}
const write = (q: QueueItem[]) => atomicWrite(file(), JSON.stringify(q, null, 2));

export function enqueue(conversation: string, message: string, build?: QueueItem["build"]): void {
  const q = readQueue();
  if (q.some((x) => x.conversation === conversation && !x.done_at)) return;
  q.push({ conversation, message, added_at: nowIso(), ...(build ? { build } : {}) });
  write(q);
  pump();
}

/** Start the next queued turn when none of the queue's turns is running. */
export function pump(): void {
  const q = readQueue();
  const active = q.find((x) => x.started_at && !x.done_at);
  if (active) {
    if (isRunning(active.conversation)) return;
    // another live process owns it (the dev server, when this is a script): never take it over (7 Dec: a script
    // that pumped the queue restarted a running turn in itself)
    if (active.pid !== process.pid && alive(active.pid)) return;
    // started, its process gone, never finished: the server restarted mid-turn; run it again
    active.started_at = undefined; active.pid = undefined;
  }
  const now = Date.now();
  const next = q.find((x) => !x.started_at && !x.done_at && (!x.retry_after || Date.parse(x.retry_after) <= now) && getConversation(x.conversation));
  if (!next) {
    // only items waiting for the usage limit to reset: look again when the first one is due
    const wait = q.filter((x) => !x.done_at && x.retry_after).map((x) => Date.parse(x.retry_after!)).sort((a, b) => a - b)[0];
    if (wait) later(wait - now);
  }
  if (!next) { write(q); return; }
  next.started_at = nowIso();
  next.pid = process.pid;
  if (next.build?.kind === "synthesis") next.message = synthesisPrompt(next.build.mandate);
  write(q);
  try {
    startTurn(next.conversation, next.message, {
      onDone: (error) => {
        const now = readQueue();
        const it = now.find((x) => x.conversation === next.conversation && !x.done_at);
        if (it && error && isLimit(error) && (it.tries ?? 0) < 6) {
          // the plan's usage limit (7 Dec: three groundwork runs failed on it and were never retried): wait, retry
          it.started_at = undefined; it.pid = undefined; it.tries = (it.tries ?? 0) + 1;
          it.retry_after = new Date(Date.now() + retryDelay(error)).toISOString();
          write(now); dropFailed(it.conversation, it.message); pump(); return;
        }
        if (it) { it.done_at = nowIso(); if (error) it.error = error; write(now); }
        pump();
      },
    });
  } catch (e) {
    const now = readQueue();
    const it = now.find((x) => x.conversation === next.conversation && !x.done_at);
    if (it) { if (e instanceof TurnBusy) it.started_at = undefined; else { it.done_at = nowIso(); it.error = (e as Error).message; } write(now); }
  }
}

export const isLimit = (e: string) => /hit your .{0,20}limit|usage limit|rate.?limit|limit .{0,10}resets/i.test(e);

/** How long to wait: until the stated reset ("resets 7:40pm"), else 30 minutes; never less than 5 minutes. */
export function retryDelay(error: string, now = new Date()): number {
  const m = error.match(/resets\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (m) {
    let h = Number(m[1]) % 12; if ((m[3] ?? "").toLowerCase() === "pm") h += 12; if (!m[3] && Number(m[1]) === 12) h = 12;
    const at = new Date(now); at.setHours(h, Number(m[2] ?? 0), 0, 0);
    if (at.getTime() <= now.getTime()) at.setDate(at.getDate() + 1);
    return Math.max(5 * 60_000, at.getTime() - now.getTime() + 2 * 60_000);
  }
  return 30 * 60_000;
}

/** Take the failed exchange off the conversation before it runs again (same message, an agent reply that failed). */
function dropFailed(conversation: string, message: string): void {
  updateConversation(conversation, (c) => {
    const [q, a] = c.messages.slice(-2);
    if (q?.role === "client" && q.text === message && a?.role === "agent" && (a.error || a.interrupted)) c.messages.splice(-2, 2);
  });
}

const G = globalThis as unknown as { __benchQueueTimer?: ReturnType<typeof setTimeout> };
function later(ms: number): void {
  if (G.__benchQueueTimer) clearTimeout(G.__benchQueueTimer);
  G.__benchQueueTimer = setTimeout(() => { G.__benchQueueTimer = undefined; pump(); }, Math.max(1000, Math.min(ms, 6 * 3600_000)));
}

/** Put failed items back in the queue (a usage-limit failure from before retries existed). */
export function requeueFailed(match: (it: QueueItem) => boolean): number {
  const q = readQueue();
  let n = 0;
  for (const it of q) if (it.done_at && it.error && match(it)) { it.done_at = undefined; it.error = undefined; it.started_at = undefined; it.pid = undefined; n++; dropFailed(it.conversation, it.message); }
  write(q);
  return n;
}

/** Where a conversation stands in the queue: queued (with its place), running, done, or not queued. */
export function queueState(conversation: string): { state: "queued" | "running" | "done" | "none"; place?: number; error?: string } {
  const q = readQueue();
  const it = [...q].reverse().find((x) => x.conversation === conversation);
  if (!it) return { state: "none" };
  if (it.done_at) return { state: "done", ...(it.error ? { error: it.error } : {}) };
  if (it.started_at) return { state: "running" };
  if (it.retry_after) return { state: "queued", place: 0, error: `waiting for the plan's usage limit to reset (${it.retry_after.slice(11, 16)} UTC)` };
  return { state: "queued", place: q.filter((x) => !x.started_at && !x.done_at).findIndex((x) => x === it) + 1 };
}

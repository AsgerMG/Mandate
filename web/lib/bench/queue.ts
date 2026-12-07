// The bench's work queue: turns that run unattended, one at a time (the groundwork after a mandate's setup). One at
// a time keeps the owner's Claude plan inside its usage limits and leaves room for his own conversations. The queue
// is a file in the bench folder, so a restarted dev server picks up where it stopped (pump() is called on every
// mandate read). Server only.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { atomicWrite, dataRoot, getConversation, nowIso } from "./store";
import { isRunning, startTurn, TurnBusy } from "./turns";

export type QueueItem = { conversation: string; message: string; added_at: string; started_at?: string; done_at?: string; error?: string;
  /** the process running it: only that process can tell whether its turn is still alive */
  pid?: number };

const alive = (pid?: number) => { if (!pid) return false; try { process.kill(pid, 0); return true; } catch { return false; } };

const file = () => path.join(dataRoot(), "queue.json");
export function readQueue(): QueueItem[] {
  if (!existsSync(file())) return [];
  try { return JSON.parse(readFileSync(file(), "utf8")) as QueueItem[]; } catch { return []; }
}
const write = (q: QueueItem[]) => atomicWrite(file(), JSON.stringify(q, null, 2));

export function enqueue(conversation: string, message: string): void {
  const q = readQueue();
  if (q.some((x) => x.conversation === conversation && !x.done_at)) return;
  q.push({ conversation, message, added_at: nowIso() });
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
  const next = q.find((x) => !x.started_at && !x.done_at && getConversation(x.conversation));
  if (!next) { write(q); return; }
  next.started_at = nowIso();
  next.pid = process.pid;
  write(q);
  try {
    startTurn(next.conversation, next.message, {
      onDone: (error) => {
        const now = readQueue();
        const it = now.find((x) => x.conversation === next.conversation && !x.done_at);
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

/** Where a conversation stands in the queue: queued (with its place), running, done, or not queued. */
export function queueState(conversation: string): { state: "queued" | "running" | "done" | "none"; place?: number; error?: string } {
  const q = readQueue();
  const it = [...q].reverse().find((x) => x.conversation === conversation);
  if (!it) return { state: "none" };
  if (it.done_at) return { state: "done", ...(it.error ? { error: it.error } : {}) };
  if (it.started_at) return { state: "running" };
  return { state: "queued", place: q.filter((x) => !x.started_at && !x.done_at).findIndex((x) => x === it) + 1 };
}

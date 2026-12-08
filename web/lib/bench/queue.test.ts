import { mkdtempSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./turns", () => ({ isRunning: () => false, startTurn: vi.fn(), TurnBusy: class extends Error {} }));
vi.mock("./store", async () => {
  const fs = await import("node:fs");
  return { dataRoot: () => process.env.MANDATE_BENCH_DATA!, nowIso: () => new Date().toISOString(), getConversation: () => ({ id: "c" }), updateConversation: () => null,
    atomicWrite: (f: string, c: string) => fs.writeFileSync(f, c) };
});
import { isLimit, pump, readQueue, retryDelay } from "./queue";
import { startTurn } from "./turns";

beforeEach(() => { process.env.MANDATE_BENCH_DATA = mkdtempSync(path.join(os.tmpdir(), "queue-")); vi.mocked(startTurn).mockClear(); });
const seed = (items: unknown[]) => writeFileSync(path.join(process.env.MANDATE_BENCH_DATA!, "queue.json"), JSON.stringify(items));

describe("queue", () => {
  it("never takes over a turn another live process is running", () => {
    seed([{ conversation: "c-1", message: "m", added_at: "", started_at: "x", pid: process.ppid }, { conversation: "c-2", message: "m", added_at: "" }]);
    pump();
    expect(startTurn).not.toHaveBeenCalled();
  });
  it("re-runs a turn whose process is gone, and records who runs it", () => {
    seed([{ conversation: "c-1", message: "m", added_at: "", started_at: "x", pid: 999999 }]);
    pump();
    expect(startTurn).toHaveBeenCalledTimes(1);
    expect(readQueue()[0].pid).toBe(process.pid);
  });
  it("reads the reset time of a usage-limit error", () => {
    const now = new Date(2026, 11, 7, 16, 0);
    expect(isLimit("You've hit your 5-hour limit · resets 7:40pm (Europe/Paris)")).toBe(true);
    expect(retryDelay("You've hit your 5-hour limit · resets 7:40pm", now)).toBe((3 * 60 + 42) * 60_000);
    expect(retryDelay("You've hit your limit", now)).toBe(30 * 60_000);
  });
});

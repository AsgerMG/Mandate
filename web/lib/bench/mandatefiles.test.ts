import { mkdtempSync, existsSync, readdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { addNote, addUpload, archiveFile, filesContext, filesDir, listFiles, safeName } from "./mandatefiles";
import { mandateContext } from "./turns";
import type { BenchMandate, Rollup } from "./model";

beforeEach(() => { process.env.MANDATE_BENCH_DATA = mkdtempSync(path.join(os.tmpdir(), "mfiles-")); });

describe("mandate files", () => {
  it("keeps an upload with a text copy the brain can read, and lists it", () => {
    const f = addUpload("m-test-1", "Pitch deck (v3).txt", Buffer.from("Cenotian raises EUR 1.5M seed."));
    expect(f.chars).toBeGreaterThan(10);
    expect(listFiles("m-test-1")).toHaveLength(1);
    expect(filesContext("m-test-1")).toContain(path.join(filesDir("m-test-1"), `${f.stored}.txt`));
  });
  it("flags a file it cannot read instead of pretending", () => {
    addUpload("m-test-2", "model.xlsx", Buffer.from([1, 2, 3]));
    expect(filesContext("m-test-2")).toMatch(/no text could be read/);
  });
  it("saves notes and archives, never destroys", () => {
    const n = addNote("m-test-3", "Call with founders", "They want non-dilutive money before the seed closes.");
    expect(archiveFile("m-test-3", n.stored)).toBe(true);
    expect(listFiles("m-test-3")).toHaveLength(0);
    expect(readdirSync(path.join(filesDir("m-test-3"), "_archive")).length).toBe(2);
    expect(existsSync(path.join(filesDir("m-test-3"), n.stored))).toBe(false);
  });
  it("makes names safe on disk", () => {
    expect(safeName("../../etc/Pässwörd deck.pdf")).toMatch(/^[a-z0-9]+-Passwor?d_deck\.pdf$/);
  });
});

describe("mandate context", () => {
  it("carries the files and what earlier conversations settled", () => {
    const m = { id: "m-x", client: "Bending Words", brief: "Raise public funds", markets: ["DE"], profile: "", brains: ["wincent"] } as unknown as BenchMandate;
    const earlier = { decisions: [{ text: "Lead with EXIST", conversation: "c1", at: "" }], steps: [], flags: [], watches: [], question: null, sources: [], last_activity: null } as unknown as Rollup;
    const ctx = mandateContext(m, { files: "Client files: - deck", earlier });
    expect(ctx).toContain("Bending Words");
    expect(ctx).toContain("Client files: - deck");
    expect(ctx).toContain("Lead with EXIST");
    expect(ctx).toMatch(/never invent what the client decided/);
  });
});

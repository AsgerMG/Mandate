// A mandate's file room (owner 7 Dec: "onboard the mandates I am running right now ... register them and work on
// their files"). The client's documents (deck, one-pager, financials, term sheets) and the owner's notes, stored
// with the mandate OUTSIDE the repo (~/Mandate-backups/bench/mandates/<id>.files/, private to the user), each
// with a plain-text copy the brains read. Archive, never delete: a removed file moves to _archive/.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { atomicWrite, dataRoot, nowIso } from "./store";

export type MandateFile = {
  stored: string;          // the file's name on disk
  name: string;            // as uploaded, or the note's title
  kind: "upload" | "note";
  bytes: number;
  chars: number;           // of the text copy; 0 = no text could be read
  added_at: string;
};

export const MAX_UPLOAD = 25 * 1024 * 1024;
const TEXTUTIL = new Set([".doc", ".docx", ".rtf", ".odt", ".pages", ".html", ".htm", ".webarchive"]);
const PLAIN = new Set([".txt", ".md", ".csv", ".tsv", ".json", ".eml"]);

export const filesDir = (mandateId: string) => path.join(dataRoot(), "mandates", `${mandateId}.files`);
const manifestPath = (id: string) => path.join(filesDir(id), "manifest.json");
const ensure = (id: string) => { mkdirSync(filesDir(id), { recursive: true, mode: 0o700 }); return filesDir(id); };
export const textPath = (id: string, f: MandateFile) => path.join(filesDir(id), `${f.stored}.txt`);

export function listFiles(id: string): MandateFile[] {
  const p = manifestPath(id);
  if (!existsSync(p)) return [];
  try { return JSON.parse(readFileSync(p, "utf8")) as MandateFile[]; } catch { return []; }
}
const saveManifest = (id: string, files: MandateFile[]) => atomicWrite(manifestPath(id), JSON.stringify(files, null, 2));

/** A file name safe on disk: letters, digits, dot, dash, underscore; a time prefix keeps it unique. */
export function safeName(name: string): string {
  const base = path.basename(name).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9._-]+/g, "_").replace(/^[._]+/, "").slice(-120);
  return `${Date.now().toString(36)}-${base || "file"}`;
}

/** The text of a document, as far as the Mac's own tools can read it ("" when they cannot). */
export function extractText(file: string): string {
  const ext = path.extname(file).toLowerCase();
  try {
    if (ext === ".pdf") return execFileSync("pdftotext", ["-layout", "-q", file, "-"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 60_000 });
    if (TEXTUTIL.has(ext)) return execFileSync("textutil", ["-convert", "txt", "-stdout", file], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 60_000 });
    if (PLAIN.has(ext)) return readFileSync(file, "utf8");
  } catch { /* unreadable: kept, flagged with 0 chars */ }
  return "";
}

export function addUpload(id: string, name: string, data: Buffer): MandateFile {
  if (data.length > MAX_UPLOAD) throw new Error(`files up to ${MAX_UPLOAD / 1024 / 1024} MB`);
  const dir = ensure(id);
  const stored = safeName(name);
  const abs = path.join(dir, stored);
  writeFileSync(abs, data, { mode: 0o600 });
  const text = extractText(abs).replace(/\n{4,}/g, "\n\n\n");
  const f: MandateFile = { stored, name: path.basename(name).slice(0, 200), kind: "upload", bytes: data.length, chars: text.trim().length, added_at: nowIso() };
  if (f.chars) atomicWrite(textPath(id, f), text);
  saveManifest(id, [...listFiles(id), f]);
  return f;
}

export function addNote(id: string, title: string, text: string): MandateFile {
  ensure(id);
  const t = title.trim().slice(0, 160) || "Note";
  const stored = safeName(`${t}.md`);
  const body = `# ${t}\n\n${text.trim()}\n`;
  atomicWrite(path.join(filesDir(id), stored), body);
  const f: MandateFile = { stored, name: t, kind: "note", bytes: Buffer.byteLength(body), chars: body.length, added_at: nowIso() };
  atomicWrite(textPath(id, f), body);
  saveManifest(id, [...listFiles(id), f]);
  return f;
}

/** Take a file off the mandate: moved to _archive/, never destroyed. */
export function archiveFile(id: string, stored: string): boolean {
  const files = listFiles(id);
  const f = files.find((x) => x.stored === stored);
  if (!f) return false;
  const arch = path.join(ensure(id), "_archive");
  mkdirSync(arch, { recursive: true, mode: 0o700 });
  for (const p of [path.join(filesDir(id), f.stored), textPath(id, f)]) if (existsSync(p)) renameSync(p, path.join(arch, path.basename(p)));
  saveManifest(id, files.filter((x) => x !== f));
  return true;
}

/** The lines the brain reads about the client's files: where each text copy is, so it can Read it. */
export function filesContext(id: string, files: MandateFile[] = listFiles(id), heading = "Client files (read the ones that bear on the question before answering; cite a fact from one as [file: <name>]):"): string {
  if (!files.length) return "";
  return [heading, ...files.map((f) => f.chars
    ? `- ${f.name} (${f.kind === "note" ? "owner's note" : "uploaded"} ${f.added_at.slice(0, 10)}): ${textPath(id, f)}`
    : `- ${f.name} (uploaded ${f.added_at.slice(0, 10)}): no text could be read from it; ask the owner for a PDF or the key figures`)].join("\n");
}

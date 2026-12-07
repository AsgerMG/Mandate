// LOCAL-ONLY (lib/bench/guard.ts). A mandate's file room (lib/bench/mandatefiles.ts): GET lists the files (or, with
// &stored=, returns one file's text copy); POST adds uploads (multipart: id, file...) or a note (JSON: id, title,
// text); DELETE archives one (never destroyed). Stored outside the repo, private to the user.
import { readFileSync, existsSync } from "node:fs";
import { fail, guard, json, readJson } from "@/lib/bench/guard";
import { isId } from "@/lib/bench/model";
import { getMandate, nowIso, saveMandate } from "@/lib/bench/store";
import { addNote, addUpload, archiveFile, listFiles, MAX_UPLOAD, textPath } from "@/lib/bench/mandatefiles";

export const dynamic = "force-dynamic";

const touch = (id: string) => { const m = getMandate(id); if (m) saveMandate({ ...m, updated_at: nowIso() }); };

export async function GET(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  const u = new URL(req.url);
  const id = u.searchParams.get("id") ?? "";
  if (!isId(id) || !getMandate(id)) return fail("no such mandate", 404);
  const stored = u.searchParams.get("stored");
  if (stored) {
    const f = listFiles(id).find((x) => x.stored === stored);
    if (!f) return fail("no such file", 404);
    const p = textPath(id, f);
    return json({ file: f, text: existsSync(p) ? readFileSync(p, "utf8").slice(0, 200_000) : "" });
  }
  return json({ files: listFiles(id) });
}

export async function POST(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  if ((req.headers.get("content-type") ?? "").includes("multipart/form-data")) {
    const form = await req.formData();
    const id = String(form.get("id") ?? "");
    if (!isId(id) || !getMandate(id)) return fail("no such mandate", 404);
    const added = [];
    for (const v of form.getAll("file")) {
      if (typeof v === "string") continue;
      if (v.size > MAX_UPLOAD) return fail(`${v.name} is over ${MAX_UPLOAD / 1024 / 1024} MB`);
      added.push(addUpload(id, v.name, Buffer.from(await v.arrayBuffer())));
    }
    if (!added.length) return fail("no file in the upload");
    touch(id);
    return json({ added, files: listFiles(id) }, 201);
  }
  const body = await readJson(req, 300_000);
  const id = String(body?.id ?? "");
  if (!isId(id) || !getMandate(id)) return fail("no such mandate", 404);
  const text = typeof body?.text === "string" ? body.text : "";
  if (text.trim().length < 2) return fail("the note is empty");
  if (text.length > 200_000) return fail("a note up to 200,000 characters");
  const f = addNote(id, typeof body?.title === "string" ? body.title : "", text);
  touch(id);
  return json({ added: [f], files: listFiles(id) }, 201);
}

export async function DELETE(req: Request): Promise<Response> {
  const blocked = guard(req);
  if (blocked) return blocked;
  const u = new URL(req.url);
  const id = u.searchParams.get("id") ?? "";
  if (!isId(id) || !getMandate(id)) return fail("no such mandate", 404);
  if (!archiveFile(id, u.searchParams.get("stored") ?? "")) return fail("no such file", 404);
  touch(id);
  return json({ files: listFiles(id) });
}

import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/server/db";

const types: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const match = /^[a-f0-9-]+\.(jpg|png|webp)$/.exec(file);
  if (!match) return new Response("Not found", { status: 404 });
  try {
    return new Response(new Uint8Array(await readFile(path.join(UPLOAD_DIR, file))), {
      headers: { "Content-Type": types[match[1]], "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

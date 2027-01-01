// Uploads every photo in the folders given to Convex and records its web address in src/lib/productImages.json.
// Run: node --env-file=.env.local scripts/upload-images.mjs <folder> [folder...]
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { ConvexHttpClient } from "convex/browser";
import { makeFunctionReference } from "convex/server";

const folders = process.argv.slice(2);
const { CONVEX_URL, CONVEX_DEPLOY_KEY } = process.env;
if (!folders.length || !CONVEX_URL || !CONVEX_DEPLOY_KEY) throw new Error("Give a folder, and set CONVEX_URL and CONVEX_DEPLOY_KEY.");

const client = new ConvexHttpClient(CONVEX_URL);
client.setAdminAuth(CONVEX_DEPLOY_KEY);
const mutation = (name, args) => client.mutation(makeFunctionReference(name), args);

const types = { ".webp": "image/webp", ".jpg": "image/jpeg" };

for (const folder of folders)
  for (const file of await readdir(folder)) {
    const type = types[path.extname(file)];
    if (!type) continue;
    const res = await fetch(await mutation("images:uploadUrl", {}), {
      method: "POST",
      headers: { "Content-Type": type },
      body: await readFile(path.join(folder, file)),
    });
    if (!res.ok) throw new Error(`${file}: upload failed (${res.status})`);
    const { storageId } = await res.json();
    await mutation("images:save", { name: path.parse(file).name, storageId });
  }

const urls = await client.query(makeFunctionReference("images:urls"), {});
const sorted = Object.fromEntries(Object.entries(urls).sort());
await writeFile("src/lib/productImages.json", JSON.stringify(sorted, null, 2) + "\n");
console.log(`${Object.keys(sorted).length} photos stored in Convex`);

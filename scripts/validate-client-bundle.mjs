import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";

const dist = resolve("dist");
const manifest = JSON.parse(readFileSync(resolve(dist, ".vite/manifest.json"), "utf8"));
const entry = Object.entries(manifest).find(([, chunk]) => chunk.isEntry && chunk.src === "index.html");
assert(entry, "Missing portfolio client entry");
const visited = new Set();
const initial = new Set();
function visit(key) {
  if (visited.has(key)) return;
  const chunk = manifest[key];
  assert(chunk, `Missing static chunk: ${key}`);
  visited.add(key);
  if (chunk.file.endsWith(".js")) initial.add(chunk.file);
  for (const importKey of chunk.imports ?? []) visit(importKey);
}
visit(entry[0]);
const gzipBytes = (files) => [...files].reduce((total, file) => {
  const asset = resolve(dist, file);
  assert(asset.startsWith(dist + sep), "Unexpected asset path");
  return total + gzipSync(readFileSync(asset)).length;
}, 0);
const initialBytes = gzipBytes(initial);
const totalBytes = gzipBytes(new Set(Object.values(manifest)
  .map((chunk) => chunk.file).filter((file) => file.endsWith(".js"))));
console.log(`Client JavaScript gzip: ${initialBytes} initial / ${totalBytes} total bytes`);
assert(initialBytes <= 145_000, "Initial JavaScript exceeds the 145,000-byte gzip regression budget");

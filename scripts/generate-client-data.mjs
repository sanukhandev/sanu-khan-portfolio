import { mkdir, readFile, writeFile } from "node:fs/promises";
import { clientMetadata, homeCards, routeIndex } from "../.seo-cache/client-data/client-data-source.js";

const output = new URL("../src/data/.client-generated/", import.meta.url);
await mkdir(output, { recursive: true });
const files = {
  "route-index": routeIndex,
  "home-cards": homeCards,
  ...Object.fromEntries(Object.entries(clientMetadata).map(([group, entries]) => [`seo-${group}`, entries]))
};
for (const [name, data] of Object.entries(files)) {
  const url = new URL(`${name}.json`, output);
  const content = JSON.stringify(data) + "\n";
  const previous = await readFile(url, "utf8").catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return "";
  });
  if (previous !== content) await writeFile(url, content);
}
console.log("[client-data] Generated route keys, homepage cards and browser metadata");

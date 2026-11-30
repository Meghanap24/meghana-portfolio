// Copies the Devicon SVGs referenced in src/data.ts from node_modules into public/devicon (MIT licensed).
import { readFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { dirname } from "node:path";

const data = readFileSync("src/data.ts", "utf8");
const names = [...data.matchAll(/"([a-z0-9]+)\/(\1-[a-z-]+)"/g)].map((m) => m[0].slice(1, -1));
let ok = 0;
for (const n of new Set(names)) {
  const from = `node_modules/devicon/icons/${n}.svg`;
  const to = `public/devicon/${n}.svg`;
  if (!existsSync(from)) { console.warn(`[icons] missing in devicon package: ${n}`); continue; }
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  ok++;
}
console.log(`[icons] copied ${ok}/${new Set(names).size} icons`);

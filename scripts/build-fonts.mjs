#!/usr/bin/env node
/**
 * Builds the self-hosted Chinese subsets used by the site.
 * Re-run `pnpm fonts` after changing any copy in src/, index.html or README.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const outDir = join(root, "src/assets/fonts");
mkdirSync(outDir, { recursive: true });

const extensions = new Set([".tsx", ".ts", ".html", ".css", ".md"]);
const chars = new Set();

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry.startsWith(".")) continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path);
    else if (extensions.has(entry.slice(entry.lastIndexOf(".")))) {
      for (const char of readFileSync(path, "utf8")) chars.add(char);
    }
  }
}

walk(join(root, "src"));
for (const char of readFileSync(join(root, "index.html"), "utf8")) chars.add(char);

for (let code = 0x20; code <= 0x7e; code += 1) chars.add(String.fromCodePoint(code));
for (const char of "·—…“”‘’「」『』《》〈〉【】、，。；：！？（）≥≤×÷±°•→←↑↓✦◆◇▸▹●○")
  chars.add(char);

const text = [...chars].join("");
const charsetFile = "/tmp/agent-sprite-forge-charset.txt";
writeFileSync(charsetFile, text);

const faces = [
  { family: "sans", weight: 400, file: "NotoSansCJK-Regular.ttc" },
  { family: "sans", weight: 700, file: "NotoSansCJK-Bold.ttc" },
  { family: "sans", weight: 900, file: "NotoSansCJK-Black.ttc" },
  { family: "serif", weight: 900, file: "NotoSerifCJK-Black.ttc" },
];

for (const face of faces) {
  const source = `/usr/share/fonts/opentype/noto/${face.file}`;
  const target = join(outDir, `forge-${face.family}-sc-${face.weight}.woff2`);
  execFileSync("pyftsubset", [
    source,
    "--font-number=2",
    `--text-file=${charsetFile}`,
    "--flavor=woff2",
    "--layout-features=*",
    "--no-hinting",
    "--desubroutinize",
    `--output-file=${target}`,
  ]);
  console.log(
    `forge-${face.family}-sc-${face.weight}.woff2`,
    `${Math.round(statSync(target).size / 1024)} KB`,
  );
}

console.log(`charset: ${chars.size} characters`);

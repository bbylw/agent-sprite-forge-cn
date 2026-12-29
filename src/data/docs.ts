import { manual } from "./manual";
import type { Block, DocGroupSeed, DocSeed } from "./types";

export const EDITION = "v1.1.3";
export const SYNCED = "2026-12-29";

export type DocEntry = DocSeed & {
  group: string;
  order: number;
};

export type DocGroup = DocGroupSeed & {
  docs: DocEntry[];
};

const GROUP_DEFS: DocGroupSeed[] = [
  {
    id: "start",
    label: "起步",
    latin: "START",
    summary: "先弄清它替你做什么，再用四条命令点亮锻炉。",
    slugs: ["why", "install", "which-ai"],
  },
  {
    id: "forge",
    label: "锻打",
    latin: "FORGE",
    summary: "从一句话到动作、会转的物件、八向行走与真像素。",
    slugs: ["pipeline", "painted-motion", "solid-forms", "eight-ways", "pixel-styles"],
  },
  {
    id: "world",
    label: "世界",
    latin: "WORLD",
    summary: "把地面、遮挡、碰撞与光组合成可玩的世界。",
    slugs: ["maps", "playable-games"],
  },
  {
    id: "reference",
    label: "参考",
    latin: "REFERENCE",
    summary: "路由与密钥、工具清单、提示词、已知限制与版本记录。",
    slugs: ["routes-keys", "skills-tools", "prompts", "limits", "releases"],
  },
];

const seeds: Record<string, DocSeed> = Object.fromEntries(manual.map((doc) => [doc.slug, doc]));

let order = 0;
export const docGroups: DocGroup[] = GROUP_DEFS.map((group) => ({
  ...group,
  docs: group.slugs.map((slug) => {
    const seed = seeds[slug];
    if (!seed) throw new Error(`Missing manual chapter: ${slug}`);
    order += 1;
    return { ...seed, group: group.id, order };
  }),
}));

export const allDocs: DocEntry[] = docGroups.flatMap((group) => group.docs);

export const groupOf = (doc: DocEntry): DocGroup =>
  docGroups.find((group) => group.id === doc.group) ?? docGroups[0];

export function getDoc(slug: string): DocEntry | undefined {
  return allDocs.find((doc) => doc.slug === slug);
}

export function getNeighbors(doc: DocEntry): { prev?: DocEntry; next?: DocEntry } {
  const index = allDocs.findIndex((item) => item.slug === doc.slug);
  return { prev: allDocs[index - 1], next: allDocs[index + 1] };
}

export type Heading = { id: string; text: string };

export function headingId(index: number): string {
  return `s-${index}`;
}

export function getToc(doc: DocEntry): Heading[] {
  const result: Heading[] = [];
  doc.blocks.forEach((block, index) => {
    if (block.t === "h") result.push({ id: headingId(index), text: block.text });
  });
  return result;
}

const stripInline = (value: string) =>
  value
    .replace(/`/g, "")
    .replace(/\*\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

function blockToText(block: Block): string {
  switch (block.t) {
    case "p":
      return stripInline(block.text);
    case "h":
      return stripInline(block.text);
    case "list":
      return block.items.map(stripInline).join(" ");
    case "table":
      return [block.head.join(" "), ...block.rows.map((row) => row.join(" "))].join(" ");
    case "code":
      return `${block.title ?? ""} ${block.code}`;
    case "note":
      return `${block.title ?? ""} ${stripInline(block.text)}`;
    case "figure":
      return `${block.alt} ${stripInline(block.caption ?? "")}`;
    case "steps":
      return block.items.map((item) => `${item.title} ${stripInline(item.text)}`).join(" ");
    case "stats":
      return block.items.map(([k, v]) => `${k} ${v}`).join(" ");
    case "cards":
      return block.items.map((item) => `${item.title} ${stripInline(item.text)}`).join(" ");
    case "quote":
      return `${stripInline(block.text)} ${block.cite ?? ""}`;
    default:
      return "";
  }
}

type SearchIndexItem = {
  doc: DocEntry;
  title: string;
  body: string;
  full: string;
};

const searchIndex: SearchIndexItem[] = allDocs.map((doc) => {
  const body = doc.blocks.map(blockToText).join(" ");
  return {
    doc,
    title: [doc.title, doc.latin, doc.lede].join(" ").toLowerCase(),
    body: body.toLowerCase(),
    full: body,
  };
});

export type SearchHit = {
  doc: DocEntry;
  snippet: string;
};

function makeSnippet(full: string, index: number): string {
  if (index < 0) return full.slice(0, 96) + (full.length > 96 ? "…" : "");
  const start = Math.max(0, index - 28);
  const end = Math.min(full.length, start + 92);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < full.length ? "…" : "";
  return `${prefix}${full.slice(start, end).trim()}${suffix}`;
}

export function searchDocs(query: string, limit = 10): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const scored: { doc: DocEntry; score: number; snippet: string }[] = [];

  for (const item of searchIndex) {
    let score = 0;
    let firstIndex = -1;
    for (const term of terms) {
      const titleHit = item.title.includes(term);
      const bodyHit = item.body.includes(term);
      if (!titleHit && !bodyHit) {
        score = -1;
        break;
      }
      if (titleHit) score += 8;
      if (bodyHit) {
        score += 2;
        if (firstIndex < 0) firstIndex = item.body.indexOf(term);
      }
    }
    if (score <= 0) continue;
    scored.push({
      doc: item.doc,
      score,
      snippet: makeSnippet(item.full, firstIndex),
    });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.doc.order - b.doc.order)
    .slice(0, limit)
    .map(({ doc, snippet }) => ({ doc, snippet }));
}

export const totalMinutes = allDocs.reduce((sum, doc) => sum + doc.minutes, 0);

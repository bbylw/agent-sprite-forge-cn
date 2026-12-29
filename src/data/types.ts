export type CodeLang = "shell" | "json" | "python" | "text" | "markdown" | "html" | "ts";

export type Tone = "note" | "warn" | "good";

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "list"; items: string[]; ordered?: boolean }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  | { t: "code"; lang?: CodeLang; code: string; title?: string; caption?: string }
  | { t: "note"; tone?: Tone; title?: string; text: string }
  | {
      t: "figure";
      src: string;
      alt: string;
      caption?: string;
      video?: string;
      fit?: "cover" | "contain";
      ratio?: "wide" | "frame" | "quad" | "strip" | "square";
      mat?: "dark" | "paper";
    }
  | { t: "steps"; items: { title: string; text: string; meta?: string }[] }
  | { t: "stats"; items: [string, string][] }
  | { t: "cards"; items: { title: string; text: string; meta?: string }[] }
  | { t: "quote"; text: string; cite?: string };

export type DocSeed = {
  slug: string;
  title: string;
  latin: string;
  minutes: number;
  lede: string;
  blocks: Block[];
};

export type DocGroupSeed = {
  id: string;
  label: string;
  latin: string;
  summary: string;
  slugs: string[];
};

import { useEffect, useRef, useState } from "react";
import { prefetchDocs } from "../../App";
import { installTabs } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { copyText } from "../../lib/copy";
import { Link } from "../../lib/router";
import { CopyCommand } from "../CopyCommand";
import { CheckIcon, CopyIcon, SparkIcon, TerminalIcon } from "../ui/Icons";
import { SectionHead } from "./SectionHead";

const FIRST_PROMPT =
  "Use $generate2dsprite to make a master still of Aria, a young swordswoman hero: short dark hair, a teal hooded cloak, a long red scarf and one steel sword. Side view, facing right, HD.";

const REQS: [string, string][] = [
  ["Python", "3.10+"],
  ["ffmpeg", "5.1+（视频）"],
  ["Blender", "4.2+（HD-2D / 真深度）"],
  ["浏览器", "Chrome / Edge"],
  ["pixelfx", "可选 · Node 18+"],
];

const INSTALL_TAB_IDS = installTabs.map((item) => `install-tab-${item.id}`);

function PromptCopy() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await copyText(FIRST_PROMPT);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="start__promptbar">
      <span>改掉名字、种族和武器，就是你的第一张母图。</span>
      <button type="button" className="start__copybtn" onClick={handleCopy}>
        {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
        <span aria-live="polite">{copied ? "已复制" : "复制提示词"}</span>
      </button>
    </div>
  );
}

function CopyAllButton({ commands, label }: { commands: string[]; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setCopied(false);
    if (timer.current) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  }, [label]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const handleCopyAll = async () => {
    try {
      await copyText(commands.join("\n"));
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className="start__copyall"
      onClick={handleCopyAll}
      aria-label={copied ? `已复制 ${label} 全部命令` : `复制 ${label} 全部命令`}
    >
      {copied ? <CheckIcon size={13} /> : <TerminalIcon size={13} />}
      <span aria-live="polite">{copied ? "已复制" : "复制全部"}</span>
    </button>
  );
}

export function QuickStart() {
  const [tabId, setTabId] = useState(installTabs[0].id);
  const tab = installTabs.find((item) => item.id === tabId) ?? installTabs[0];

  return (
    <section className="sec sec--start" id="install" aria-labelledby="install-title">
      <div className="container">
        <SectionHead
          no="06"
          latin="LIGHT THE FORGE"
          title={
            <span id="install-title">
              四条命令，
              <br />
              开始<em>锻造</em>。
            </span>
          }
          lede="选你正在用的 AI 宿主，把技能装进它最熟悉的目录。不需要 API key；需要更强的动作时，再接上视频路线。"
        />

        <div className="start" data-reveal>
          <div className="start__left">
            <div className="start__prompt">
              <div className="start__prompthead">
                <span className="mono-label">FIRST PROMPT · 可以直接抄</span>
                <span className="start__prompttag">ONE SENTENCE · EN</span>
              </div>
              <blockquote>{FIRST_PROMPT}</blockquote>
              <PromptCopy />
            </div>

            <div className="start__req">
              <h3>开炉前，先看工具架</h3>
              <dl>
                {REQS.map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                主要验证环境为 Windows 11 · RTX 4090 · Python 3.13。工具交付的是 PNG、sprite
                sheet、引擎导出与单文件 HTML，不是 Godot / Unity 工程；手、脸和武器仍需人眼过一遍。
              </p>
            </div>
          </div>

          <div className="start__right">
            <div className="start__tabs" role="tablist" aria-label="选择 AI 宿主">
              {installTabs.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`install-tab-${item.id}`}
                  aria-selected={item.id === tabId}
                  aria-controls="install-panel"
                  tabIndex={item.id === tabId ? 0 : -1}
                  className={item.id === tabId ? "is-active" : ""}
                  onClick={() => setTabId(item.id)}
                  onKeyDown={(event) =>
                    handleRovingKeyDown(
                      event,
                      index,
                      installTabs.length,
                      (next) => setTabId(installTabs[next].id),
                      INSTALL_TAB_IDS,
                      "horizontal",
                    )
                  }
                >
                  <strong>{item.label}</strong>
                  <small>{item.latin}</small>
                </button>
              ))}
            </div>

            <div
              className="start__panel"
              id="install-panel"
              role="tabpanel"
              aria-labelledby={`install-tab-${tab.id}`}
              key={tab.id}
            >
              <div className="start__panelhead">
                <p className="start__tabnote">{tab.note}</p>
                <CopyAllButton commands={tab.commands.map((cmd) => cmd.code)} label={tab.label} />
              </div>
              <ol className="start__cmds">
                {tab.commands.map((cmd, index) => (
                  <li key={cmd.label}>
                    <span className="start__cmdno">0{index + 1}</span>
                    <CopyCommand label={cmd.label} code={cmd.code} />
                  </li>
                ))}
              </ol>
              <p className="start__tip">
                <SparkIcon size={14} />
                <span>{tab.tip}</span>
              </p>
            </div>

            <div className="start__cta">
              <Link
                to="/docs/install"
                className="btn btn--ember"
                onMouseEnter={prefetchDocs}
                onFocus={prefetchDocs}
              >
                完整安装手册
              </Link>
              <Link
                to="/docs/prompts"
                className="btn btn--ghost"
                onMouseEnter={prefetchDocs}
                onFocus={prefetchDocs}
              >
                复制更多提示词
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

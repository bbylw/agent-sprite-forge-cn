import { useEffect, useRef, useState } from "react";
import { headingId } from "../../data/docs";
import type { Block, CodeLang } from "../../data/types";
import { copyText } from "../../lib/copy";
import { renderInline } from "../../lib/inline";
import { media } from "../../lib/media";
import { scrollToElement } from "../../lib/router";
import { CodeBlock, type CodeLang as UiLang } from "../CodeBlock";
import { ForgeMedia } from "../landing/ForgeMedia";
import { CheckIcon, CloseIcon } from "../ui/Icons";

const LANG_MAP: Record<CodeLang, UiLang> = {
  shell: "shell",
  json: "json",
  python: "python",
  text: "text",
  markdown: "md",
  html: "html",
  ts: "ts",
};

function DocTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  return (
    <div className="doc-tableblock">
      <div className="doc-tablewrap" tabIndex={0} role="region" aria-label="表格，可横向滚动">
        <table className="doc-table">
          <thead>
            <tr>
              {head.map((cell, index) => (
                <th key={index} scope="col">
                  {renderInline(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{renderInline(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption ? <p className="doc-tablecap">{renderInline(caption)}</p> : null}
    </div>
  );
}

const TONE_LABEL: Record<NonNullable<Extract<Block, { t: "note" }>["tone"]>, string> = {
  note: "NOTE",
  warn: "CAUTION",
  good: "CHECK",
};

type LightboxState = {
  src: string;
  alt: string;
  caption?: string;
  mat: "dark" | "paper";
  figNo: string;
  trigger: HTMLButtonElement | null;
};

function FigureLightbox({ item, onClose }: { item: LightboxState; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 20);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="dlightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`放大查看：${item.alt}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={`dlightbox__panel dlightbox__panel--${item.mat}`}>
        <div className="dlightbox__bar">
          <span className="mono-label">FIG. {item.figNo}</span>
          <button
            ref={closeRef}
            type="button"
            className="dlightbox__close"
            onClick={onClose}
            aria-label="关闭预览"
          >
            <CloseIcon size={16} />
            <span>关闭预览</span>
          </button>
        </div>
        <div className="dlightbox__stage">
          <img src={media(item.src)} alt={item.alt} draggable={false} />
        </div>
        {item.caption ? <p className="dlightbox__cap">{renderInline(item.caption)}</p> : null}
      </div>
    </div>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const handleHeadingLink = async (id: string) => {
    scrollToElement(id);
    try {
      await copyText(window.location.href);
      setCopiedId(id);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  const closeLightbox = () => {
    const trigger = lightbox?.trigger ?? null;
    setLightbox(null);
    window.setTimeout(() => trigger?.focus({ preventScroll: true }), 0);
  };

  let hIndex = 0;
  let figIndex = 0;

  return (
    <>
      {blocks.map((block, index) => {
        switch (block.t) {
          case "p":
            return (
              <p key={index} className="doc-p">
                {renderInline(block.text)}
              </p>
            );
          case "h": {
            hIndex += 1;
            const id = headingId(index);
            const copied = copiedId === id;
            return (
              <h2 key={index} id={id} className="doc-h">
                <span className="doc-h__no" aria-hidden="true">
                  {String(hIndex).padStart(2, "0")}
                </span>
                <span className="doc-h__text">{block.text}</span>
                <a
                  className={`doc-anchor ${copied ? "is-copied" : ""}`}
                  href={`#${id}`}
                  aria-label={copied ? `已复制链接：${block.text}` : `本节链接：${block.text}`}
                  title={copied ? "已复制链接" : "本节链接"}
                  onClick={(event) => {
                    event.preventDefault();
                    void handleHeadingLink(id);
                  }}
                >
                  {copied ? <CheckIcon size={16} /> : "#"}
                  <span className="sr-only" aria-live="polite">
                    {copied ? "已复制链接" : ""}
                  </span>
                </a>
              </h2>
            );
          }
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag key={index} className={`doc-list ${block.ordered ? "doc-list--ordered" : ""}`}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </Tag>
            );
          }
          case "table":
            return (
              <DocTable key={index} head={block.head} rows={block.rows} caption={block.caption} />
            );
          case "code":
            return (
              <div key={index} className="doc-code">
                <CodeBlock
                  code={block.code}
                  lang={LANG_MAP[block.lang ?? "text"]}
                  label={block.title ?? "CODE"}
                />
                {block.caption ? (
                  <p className="doc-codecap">{renderInline(block.caption)}</p>
                ) : null}
              </div>
            );
          case "note": {
            const tone = block.tone ?? "note";
            return (
              <aside key={index} className={`doc-note doc-note--${tone}`}>
                <span className="doc-note__tag">{TONE_LABEL[tone]}</span>
                <div className="doc-note__body">
                  {block.title ? <strong>{block.title}</strong> : null}
                  <p>{renderInline(block.text)}</p>
                </div>
              </aside>
            );
          }
          case "figure": {
            figIndex += 1;
            const figNo = String(figIndex).padStart(2, "0");
            const isVideo = Boolean(block.video);
            const mat = block.mat ?? "dark";
            const asset = isVideo
              ? { kind: "video" as const, src: block.video!, poster: block.src }
              : { kind: "image" as const, src: block.src };
            return (
              <figure
                key={index}
                className={`dfigure dfigure--${block.ratio ?? "wide"}`}
                data-mat={mat}
              >
                <div className="dfigure__frame">
                  {isVideo ? (
                    <ForgeMedia asset={asset} alt={block.alt} fit={block.fit ?? "cover"} />
                  ) : (
                    <button
                      type="button"
                      className="dfigure__zoombtn"
                      aria-label={`放大查看：${block.alt}`}
                      onClick={(event) =>
                        setLightbox({
                          src: block.src,
                          alt: block.alt,
                          caption: block.caption,
                          mat,
                          figNo,
                          trigger: event.currentTarget,
                        })
                      }
                    >
                      <ForgeMedia asset={asset} alt={block.alt} fit={block.fit ?? "cover"} />
                      <span className="dfigure__zoomhint" aria-hidden="true">
                        放大查看
                      </span>
                    </button>
                  )}
                  <i className="corner corner--tl" aria-hidden="true" />
                  <i className="corner corner--tr" aria-hidden="true" />
                  <i className="corner corner--bl" aria-hidden="true" />
                  <i className="corner corner--br" aria-hidden="true" />
                </div>
                {block.caption ? (
                  <figcaption>
                    <span className="dfigure__mark" aria-hidden="true">
                      FIG. {figNo}
                    </span>
                    <span>{renderInline(block.caption)}</span>
                  </figcaption>
                ) : null}
              </figure>
            );
          }
          case "steps":
            return (
              <ol key={index} className="doc-steps">
                {block.items.map((item, stepIndex) => (
                  <li key={stepIndex}>
                    <span className="doc-steps__no" aria-hidden="true">
                      {String(stepIndex + 1).padStart(2, "0")}
                    </span>
                    <div className="doc-steps__main">
                      <div className="doc-steps__head">
                        <h3>{item.title}</h3>
                        {item.meta ? <span className="doc-steps__meta">{item.meta}</span> : null}
                      </div>
                      <p>{renderInline(item.text)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            );
          case "stats":
            return (
              <dl key={index} className="doc-stats">
                {block.items.map(([value, label]) => (
                  <div key={label}>
                    <dt>{value}</dt>
                    <dd>{renderInline(label)}</dd>
                  </div>
                ))}
              </dl>
            );
          case "cards":
            return (
              <div key={index} className="doc-cards">
                {block.items.map((item, cardIndex) => (
                  <article key={cardIndex} className="doc-card">
                    {item.meta ? <span className="doc-card__meta">{item.meta}</span> : null}
                    <h3>{item.title}</h3>
                    <p>{renderInline(item.text)}</p>
                  </article>
                ))}
              </div>
            );
          case "quote":
            return (
              <blockquote key={index} className="doc-quote">
                <p>{renderInline(block.text)}</p>
                {block.cite ? <cite>{block.cite}</cite> : null}
              </blockquote>
            );
          default:
            return null;
        }
      })}
      {lightbox ? <FigureLightbox item={lightbox} onClose={closeLightbox} /> : null}
    </>
  );
}

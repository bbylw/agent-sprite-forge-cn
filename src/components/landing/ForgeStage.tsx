import { useEffect, useRef, useState } from "react";
import { stageDemos } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { copyText } from "../../lib/copy";
import { GridIcon, PauseIcon, PlayIcon } from "../ui/Icons";
import { ForgeMedia } from "./ForgeMedia";

const TAB_IDS = stageDemos.map((item) => `stage-tab-${item.id}`);

export function ForgeStage() {
  const [active, setActive] = useState(0);
  const [grid, setGrid] = useState(false);
  const [paused, setPaused] = useState(false);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const timer = useRef<number | null>(null);
  const demo = stageDemos[active] ?? stageDemos[0];
  const totalLabel = String(stageDemos.length).padStart(2, "0");

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const selectDemo = (index: number) => {
    setActive(index);
    setPaused(false);
    setCopiedColor(null);
  };

  const handleCopyColor = async (color: string) => {
    try {
      await copyText(color);
      setCopiedColor(color);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopiedColor(null), 1500);
    } catch {
      setCopiedColor(null);
    }
  };

  return (
    <>
      <div className="hero__stage-coords" aria-hidden="true">
        <span>{demo.sizes}</span>
        <span>
          SHEET {demo.no} / {totalLabel}
        </span>
      </div>
      <div className={`fstage ${grid ? "is-grid" : ""}`}>
        <div className="fstage__bar">
          <span className="fstage__live">
            <i aria-hidden="true" />
            LIVE FORGE
          </span>
          <span className="fstage__sheet">
            SHEET {demo.no} / {totalLabel}
          </span>
          <div className="fstage__controls">
            {demo.media.kind === "video" ? (
              <button
                type="button"
                className={`fstage__gridbtn fstage__playbtn ${paused ? "is-on" : ""}`}
                onClick={() => setPaused((value) => !value)}
                aria-pressed={paused}
                aria-label={paused ? "继续播放" : "暂停播放"}
                title={paused ? "继续播放" : "暂停播放"}
              >
                {paused ? <PlayIcon size={12} /> : <PauseIcon size={12} />}
                <span>{paused ? "继续播放" : "暂停播放"}</span>
              </button>
            ) : null}
            <button
              type="button"
              className={`fstage__gridbtn ${grid ? "is-on" : ""}`}
              onClick={() => setGrid((value) => !value)}
              aria-pressed={grid}
              aria-label="像素网格"
              title="像素网格"
            >
              <GridIcon size={14} />
              <span>像素网格</span>
            </button>
          </div>
        </div>

        <div
          className="fstage__screen"
          id="forge-stage-screen"
          role="tabpanel"
          aria-labelledby={`stage-tab-${demo.id}`}
        >
          <ForgeMedia
            asset={demo.media}
            alt={`${demo.name}：${demo.caption}`}
            priority
            paused={paused}
            className="fstage__media"
          />
          <span className="fstage__tag">{demo.tag}</span>
          <span className="fstage__latin">{demo.latin}</span>
          {grid ? <div className="fstage__grid" aria-hidden="true" /> : null}
          <i className="corner corner--tl" aria-hidden="true" />
          <i className="corner corner--tr" aria-hidden="true" />
          <i className="corner corner--bl" aria-hidden="true" />
          <i className="corner corner--br" aria-hidden="true" />
        </div>

        <div className="fstage__tabs" role="tablist" aria-label="选择实机片段">
          {stageDemos.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`stage-tab-${item.id}`}
              aria-selected={index === active}
              aria-controls="forge-stage-screen"
              tabIndex={index === active ? 0 : -1}
              className={index === active ? "is-active" : ""}
              onClick={() => selectDemo(index)}
              onKeyDown={(event) =>
                handleRovingKeyDown(
                  event,
                  index,
                  stageDemos.length,
                  selectDemo,
                  TAB_IDS,
                  "horizontal",
                )
              }
            >
              <span>{item.no}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div className="fstage__readout">
          <dl className="fstage__specs">
            {demo.specs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="fstage__palettewrap">
            <div className="fstage__palette" aria-label="该画面提取的主色，点击复制色值">
              {demo.palette.map((color, index) => (
                <button
                  key={`${demo.id}-${color}-${index}`}
                  type="button"
                  style={{ background: color }}
                  title={`点击复制色值 ${color}`}
                  aria-label={`点击复制色值 ${color}`}
                  className={copiedColor === color ? "is-copied" : ""}
                  onClick={() => void handleCopyColor(color)}
                />
              ))}
            </div>
            <span className="fstage__swatch-toast" aria-live="polite">
              {copiedColor ? `已复制色值 ${copiedColor}` : ""}
            </span>
          </div>
        </div>
        <p className="fstage__caption">{demo.caption}</p>
      </div>
    </>
  );
}

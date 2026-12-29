import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { stageDemos } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { copyText } from "../../lib/copy";
import { GridIcon, PauseIcon, PlayIcon, SearchIcon } from "../ui/Icons";
import { ForgeMedia } from "./ForgeMedia";

const TAB_IDS = stageDemos.map((item) => `stage-tab-${item.id}`);
const SAMPLE_SIZE = 29;
const SAMPLE_HALF = Math.floor(SAMPLE_SIZE / 2);
const LOUPE_SIZE = 116;

type LoupeState = {
  left: number;
  top: number;
  px: number;
  py: number;
  hex: string;
};

function toHex(r: number, g: number, b: number) {
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase()}`;
}

function pad3(value: number) {
  return String(Math.max(0, Math.round(value))).padStart(3, "0");
}

export function ForgeStage() {
  const [active, setActive] = useState(0);
  const [grid, setGrid] = useState(false);
  const [paused, setPaused] = useState(false);
  const [loupeEnabled, setLoupeEnabled] = useState(false);
  const [loupe, setLoupe] = useState<LoupeState | null>(null);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const timer = useRef<number | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const mediaNodeRef = useRef<HTMLImageElement | HTMLVideoElement | null>(null);
  const loupeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sampleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const demo = stageDemos[active] ?? stageDemos[0];
  const totalLabel = String(stageDemos.length).padStart(2, "0");
  const isImage = demo.media.kind === "image";
  const loupeActive = isImage || loupeEnabled || paused;

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const handleMediaNode = useCallback((node: HTMLImageElement | HTMLVideoElement | null) => {
    mediaNodeRef.current = node;
  }, []);

  const selectDemo = (index: number) => {
    setActive(index);
    setPaused(false);
    setLoupeEnabled(false);
    setLoupe(null);
    setCopiedColor(null);
  };

  const toggleLoupe = () => {
    setLoupeEnabled((value) => {
      const next = !value;
      if (next && demo.media.kind === "video") setPaused(true);
      if (!next) setLoupe(null);
      return next;
    });
  };

  const togglePause = () => {
    setPaused((value) => {
      const next = !value;
      if (!next) {
        setLoupeEnabled(false);
        setLoupe(null);
      }
      return next;
    });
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

  const samplePointer = (event: PointerEvent<HTMLDivElement>) => {
    if (!loupeActive || event.pointerType === "touch") {
      setLoupe(null);
      return;
    }
    const screen = screenRef.current;
    const node = mediaNodeRef.current;
    if (!screen || !node) return;

    const natW =
      node instanceof HTMLVideoElement ? node.videoWidth : node.complete ? node.naturalWidth : 0;
    const natH =
      node instanceof HTMLVideoElement ? node.videoHeight : node.complete ? node.naturalHeight : 0;
    if (!natW || !natH) return;

    const rect = screen.getBoundingClientRect();
    const cx = Math.max(0, Math.min(rect.width - 1, event.clientX - rect.left));
    const cy = Math.max(0, Math.min(rect.height - 1, event.clientY - rect.top));

    // Map cursor into source pixel coords matching object-fit: cover
    const scale = Math.max(rect.width / natW, rect.height / natH);
    const drawW = natW * scale;
    const drawH = natH * scale;
    const offsetX = (rect.width - drawW) / 2;
    const offsetY = (rect.height - drawH) / 2;
    const px = Math.max(0, Math.min(natW - 1, Math.floor((cx - offsetX) / scale)));
    const py = Math.max(0, Math.min(natH - 1, Math.floor((cy - offsetY) / scale)));

    const sx = px - SAMPLE_HALF;
    const sy = py - SAMPLE_HALF;

    if (!sampleCanvasRef.current) {
      const c = document.createElement("canvas");
      c.width = SAMPLE_SIZE;
      c.height = SAMPLE_SIZE;
      sampleCanvasRef.current = c;
    }
    const sCanvas = sampleCanvasRef.current;
    const sCtx = sCanvas.getContext("2d", { willReadFrequently: true });
    if (!sCtx) return;

    let hex = "#0B0A08";
    try {
      sCtx.fillStyle = "#0b0a08";
      sCtx.fillRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      sCtx.imageSmoothingEnabled = false;
      sCtx.drawImage(node, sx, sy, SAMPLE_SIZE, SAMPLE_SIZE, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      const data = sCtx.getImageData(SAMPLE_HALF, SAMPLE_HALF, 1, 1).data;
      hex = toHex(data[0], data[1], data[2]);
    } catch {
      setLoupe(null);
      return;
    }

    const lCanvas = loupeCanvasRef.current;
    if (lCanvas) {
      const lCtx = lCanvas.getContext("2d");
      if (lCtx) {
        lCtx.clearRect(0, 0, LOUPE_SIZE, LOUPE_SIZE);
        lCtx.imageSmoothingEnabled = false;
        lCtx.drawImage(sCanvas, 0, 0, LOUPE_SIZE, LOUPE_SIZE);
      }
    }

    const gap = 18;
    const boxH = LOUPE_SIZE + 26;
    const left =
      cx + gap + LOUPE_SIZE > rect.width - 8 ? Math.max(8, cx - gap - LOUPE_SIZE) : cx + gap;
    const top = cy + gap + boxH > rect.height - 8 ? Math.max(8, cy - gap - boxH) : cy + gap;

    setLoupe({ left, top, px, py, hex });
  };

  return (
    <>
      <div className="hero__stage-coords" aria-hidden="true">
        {loupe ? (
          <>
            <span className="hero__stage-livecoord">
              X {pad3(loupe.px)} · Y {pad3(loupe.py)}
            </span>
            <span className="hero__stage-livehex">
              <i style={{ background: loupe.hex }} />
              {loupe.hex}
            </span>
          </>
        ) : (
          <>
            <span>{demo.sizes}</span>
            <span>
              SHEET {demo.no} / {totalLabel}
            </span>
          </>
        )}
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
                onClick={togglePause}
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
              className={`fstage__gridbtn fstage__loupebtn ${loupeEnabled ? "is-on" : ""}`}
              onClick={toggleLoupe}
              aria-pressed={loupeEnabled}
              aria-label={loupeEnabled ? "关闭放大镜" : "放大镜"}
              title={loupeEnabled ? "关闭放大镜" : "像素放大镜"}
            >
              <SearchIcon size={13} />
              <span>放大镜</span>
            </button>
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
          ref={screenRef}
          className={`fstage__screen ${loupeActive ? "is-loupe-ready" : ""}`}
          id="forge-stage-screen"
          role="tabpanel"
          aria-labelledby={`stage-tab-${demo.id}`}
          onPointerMove={samplePointer}
          onPointerLeave={() => setLoupe(null)}
          onClick={() => {
            if (loupe) void handleCopyColor(loupe.hex);
          }}
        >
          <ForgeMedia
            asset={demo.media}
            alt={`${demo.name}：${demo.caption}`}
            priority
            paused={paused}
            onMediaNode={handleMediaNode}
            className="fstage__media"
          />
          <span className="fstage__tag">{demo.tag}</span>
          <span className="fstage__latin">{demo.latin}</span>
          {grid ? <div className="fstage__grid" aria-hidden="true" /> : null}
          <div
            className={`fstage__loupe ${loupe ? "is-open" : ""}`}
            style={loupe ? { left: `${loupe.left}px`, top: `${loupe.top}px` } : undefined}
            aria-hidden="true"
          >
            <div className="fstage__loupe-view">
              <canvas ref={loupeCanvasRef} width={LOUPE_SIZE} height={LOUPE_SIZE} />
              <i className="fstage__loupe-reticle" />
            </div>
            <div className="fstage__loupe-foot">
              <span>{loupe ? `${pad3(loupe.px)},${pad3(loupe.py)}` : "000,000"}</span>
              <span className="fstage__loupe-hex">
                <i style={{ background: loupe?.hex ?? "#0b0a08" }} />
                {loupe?.hex ?? "#000000"}
              </span>
            </div>
          </div>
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
              {copiedColor ? `已复制色值 ${copiedColor}` : loupeActive ? "悬停放大检视" : ""}
            </span>
          </div>
        </div>
        <p className="fstage__caption">{demo.caption}</p>
      </div>
    </>
  );
}

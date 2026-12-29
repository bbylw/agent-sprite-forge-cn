import { useEffect, useState } from "react";
import { media } from "../../lib/media";

type ZoomLevel = 1 | 4 | 8;
type MatTone = "paper" | "coal" | "checker";

const ZOOM_OPTIONS: ZoomLevel[] = [1, 4, 8];
const MAT_OPTIONS: { id: MatTone; label: string }[] = [
  { id: "paper", label: "暖纸底" },
  { id: "coal", label: "暗煤底" },
  { id: "checker", label: "透明格" },
];

const SRC_COLS = 37;
const SRC_ROWS = 59;
const CELL_SIZE = 7;
const PAD_CELLS = 2;
const OUT_W = 33;
const OUT_H = 55;
const GRID_COLS = Array.from({ length: OUT_W - 1 }, (_, i) => i + 1);
const GRID_ROWS = Array.from({ length: OUT_H - 1 }, (_, i) => i + 1);

function extractCleanSprite(img: HTMLImageElement): string | null {
  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  if (natW !== SRC_COLS * CELL_SIZE || natH !== SRC_ROWS * CELL_SIZE) return null;

  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = natW;
  srcCanvas.height = natH;
  const srcCtx = srcCanvas.getContext("2d", { willReadFrequently: true });
  if (!srcCtx) return null;

  srcCtx.drawImage(img, 0, 0);
  const srcData = srcCtx.getImageData(0, 0, natW, natH).data;

  const sampleIdx = (gx: number, gy: number) =>
    ((gy * CELL_SIZE + 3) * natW + (gx * CELL_SIZE + 3)) * 4;

  const bgR = srcData[0];
  const bgG = srcData[1];
  const bgB = srcData[2];
  const isBg = (gx: number, gy: number) => {
    const idx = sampleIdx(gx, gy);
    return (
      Math.abs(srcData[idx] - bgR) <= 3 &&
      Math.abs(srcData[idx + 1] - bgG) <= 3 &&
      Math.abs(srcData[idx + 2] - bgB) <= 3
    );
  };

  // Flood-fill exterior background on the 37×59 cell grid so interior dark outlines stay opaque.
  const visited = new Uint8Array(SRC_COLS * SRC_ROWS);
  const queue: number[] = [];
  const push = (gx: number, gy: number) => {
    if (gx < 0 || gx >= SRC_COLS || gy < 0 || gy >= SRC_ROWS) return;
    const pos = gy * SRC_COLS + gx;
    if (visited[pos] || !isBg(gx, gy)) return;
    visited[pos] = 1;
    queue.push(pos);
  };

  for (let gx = 0; gx < SRC_COLS; gx += 1) {
    push(gx, 0);
    push(gx, SRC_ROWS - 1);
  }
  for (let gy = 0; gy < SRC_ROWS; gy += 1) {
    push(0, gy);
    push(SRC_COLS - 1, gy);
  }

  for (let head = 0; head < queue.length; head += 1) {
    const pos = queue[head];
    const gx = pos % SRC_COLS;
    const gy = Math.floor(pos / SRC_COLS);
    push(gx - 1, gy);
    push(gx + 1, gy);
    push(gx, gy - 1);
    push(gx, gy + 1);
  }

  const outCanvas = document.createElement("canvas");
  outCanvas.width = OUT_W;
  outCanvas.height = OUT_H;
  const outCtx = outCanvas.getContext("2d");
  if (!outCtx) return null;

  const out = outCtx.createImageData(OUT_W, OUT_H);
  for (let y = 0; y < OUT_H; y += 1) {
    for (let x = 0; x < OUT_W; x += 1) {
      const gx = x + PAD_CELLS;
      const gy = y + PAD_CELLS;
      const dst = (y * OUT_W + x) * 4;
      if (visited[gy * SRC_COLS + gx]) {
        out.data[dst] = 0;
        out.data[dst + 1] = 0;
        out.data[dst + 2] = 0;
        out.data[dst + 3] = 0;
      } else {
        const src = sampleIdx(gx, gy);
        out.data[dst] = srcData[src];
        out.data[dst + 1] = srcData[src + 1];
        out.data[dst + 2] = srcData[src + 2];
        out.data[dst + 3] = 255;
      }
    }
  }
  outCtx.putImageData(out, 0, 0);
  return outCanvas.toDataURL("image/png");
}

export function PixelMasterBench({ src }: { src: string }) {
  const [zoom, setZoom] = useState<ZoomLevel>(8);
  const [mat, setMat] = useState<MatTone>("paper");
  const [showGrid, setShowGrid] = useState(true);
  const [spriteUrl, setSpriteUrl] = useState<string | null>(null);
  const resolvedSrc = media(src);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (cancelled) return;
      try {
        setSpriteUrl(extractCleanSprite(img));
      } catch {
        setSpriteUrl(null);
      }
    };
    img.src = resolvedSrc;
    return () => {
      cancelled = true;
    };
  }, [resolvedSrc]);

  const effectiveGrid = showGrid && zoom !== 1;
  const spriteSrc = spriteUrl ?? resolvedSrc;

  return (
    <div className={`pixeltable pixeltable--${mat}`}>
      <div className="pixeltable__toolbar" role="toolbar" aria-label="1× 角色母图检视工具">
        <div className="pixeltable__group" role="group" aria-label="缩放比例">
          <span className="pixeltable__grouplabel">缩放比例</span>
          {ZOOM_OPTIONS.map((level) => (
            <button
              key={level}
              type="button"
              className={`pixeltable__chip ${zoom === level ? "is-active" : ""}`}
              aria-pressed={zoom === level}
              onClick={() => setZoom(level)}
            >
              {level}×
            </button>
          ))}
        </div>

        <div className="pixeltable__group" role="group" aria-label="底板">
          <span className="pixeltable__grouplabel">底板</span>
          {MAT_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`pixeltable__chip ${mat === option.id ? "is-active" : ""}`}
              aria-pressed={mat === option.id}
              onClick={() => setMat(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`pixeltable__chip pixeltable__gridbtn ${effectiveGrid ? "is-active" : ""}`}
          aria-pressed={effectiveGrid}
          disabled={zoom === 1}
          onClick={() => setShowGrid((value) => !value)}
        >
          网格
        </button>
      </div>

      <div
        className="pixeltable__stage"
        role="img"
        aria-label={`Kael 母图，33×55 像素的 1× 真像素角色，当前 ${zoom}× 检视`}
      >
        <div className="pixeltable__meta pixeltable__meta--left">
          <span>33 × 55</span>
          <span>48 COLORS</span>
          <span>ALPHA 0 / 255</span>
        </div>

        <div className={`pixeltable__frame pixeltable__frame--z${zoom}`}>
          <div className={`pixeltable__sprite pixeltable__sprite--z${zoom}`}>
            <img src={spriteSrc} alt="" width={OUT_W} height={OUT_H} draggable={false} />
            {effectiveGrid ? (
              <svg
                className="pixeltable__grid"
                viewBox={`0 0 ${OUT_W} ${OUT_H}`}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {GRID_COLS.map((x) => (
                  <line key={`x-${x}`} x1={x} y1={0} x2={x} y2={OUT_H} />
                ))}
                {GRID_ROWS.map((y) => (
                  <line key={`y-${y}`} x1={0} y1={y} x2={OUT_W} y2={y} />
                ))}
              </svg>
            ) : null}
          </div>
          {zoom === 1 ? (
            <span className="pixeltable__actual" aria-hidden="true">
              33×55 原大
            </span>
          ) : null}
        </div>

        <div className="pixeltable__meta pixeltable__meta--right">
          <span>{zoom}× ZOOM</span>
          <span>NO SOFT PIXELS</span>
          <span>2.5 KB PNG</span>
        </div>

        <span className="pixeltable__stamp">1× MASTER</span>
      </div>
    </div>
  );
}

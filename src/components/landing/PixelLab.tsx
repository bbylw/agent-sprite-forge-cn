import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { pixelContenders, v04Proof } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { media } from "../../lib/media";
import { SectionHead } from "./SectionHead";

const MAX_COLORS = Math.max(...pixelContenders.map((item) => item.colors));
const TAB_IDS = pixelContenders.map((item) => `plab-tab-${item.id}`);
const SPLIT_MIN = 4;
const SPLIT_MAX = 96;

type CompareMode = "compare" | "single";
type ChallengerId = "ai" | "shrink";

function clampSplit(value: number) {
  return Math.max(SPLIT_MIN, Math.min(SPLIT_MAX, value));
}

export function PixelLab() {
  const [activeId, setActiveId] = useState("asf");
  const [mode, setMode] = useState<CompareMode>("compare");
  const [challengerId, setChallengerId] = useState<ChallengerId>("ai");
  const [split, setSplit] = useState(52);
  const [hasDragged, setHasDragged] = useState(false);
  const compareRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const activeIndex = Math.max(
    0,
    pixelContenders.findIndex((item) => item.id === activeId),
  );
  const active = pixelContenders[activeIndex] ?? pixelContenders[2];
  const asf = pixelContenders.find((item) => item.id === "asf") ?? pixelContenders[2];
  const challenger = pixelContenders.find((item) => item.id === challengerId) ?? pixelContenders[1];

  const selectContender = (id: string) => {
    setActiveId(id);
    if (id === "ai" || id === "shrink") {
      setChallengerId(id);
      setSplit((prev) => (prev < 18 || prev > 82 ? 52 : prev));
    } else if (id === "asf") {
      setSplit((prev) => (prev > 50 ? 24 : prev));
    }
  };

  const updateSplitFromClientX = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(clampSplit(pct));
    setHasDragged(true);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleSliderKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 12 : 4;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSplit((value) => clampSplit(value - step));
      setHasDragged(true);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSplit((value) => clampSplit(value + step));
      setHasDragged(true);
    } else if (event.key === "Home") {
      event.preventDefault();
      setSplit(SPLIT_MIN);
      setHasDragged(true);
    } else if (event.key === "End") {
      event.preventDefault();
      setSplit(SPLIT_MAX);
      setHasDragged(true);
    }
  };

  return (
    <section className="sec sec--pixel" id="pixel" aria-labelledby="pixel-title">
      <div className="container">
        <SectionHead
          no="03"
          latin="PIXEL FORENSICS"
          title={
            <span id="pixel-title">
              真像素，
              <br />
              经得起<em>放大</em>。
            </span>
          }
          lede="把一张画「变成像素风」很容易，做出真正的像素却很难。同一个 80 px 弓箭手，三种做法摆在同一张检验台上，一格一格数给你看。"
        />

        <div className="plab" data-reveal>
          <div className="plab__board">
            <div className="plab__bar">
              <span>EVIDENCE · 80 PX ARCHER</span>
              <div className="plab__mode" role="group" aria-label="对比模式">
                <button
                  type="button"
                  className={mode === "compare" ? "is-active" : ""}
                  aria-pressed={mode === "compare"}
                  onClick={() => setMode("compare")}
                >
                  双屏对比
                </button>
                <button
                  type="button"
                  className={mode === "single" ? "is-active" : ""}
                  aria-pressed={mode === "single"}
                  onClick={() => setMode("single")}
                >
                  单独查看
                </button>
              </div>
              <span className="plab__count">
                {mode === "compare"
                  ? "SPLIT · 2×"
                  : `${String(activeIndex + 1).padStart(2, "0")} / 0${pixelContenders.length} · 2× SHOW`}
              </span>
            </div>

            <div
              className="plab__stage"
              id="plab-panel"
              role="tabpanel"
              aria-labelledby={`plab-tab-${active.id}`}
            >
              {mode === "compare" ? (
                <div
                  ref={compareRef}
                  className="plab__compare"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onPointerCancel={handlePointerEnd}
                >
                  <img
                    className="plab__compare-img"
                    src={media(asf.image)}
                    alt={`${asf.name}：${asf.verdict}`}
                    width={312}
                    height={252}
                    draggable={false}
                  />
                  <div
                    className="plab__compare-over"
                    style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                  >
                    <img
                      className="plab__compare-img"
                      src={media(challenger.image)}
                      alt={`${challenger.name}：${challenger.verdict}`}
                      width={312}
                      height={252}
                      draggable={false}
                    />
                  </div>

                  <span className="plab__pill plab__pill--left">
                    左：{challenger.name} · {challenger.colorLabel}
                  </span>
                  <span className="plab__pill plab__pill--right">
                    右：{asf.name} · {asf.colorLabel}
                  </span>

                  <div
                    className="plab__divider"
                    style={{ left: `${split}%` }}
                    role="slider"
                    tabIndex={0}
                    aria-label="左右拖动对比"
                    aria-valuemin={SPLIT_MIN}
                    aria-valuemax={SPLIT_MAX}
                    aria-valuenow={Math.round(split)}
                    onKeyDown={handleSliderKeyDown}
                    onPointerDown={(event) => event.stopPropagation()}
                  >
                    <span className="plab__handle" aria-hidden="true">
                      ◂ ▸
                    </span>
                  </div>

                  {!hasDragged ? (
                    <span className="plab__hint" aria-hidden="true">
                      左右拖动对比
                    </span>
                  ) : null}
                </div>
              ) : (
                <>
                  <img
                    key={active.id}
                    className="plab__img"
                    src={media(active.image)}
                    alt={`${active.name}：${active.verdict}`}
                    width={312}
                    height={252}
                    draggable={false}
                  />
                  <span className={`plab__badge ${active.id === "asf" ? "is-good" : "is-bad"}`}>
                    {active.id === "asf" ? "GRID TRUE" : "GRID BROKEN"}
                  </span>
                </>
              )}
            </div>

            <div className="plab__tabs" role="tablist" aria-label="三种像素做法">
              {pixelContenders.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`plab-tab-${item.id}`}
                  aria-selected={item.id === active.id}
                  aria-controls="plab-panel"
                  tabIndex={item.id === active.id ? 0 : -1}
                  className={item.id === active.id ? "is-active" : ""}
                  onClick={() => selectContender(item.id)}
                  onKeyDown={(event) =>
                    handleRovingKeyDown(
                      event,
                      index,
                      pixelContenders.length,
                      (next) => selectContender(pixelContenders[next].id),
                      TAB_IDS,
                      "horizontal",
                    )
                  }
                >
                  <span>{item.name}</span>
                  <small>{item.latin}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="plab__side">
            <p className="plab__kicker">同一名 80 px 弓箭手 · 同一张设计图</p>
            <div
              className={`plab__result ${active.id === "asf" ? "is-good" : "is-bad"}`}
              aria-live="polite"
              key={active.id}
            >
              <span className="plab__latin">{active.latin}</span>
              <h3>{active.name}</h3>
              <p>{active.verdict}</p>
              <dl>
                {active.stats.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="plab__chart" aria-label="颜色数量对比，平方根比例尺">
              <span className="plab__chartlabel">COLOR COUNT · 平方根比例尺</span>
              {pixelContenders.map((item) => {
                const width = Math.max(2.5, (Math.sqrt(item.colors) / Math.sqrt(MAX_COLORS)) * 100);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={item.id === active.id ? "is-active" : ""}
                    onClick={() => selectContender(item.id)}
                  >
                    <span>{item.name}</span>
                    <div className="plab__track">
                      <i style={{ width: `${width}%` }} />
                    </div>
                    <em>{item.colorLabel}</em>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="plab__proof" data-reveal>
          <div className="plab__proofhead">
            <span className="mono-label">v0.4 · 第一轮硬指标</span>
            <strong>先把“看起来像”变成“数得出来”。</strong>
          </div>
          <dl>
            {v04Proof.map(([label, before, after]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <span>{before}</span>
                  <i aria-hidden="true">→</i>
                  <strong>{after}</strong>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

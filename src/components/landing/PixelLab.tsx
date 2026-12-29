import { useState } from "react";
import { pixelContenders, v04Proof } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { media } from "../../lib/media";
import { SectionHead } from "./SectionHead";

const MAX_COLORS = Math.max(...pixelContenders.map((item) => item.colors));
const TAB_IDS = pixelContenders.map((item) => `plab-tab-${item.id}`);

export function PixelLab() {
  const [activeId, setActiveId] = useState("asf");
  const activeIndex = Math.max(
    0,
    pixelContenders.findIndex((item) => item.id === activeId),
  );
  const active = pixelContenders[activeIndex] ?? pixelContenders[2];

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
              <span>
                {String(activeIndex + 1).padStart(2, "0")} / 0{pixelContenders.length} · 2× SHOW
              </span>
            </div>
            <div
              className="plab__stage"
              id="plab-panel"
              role="tabpanel"
              aria-labelledby={`plab-tab-${active.id}`}
            >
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
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(event) =>
                    handleRovingKeyDown(
                      event,
                      index,
                      pixelContenders.length,
                      (next) => setActiveId(pixelContenders[next].id),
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
                    onClick={() => setActiveId(item.id)}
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

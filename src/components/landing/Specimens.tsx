import { useState } from "react";
import { specimens, specimensIntro } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { media } from "../../lib/media";
import { ForgeMedia } from "./ForgeMedia";
import { SectionHead } from "./SectionHead";

const TAB_IDS = specimens.map((entry) => `spec-tab-${entry.id}`);

export function Specimens() {
  const [active, setActive] = useState(0);
  const item = specimens[active] ?? specimens[0];

  const selectSpecimen = (next: number) => {
    setActive(next);
    const id = TAB_IDS[next];
    if (id) {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        inline: "nearest",
        block: "nearest",
      });
    }
  };

  return (
    <section className="sec sec--specimens" id="specimens" aria-labelledby="specimens-title">
      <div className="container">
        <SectionHead
          no="01"
          latin={specimensIntro.latin}
          title={
            <span id="specimens-title">
              五种产物，
              <br />
              一条流水线
            </span>
          }
          lede={specimensIntro.lede}
        />

        <div className="spec" data-reveal>
          <div className="spec__listwrap">
            <div className="spec__list" role="tablist" aria-label="产物标本">
              {specimens.map((entry, index) => {
                const selected = index === active;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    id={`spec-tab-${entry.id}`}
                    aria-selected={selected}
                    aria-controls="spec-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`spec__item ${selected ? "is-active" : ""}`}
                    onClick={() => selectSpecimen(index)}
                    onKeyDown={(event) =>
                      handleRovingKeyDown(
                        event,
                        index,
                        specimens.length,
                        selectSpecimen,
                        TAB_IDS,
                        "both",
                      )
                    }
                  >
                    <span className="spec__no">{entry.no}</span>
                    <span className="spec__item-main">
                      <strong>{entry.name}</strong>
                      <small>{entry.short}</small>
                    </span>
                    <span className="spec__latin">{entry.latin}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="spec__viewer"
            id="spec-panel"
            role="tabpanel"
            aria-labelledby={`spec-tab-${item.id}`}
            key={item.id}
          >
            <div className="spec__bar">
              <span>
                SPECIMEN {item.no} / 0{specimens.length}
              </span>
              <span className="spec__bar-right">
                <i aria-hidden="true" />
                TRUE OUTPUT
              </span>
            </div>

            {item.special === "pixel-master" ? (
              <div
                className="pixeltable"
                role="img"
                aria-label="Kael 母图，33×55 像素的 1× 真像素角色"
              >
                <div className="pixeltable__meta pixeltable__meta--left">
                  <span>33 × 55</span>
                  <span>48 COLORS</span>
                  <span>ALPHA 0 / 255</span>
                </div>
                <div className="pixeltable__sprite">
                  <img
                    src={media(item.media.src)}
                    alt=""
                    width={33}
                    height={55}
                    draggable={false}
                  />
                  <i className="pixeltable__grid" aria-hidden="true" />
                </div>
                <div className="pixeltable__meta pixeltable__meta--right">
                  <span>8× ZOOM</span>
                  <span>NO SOFT PIXELS</span>
                  <span>2.5 KB PNG</span>
                </div>
                <span className="pixeltable__stamp">1× MASTER</span>
              </div>
            ) : (
              <div className={`spec__stage ${item.id === "set" ? "spec__stage--light" : ""}`}>
                <ForgeMedia
                  asset={item.media}
                  alt={`${item.name}：${item.short}`}
                  fit={item.id === "set" ? "contain" : "cover"}
                  className="spec__media"
                />
                <i className="corner corner--tl" aria-hidden="true" />
                <i className="corner corner--tr" aria-hidden="true" />
                <i className="corner corner--bl" aria-hidden="true" />
                <i className="corner corner--br" aria-hidden="true" />
              </div>
            )}

            <div className="spec__info">
              <div className="spec__titleline">
                <h3>{item.name}</h3>
                <span>{item.latin}</span>
              </div>
              <p className="spec__desc">{item.description}</p>
              <dl className="spec__stats">
                {item.stats.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="spec__formats" aria-label="可导出格式">
                {item.formats.map((format) => (
                  <li key={format}>{format}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

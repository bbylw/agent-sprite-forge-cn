import { useState } from "react";
import { playableFeatures, styleSwitcher } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { media } from "../../lib/media";
import { ForgeMedia } from "./ForgeMedia";
import { SectionHead } from "./SectionHead";

const ORDER = ["giant", "street", "painter", "battle"];
const STYLE_TAB_IDS = styleSwitcher.map((style) => `style-tab-${style.id}`);

export function Worlds() {
  const [styleId, setStyleId] = useState(styleSwitcher[0].id);
  const activeStyle = styleSwitcher.find((item) => item.id === styleId) ?? styleSwitcher[0];
  const features = ORDER.map((id) => playableFeatures.find((item) => item.id === id)).filter(
    (item): item is (typeof playableFeatures)[number] => Boolean(item),
  );

  return (
    <section className="sec sec--worlds" id="worlds" aria-labelledby="worlds-title">
      <div className="container">
        <SectionHead
          no="04"
          latin="PLAYABLE WORLDS"
          title={
            <span id="worlds-title">
              一张 HTML，
              <br />
              真的<em>能玩</em>。
            </span>
          }
          lede="不是概念视频，也不是引擎里的截图。是 14–21 MB 的单文件网页游戏：有碰撞、有深度、有灯光，打开浏览器就能走进去。"
        />

        <div className="worlds" data-reveal>
          {features.map((item, index) => (
            <article
              key={item.id}
              className={`worldcard ${item.accent ? "worldcard--wide" : "worldcard--narrow"}`}
            >
              <div className="worldcard__media">
                <ForgeMedia
                  asset={item.media}
                  alt={`${item.title}：${item.body}`}
                  className="worldcard__fm"
                />
                <span className="worldcard__tag">{item.tag}</span>
                <span className="worldcard__idx">W / 0{index + 1}</span>
                <i className="corner corner--tl" aria-hidden="true" />
                <i className="corner corner--tr" aria-hidden="true" />
                <i className="corner corner--bl" aria-hidden="true" />
                <i className="corner corner--br" aria-hidden="true" />
              </div>
              <div className="worldcard__cap">
                <div className="worldcard__copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
                <span className="worldcard__meta">{item.meta}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="styles" data-reveal>
          <div
            className="styles__media"
            id="styles-panel"
            role="tabpanel"
            aria-labelledby={`style-tab-${activeStyle.id}`}
          >
            <img
              key={activeStyle.id}
              src={media(activeStyle.image)}
              alt={`雪地码头的${activeStyle.label}：${activeStyle.note}`}
              width={820}
              height={547}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            <span className="styles__tag">{activeStyle.latin} · ONE STREET</span>
          </div>
          <div className="styles__side">
            <span className="mono-label">SAME STREET · FOUR STYLES</span>
            <h3>
              你的世界，
              <br />
              不必长成<em>同一个样子</em>。
            </h3>
            <p>
              同一座雪地码头，四张参考图定下四种画风。参考图管风格，agent
              负责把整条街、所有物件与角色都画成同一种语言。
            </p>
            <div className="styles__tabs" role="tablist" aria-label="选择画风">
              {styleSwitcher.map((style, index) => (
                <button
                  key={style.id}
                  type="button"
                  role="tab"
                  id={`style-tab-${style.id}`}
                  aria-selected={style.id === styleId}
                  aria-controls="styles-panel"
                  tabIndex={style.id === styleId ? 0 : -1}
                  className={style.id === styleId ? "is-active" : ""}
                  onClick={() => setStyleId(style.id)}
                  onKeyDown={(event) =>
                    handleRovingKeyDown(
                      event,
                      index,
                      styleSwitcher.length,
                      (next) => setStyleId(styleSwitcher[next].id),
                      STYLE_TAB_IDS,
                      "both",
                    )
                  }
                >
                  <img
                    src={media(style.image)}
                    alt=""
                    width={410}
                    height={274}
                    loading="lazy"
                    draggable={false}
                  />
                  <span>
                    <strong>{style.label}</strong>
                    <small>{style.latin}</small>
                  </span>
                </button>
              ))}
            </div>
            <p className="styles__note" aria-live="polite">
              <span>{activeStyle.label}</span>
              {activeStyle.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

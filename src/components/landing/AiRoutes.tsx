import { useState } from "react";
import { prefetchDocs } from "../../App";
import { aiRoutes } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { Link } from "../../lib/router";
import { ForgeMedia } from "./ForgeMedia";
import { SectionHead } from "./SectionHead";

const FIGHTERS = {
  kind: "video" as const,
  src: "ai/fighters.mp4",
  poster: "ai/fighters-poster.webp",
};

const ROUTE_IDS = aiRoutes.map((item) => `route-radio-${item.id}`);
const QUAD_ORDER = ["tl", "tr", "bl", "br"] as const;

export function AiRoutes() {
  const [activeId, setActiveId] = useState("trio");
  const active = aiRoutes.find((item) => item.id === activeId) ?? aiRoutes[3];
  const quadRoutes = QUAD_ORDER.map((quad) => aiRoutes.find((item) => item.quadrant === quad));
  const roles: [string, string, string][] = [
    ["01", "指挥", active.roles.director],
    ["02", "画师", active.roles.painter],
    ["03", "视频", active.roles.video],
  ];

  return (
    <section className="sec sec--routes" id="routes" aria-labelledby="routes-title">
      <div className="container">
        <SectionHead
          no="05"
          latin="PICK YOUR ENGINE"
          title={
            <span id="routes-title">
              你手上是
              <br />
              <em>哪一家</em> AI？
            </span>
          }
          lede="同一套技能，可以跑在 Claude Code、Codex、Grok 与 Antigravity 上。不用先买 API key，用本机已登录 CLI 的订阅额度也能开工。"
        />

        <div className="routes" data-reveal>
          <div className="routes__visual">
            <div className="routes__screen">
              <ForgeMedia
                asset={FIGHTERS}
                alt="四组 AI 宿主用同一道飞踢与跑步题交出的 sprite 对比"
                className="routes__fm"
              />

              <div className="routes__quads" aria-label="四格对照，点击高亮对应画面">
                {quadRoutes.map((item) => {
                  if (!item || !item.quadrant) return null;
                  const isCurrent = active.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`routes__quad routes__quad--${item.quadrant} ${isCurrent ? "is-active" : ""}`}
                      aria-pressed={isCurrent}
                      aria-label={`四格对照：${item.host}，高亮对应画面`}
                      onClick={() => setActiveId(item.id)}
                    >
                      <span className="routes__quad-badge">{item.badge}</span>
                      <i className="routes__quad-tick routes__quad-tick--a" aria-hidden="true" />
                      <i className="routes__quad-tick routes__quad-tick--b" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              {!active.quadrant ? (
                <span className="routes__offstage">单测机器人 · 不在四格画面内</span>
              ) : null}

              <span className="routes__tag">SAME PROMPT · FOUR LOADOUTS</span>
              <span className="routes__spec">51 × 90 · RUN + KICK</span>
              <i className="corner corner--tl" aria-hidden="true" />
              <i className="corner corner--tr" aria-hidden="true" />
              <i className="corner corner--bl" aria-hidden="true" />
              <i className="corner corner--br" aria-hidden="true" />
            </div>

            <div className="routes__callout" aria-live="polite" key={active.id}>
              <div className="routes__callouthead">
                <span className="mono-label">当前组合 · CURRENT PICK</span>
                <strong>{active.host}</strong>
              </div>
              <p>{active.detail}</p>
              <div className="routes__roles" aria-label="三分工配装">
                {roles.map(([no, label, value]) => {
                  const off = value === "未启用";
                  return (
                    <div key={no} className={`routes__role ${off ? "is-off" : ""}`}>
                      <span>
                        {no} {label}
                      </span>
                      <strong>{value}</strong>
                    </div>
                  );
                })}
              </div>
              <dl>
                {active.stats.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="routes__list">
            <div className="routes__cols" aria-hidden="true">
              <span>LOADOUT</span>
              <span>实测产出</span>
            </div>
            <div role="radiogroup" aria-label="选择你的 AI 组合">
              {aiRoutes.map((item, index) => {
                const selected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    id={`route-radio-${item.id}`}
                    aria-checked={selected}
                    tabIndex={selected ? 0 : -1}
                    className={`routes__row ${selected ? "is-active" : ""}`}
                    onClick={() => setActiveId(item.id)}
                    onKeyDown={(event) =>
                      handleRovingKeyDown(
                        event,
                        index,
                        aiRoutes.length,
                        (next) => setActiveId(aiRoutes[next].id),
                        ROUTE_IDS,
                        "both",
                      )
                    }
                  >
                    <span className="routes__badge">{item.badge}</span>
                    <span className="routes__rowmain">
                      <strong>{item.host}</strong>
                      <small>{item.headline}</small>
                    </span>
                    {item.recommended ? <span className="routes__pick">最推荐</span> : null}
                  </button>
                );
              })}
            </div>

            <div className="routes__notes">
              <p>
                同一道题：<strong>51×90 的剑士，飞踢 + 跑步</strong>。九组新 agent
                各跑一次，是配置单，不是排行榜；真实结果会因为素材与提示词而波动。
              </p>
              <div className="routes__foot">
                <span>不需要 API key，可用本机已登录 CLI 的订阅额度。</span>
                <Link
                  to="/docs/which-ai"
                  className="textlink"
                  onMouseEnter={prefetchDocs}
                  onFocus={prefetchDocs}
                >
                  查看完整对比
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

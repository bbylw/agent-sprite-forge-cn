import { prefetchDocs } from "../../App";
import { EDITION } from "../../data/meta";
import { heroInstall } from "../../data/site";
import { Link } from "../../lib/router";
import { CopyCommand } from "../CopyCommand";
import { ForgeStage } from "./ForgeStage";

const RAIL: [string, string][] = [
  ["5", "个技能，覆盖角色到世界"],
  ["4", "家 AI 宿主，共用一套工具"],
  ["0", "API key 也能用订阅额度开跑"],
  ["1", "个 HTML，浏览器直接玩"],
  ["MIT", "开源，素材与流程都能查"],
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <i aria-hidden="true" />
            AGENT SKILLS FOR 2D GAME ART
            <span>{EDITION}</span>
          </p>

          <h1 className="hero__title" id="hero-title">
            <span>把一句话，</span>
            <span>
              锻成<em>能玩</em>的
            </span>
            <span>像素世界。</span>
          </h1>

          <p className="hero__lede">
            给 Claude Code、Codex、Grok 与 Antigravity 的 2D
            游戏美术技能包：角色、动作、会转的物体、八方向行走、会呼吸的地图，直到一个能在浏览器里直接玩的完整小游戏。
          </p>

          <div className="hero__actions">
            <Link
              to="/docs"
              className="btn btn--ember"
              onMouseEnter={prefetchDocs}
              onFocus={prefetchDocs}
            >
              读手册
            </Link>
            <a href="#worlds" className="btn btn--ghost">
              先看实机
            </a>
          </div>

          <CopyCommand
            className="hero__install"
            label={heroInstall.label}
            code={heroInstall.code}
          />
        </div>

        <div className="hero__stage">
          <ForgeStage />
        </div>
      </div>

      <div className="container">
        <dl className="hero__rail" data-reveal>
          {RAIL.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

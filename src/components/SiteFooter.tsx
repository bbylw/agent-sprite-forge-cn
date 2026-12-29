import { Link } from "../lib/router";
import { Brand } from "./ui/Logo";
import { GitHubIcon } from "./ui/Icons";

const REPO = "https://github.com/0x0funky/agent-sprite-forge";

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot__top">
          <div className="foot__brand">
            <Brand compact />
            <p>把一句话，锻成能玩的像素世界。给 AI agent 的 2D 游戏美术技能包。</p>
            <span className="foot__ver">v1.1.3 · 2026 · MIT</span>
          </div>

          <nav className="foot__nav" aria-label="页脚导航">
            <div>
              <h4>探索</h4>
              <Link to="/#specimens">产物</Link>
              <Link to="/#bench">工坊</Link>
              <Link to="/#pixel">像素实验</Link>
              <Link to="/#worlds">实机世界</Link>
              <Link to="/#routes">选哪家 AI</Link>
            </div>
            <div>
              <h4>手册</h4>
              <Link to="/docs">手册首页</Link>
              <Link to="/docs/install">安装与运行</Link>
              <Link to="/docs/which-ai">哪一家 AI</Link>
              <Link to="/docs/prompts">提示词库</Link>
              <Link to="/docs/limits">已知限制</Link>
            </div>
            <div>
              <h4>项目</h4>
              <a href={REPO} target="_blank" rel="noreferrer">
                <GitHubIcon size={15} />
                GitHub 源码
              </a>
              <a href={`${REPO}/issues`} target="_blank" rel="noreferrer">
                问题与建议
              </a>
              <Link to="/docs/releases">版本记录</Link>
              <Link to="/docs/skills-tools">技能与工具</Link>
            </div>
          </nav>
        </div>

        <div className="foot__mark" aria-hidden="true">
          <span>SPRITE</span>
          <span>FORGE</span>
        </div>

        <div className="foot__bottom">
          <span>基于 0x0funky/agent-sprite-forge 构建 · MIT License</span>
          <span className="foot__mid">所有画面来自真实运行素材</span>
          <button
            type="button"
            className="foot__up"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            回到顶部
          </button>
        </div>
      </div>
    </footer>
  );
}

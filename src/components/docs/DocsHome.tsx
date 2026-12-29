import { Link } from "../../lib/router";
import { allDocs, docGroups, getDoc, totalMinutes } from "../../data/docs";
import { EDITION, REPO_URL, SYNCED } from "../../data/meta";
import { ForgeMedia } from "../landing/ForgeMedia";

const PATHS: { no: string; title: string; text: string; slugs: string[] }[] = [
  {
    no: "A",
    title: "第一次开炉",
    text: "先弄清它替你做完哪四件事，再用四条命令装好，最后按你手上的 AI 选一条最顺的路线。",
    slugs: ["why", "install", "which-ai"],
  },
  {
    no: "B",
    title: "做出第一个动作",
    text: "走一遍母图到整套动作的六步流程，再试文字画关键姿势、真像素收敛与八方向小角色。",
    slugs: ["pipeline", "painted-motion", "pixel-styles", "eight-ways"],
  },
  {
    no: "C",
    title: "做一座能走的世界",
    text: "从平面图与碰撞数据开始，长出一张会动的地图，或一个带真深度、真灯光、能直接玩的单文件游戏。",
    slugs: ["maps", "playable-games", "prompts"],
  },
];

export function DocsHome() {
  const minutes = (slugs: string[]) =>
    slugs.reduce((sum, slug) => sum + (getDoc(slug)?.minutes ?? 0), 0);

  return (
    <div className="dh">
      <header className="dh-hero">
        <div className="dh-hero__copy">
          <div className="dh-hero__eyebrow">
            <i aria-hidden="true" />
            <span>FIELD MANUAL</span>
            <span className="dh-hero__ver">{EDITION}</span>
          </div>
          <h1 className="dh-hero__title">
            先读，
            <br />再<em>开炉</em>。
          </h1>
          <p className="dh-hero__lede">
            十五篇实操手册：从一个母图、一段动作，到一张可行走的地图，和一个能在浏览器里直接玩的游戏。只写做过、量过、验证过的数字。
          </p>
          <div className="dh-hero__actions">
            <Link to="/docs/install" className="btn btn--ember">
              从安装开始
            </Link>
            <Link to="/docs/why" className="btn btn--ghost">
              先读为什么
            </Link>
          </div>
          <dl className="dh-hero__stats">
            <div>
              <dt>{allDocs.length}</dt>
              <dd>篇手册</dd>
            </div>
            <div>
              <dt>5</dt>
              <dd>个技能</dd>
            </div>
            <div>
              <dt>4</dt>
              <dd>家宿主</dd>
            </div>
            <div>
              <dt>{totalMinutes}</dt>
              <dd>分钟通读</dd>
            </div>
          </dl>
        </div>

        <div className="dh-hero__plate" aria-hidden="true">
          <div className="dh-plate__bar">
            <span>SPECIMEN 01 · 实机产出</span>
            <span>4 CAST · 48 COLORS</span>
          </div>
          <div className="dh-plate__media">
            <ForgeMedia
              asset={{ kind: "image", src: "stage/cast-4heroes.webp" }}
              alt="四名真像素角色站在夕阳下的战场上"
              priority
            />
            <i className="corner corner--tl" />
            <i className="corner corner--tr" />
            <i className="corner corner--bl" />
            <i className="corner corner--br" />
            <span className="dh-plate__stamp">{EDITION}</span>
          </div>
          <div className="dh-plate__foot">
            <span>
              <em>01</em> 角色：四职业待机
            </span>
            <span>
              <em>02</em> 1× 渲染 · 2× 显示
            </span>
            <span>
              <em>03</em> 浏览器可玩
            </span>
          </div>
          <div className="dh-plate__ticker">
            <span>MASTER</span>
            <span>MOTION</span>
            <span>PIXEL</span>
            <span>WORLD</span>
            <span>PLAY</span>
          </div>
        </div>
      </header>

      <section className="dh-section dh-paths" aria-labelledby="dh-paths-title">
        <div className="dh-sechead">
          <span className="mono-label">START HERE · 阅读路径</span>
          <h2 id="dh-paths-title">三条路，按你今晚想做的事挑。</h2>
        </div>
        <div className="dh-paths__grid">
          {PATHS.map((path) => {
            const pathMinutes = minutes(path.slugs);
            return (
              <article className="dh-path" key={path.no}>
                <div className="dh-path__top">
                  <span className="dh-path__no">{path.no}</span>
                  <span className="dh-path__meta">
                    {path.slugs.length} 章 · 约 {pathMinutes} 分钟
                  </span>
                </div>
                <h3>{path.title}</h3>
                <p>{path.text}</p>
                <ul>
                  {path.slugs.map((slug) => {
                    const doc = getDoc(slug);
                    if (!doc) return null;
                    return (
                      <li key={slug}>
                        <Link to={`/docs/${slug}`}>
                          <span>{String(doc.order).padStart(2, "0")}</span>
                          {doc.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <footer>
                  <span>{pathMinutes} 分钟</span>
                  <span>{path.slugs.length} 节</span>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      <section className="dh-section dh-index" aria-labelledby="dh-index-title">
        <div className="dh-sechead">
          <span className="mono-label">THE MANUAL · 全部章节</span>
          <h2 id="dh-index-title">十五章，按工序排好。</h2>
        </div>

        <div className="dh-groups">
          {docGroups.map((group, groupIndex) => (
            <section className="dh-group" key={group.id} aria-labelledby={`dh-group-${group.id}`}>
              <div className="dh-group__intro">
                <span className="dh-group__no">{String(groupIndex + 1).padStart(2, "0")}</span>
                <div>
                  <span className="mono-label">{group.latin}</span>
                  <h3 id={`dh-group-${group.id}`}>{group.label}</h3>
                  <p>{group.summary}</p>
                </div>
                <span className="dh-group__count">
                  {group.docs.length} 篇 · {minutes(group.docs.map((d) => d.slug))} 分钟
                </span>
              </div>

              <ol className="dh-group__docs">
                {group.docs.map((doc) => (
                  <li key={doc.slug}>
                    <Link to={`/docs/${doc.slug}`} className="dh-doc">
                      <span className="dh-doc__no">{String(doc.order).padStart(2, "0")}</span>
                      <span className="dh-doc__main">
                        <span className="dh-doc__latin">{doc.latin}</span>
                        <strong>{doc.title}</strong>
                        <small>{doc.lede}</small>
                      </span>
                      <span className="dh-doc__min">
                        {doc.minutes}
                        <em>min</em>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>

      <footer className="dh-end">
        <div>
          <span className="mono-label">SYNC · {SYNCED}</span>
          <p>
            依据 Agent Sprite Forge {EDITION}{" "}
            公开资料、指南与实测记录整理。示例中的数字来自对应版本的运行记录，手与脸请始终放大检查。
          </p>
        </div>
        <div className="dh-end__links">
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            官方项目页
          </a>
          <Link to="/docs/releases">版本记录</Link>
          <Link to="/docs/limits">已知限制</Link>
        </div>
      </footer>
    </div>
  );
}

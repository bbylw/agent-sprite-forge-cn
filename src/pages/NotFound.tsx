import { usePageMeta, Link } from "../lib/router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { LogoMark } from "../components/ui/Logo";

export function NotFound() {
  usePageMeta("404 — Agent Sprite Forge", "这个像素格子是空的。", "/404");
  return (
    <>
      <SiteHeader />
      <main id="main" className="notfound">
        <div className="container notfound__inner">
          <LogoMark size={56} />
          <span className="mono-label">ERROR 404 · EMPTY CELL</span>
          <h1>这一格没有像素。</h1>
          <p>地址可能已经移动，或者从未被画出来。回到首页，或者翻翻手册。</p>
          <div className="notfound__actions">
            <Link to="/" className="btn btn--ember">
              回到首页
            </Link>
            <Link to="/docs" className="btn btn--ghost">
              打开手册
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

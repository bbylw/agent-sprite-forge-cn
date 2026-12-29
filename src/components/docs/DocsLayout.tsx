import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { allDocs, docGroups, type DocEntry, type Heading } from "../../data/docs";
import { EDITION, RELEASE_DATE, REPO_URL, SITE_LICENSE } from "../../data/meta";
import { searchShortcut } from "../../lib/platform";
import { Link, scrollToElement, useRoute } from "../../lib/router";
import { Brand } from "../ui/Logo";
import {
  ArrowUpIcon,
  CloseIcon,
  GitHubIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "../ui/Icons";
import { SearchDialog } from "./SearchDialog";
import { TocContext } from "./toc-context";

type Theme = "night" | "paper";
const THEME_KEY = "forge-docs-theme";

function readTheme(): Theme {
  if (typeof window === "undefined") return "night";
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "paper" || saved === "night") return saved;
  } catch {
    /* private mode */
  }
  return "night";
}

function setDocumentMeta(name: string, content: string) {
  const node = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (node) node.setAttribute("content", content);
}

function NavList({ activeSlug, onNavigate }: { activeSlug: string; onNavigate?: () => void }) {
  return (
    <nav className="docs-nav" aria-label="手册章节">
      {docGroups.map((group) => (
        <div className="docs-group" key={group.id}>
          <div className="docs-group__label">
            <span>{group.label}</span>
            <em>{group.latin}</em>
          </div>
          <ul>
            {group.docs.map((item) => {
              const active = item.slug === activeSlug;
              return (
                <li key={item.slug}>
                  <Link
                    to={`/docs/${item.slug}`}
                    className={`docs-link ${active ? "is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={onNavigate}
                  >
                    <span className="docs-link__no">{String(item.order).padStart(2, "0")}</span>
                    <span className="docs-link__title">{item.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsLayout({
  doc,
  toc,
  children,
}: {
  doc?: DocEntry;
  toc: Heading[];
  children: ReactNode;
}) {
  const route = useRoute();
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLElement | null>(null);
  const searchBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const activeSlug = doc?.slug ?? "";
  const tocKey = useMemo(() => toc.map((item) => item.id).join("|"), [toc]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }), 0);
  };

  const closeSearch = useCallback((restoreFocus = true) => {
    setSearchOpen(false);
    if (restoreFocus) {
      window.setTimeout(() => searchBtnRef.current?.focus({ preventScroll: true }), 0);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* private mode */
    }
    setDocumentMeta("theme-color", theme === "paper" ? "#efe6d4" : "#0b0a08");
    setDocumentMeta("color-scheme", theme === "paper" ? "light" : "dark");
    return () => {
      setDocumentMeta("theme-color", "#0b0a08");
      setDocumentMeta("color-scheme", "dark");
    };
  }, [theme]);

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [route.path]);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const next = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${next.toFixed(4)})`;
      }
      setScrolled(y > 8);

      const marker = Math.min(170, window.innerHeight * 0.3);
      let current = "";
      for (const heading of toc) {
        const node = document.getElementById(heading.id);
        if (node && node.getBoundingClientRect().top <= marker) current = heading.id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [toc, tocKey, route.path]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => drawerCloseRef.current?.focus(), 30);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }), 0);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const nodes = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  useEffect(() => {
    const link = document.querySelector<HTMLElement>(".docs-side .docs-link.is-active");
    link?.scrollIntoView({ block: "nearest" });
  }, [activeSlug]);

  const jumpToHeading = useCallback((id: string) => {
    if (scrollToElement(id)) setActiveId(id);
  }, []);

  const toggleTheme = () => setTheme((value) => (value === "night" ? "paper" : "night"));
  const tocForContext = useMemo(() => toc, [tocKey, toc]);
  const isHome = !doc;

  return (
    <div className={`docs-root ${isHome ? "docs-root--home" : ""}`} data-docs-theme={theme}>
      <header className={`docs-head ${scrolled ? "is-scrolled" : ""}`}>
        <div className="docs-head__inner">
          <Link to="/" className="docs-head__brand" aria-label="回到首页">
            <Brand />
          </Link>
          <span className="docs-head__divider" aria-hidden="true" />
          <span className="docs-head__label">锻造手册</span>

          <button
            ref={searchBtnRef}
            type="button"
            className="docs-searchbtn"
            onClick={() => setSearchOpen(true)}
            aria-label="搜索手册"
            aria-haspopup="dialog"
          >
            <SearchIcon size={16} />
            <span>搜索手册…</span>
            <kbd>{searchShortcut}</kbd>
          </button>

          <div className="docs-head__actions">
            <button
              type="button"
              className="docs-iconbtn"
              onClick={toggleTheme}
              aria-label={theme === "night" ? "切换到纸质主题" : "切换到夜间主题"}
              title={theme === "night" ? "纸质主题" : "夜间主题"}
            >
              {theme === "night" ? <SunIcon size={17} /> : <MoonIcon size={17} />}
            </button>
            <a
              className="docs-iconbtn docs-iconbtn--gh"
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="在 GitHub 打开 0x0funky/agent-sprite-forge"
              title="GitHub 官方项目"
            >
              <GitHubIcon size={17} />
            </a>
            <Link to="/" className="docs-head__home">
              回到首页
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="docs-iconbtn docs-burger"
              onClick={() => setDrawerOpen(true)}
              aria-label="打开手册目录"
              aria-expanded={drawerOpen}
              aria-controls="docs-drawer"
            >
              <MenuIcon size={19} />
            </button>
          </div>
        </div>
        <div className="docs-progress" aria-hidden="true">
          <i ref={progressRef} />
        </div>
      </header>

      <div className={`docs-layout ${isHome ? "docs-layout--home" : ""}`}>
        {!isHome && (
          <aside className="docs-side" aria-label="手册目录">
            <div className="docs-side__scroll">
              <div className="docs-side__head">
                <span className="mono-label">CONTENTS</span>
                <span>
                  {allDocs.length} 篇 · {EDITION}
                </span>
              </div>
              <NavList activeSlug={activeSlug} />
            </div>
            <div className="docs-side__foot">
              <span className="mono-label">EDITION</span>
              <div className="docs-side__ver">
                <span>
                  {EDITION.replace(/^v/, "")} · {RELEASE_DATE}
                </span>
                <em>{SITE_LICENSE}</em>
              </div>
              <p>Master · Motion · Pixel · World</p>
            </div>
          </aside>
        )}

        <main id="main" className="docs-main" tabIndex={-1}>
          <TocContext.Provider value={tocForContext}>{children}</TocContext.Provider>
        </main>

        {!isHome && (
          <aside className="docs-toc" aria-label="本页目录">
            <div className="docs-toc__inner">
              <span className="mono-label">ON THIS PAGE</span>
              {toc.length > 0 ? (
                <ul>
                  {toc.map((heading, index) => (
                    <li key={heading.id}>
                      <button
                        type="button"
                        className={activeId === heading.id ? "is-active" : ""}
                        onClick={() => jumpToHeading(heading.id)}
                      >
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {heading.text}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="docs-toc__start">
                  <p>第一次来？按这个顺序，三篇就能跑通第一张母图。</p>
                  <Link to="/docs/why">01 为什么是 Agent Sprite Forge</Link>
                  <Link to="/docs/install">02 安装与运行</Link>
                  <Link to="/docs/which-ai">03 选哪家 AI</Link>
                </div>
              )}
              <button
                type="button"
                className="docs-toc__top"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <ArrowUpIcon size={13} />
                回到顶部
              </button>
            </div>
          </aside>
        )}
      </div>

      {drawerOpen && !isHome && (
        <div className="docs-drawer" id="docs-drawer">
          <div className="docs-drawer__backdrop" onClick={closeDrawer} />
          <div
            className="docs-drawer__panel"
            role="dialog"
            aria-modal="true"
            aria-label="手册目录"
            ref={drawerRef}
          >
            <div className="docs-drawer__head">
              <Brand />
              <button
                ref={drawerCloseRef}
                type="button"
                className="docs-iconbtn"
                onClick={closeDrawer}
                aria-label="关闭手册目录"
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <div className="docs-drawer__scroll">
              <NavList activeSlug={activeSlug} onNavigate={() => setDrawerOpen(false)} />
            </div>
            <div className="docs-drawer__foot">
              <span>
                {allDocs.length} 篇 · {EDITION}
              </span>
              <Link to="/" onClick={() => setDrawerOpen(false)}>
                回到首页
              </Link>
            </div>
          </div>
        </div>
      )}

      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </div>
  );
}

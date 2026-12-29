import { useEffect, useRef, useState } from "react";
import { prefetchDocs } from "../App";
import { REPO_URL, EDITION, SITE_LICENSE, SITE_STARS, SITE_YEAR } from "../data/meta";
import { Link, useRoute } from "../lib/router";
import { Brand } from "./ui/Logo";
import { CloseIcon, GitHubIcon, MenuIcon } from "./ui/Icons";

const NAV = [
  { id: "specimens", label: "产物", no: "01" },
  { id: "bench", label: "工坊", no: "02" },
  { id: "pixel", label: "像素实验", no: "03" },
  { id: "worlds", label: "实机世界", no: "04" },
  { id: "routes", label: "选哪家 AI", no: "05" },
  { id: "install", label: "开炉", no: "06" },
];

export function SiteHeader() {
  const route = useRoute();
  const isHome = route.path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      setScrolled(window.scrollY > 12);
      if (!isHome) {
        setActiveId("");
        return;
      }
      const marker = Math.min(180, window.innerHeight * 0.32);
      let current = "";
      for (const item of NAV) {
        const node = document.getElementById(item.id);
        if (node && node.getBoundingClientRect().top <= marker) current = item.id;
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
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 30);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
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
      document.body.style.overflow = previous;
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }), 0);
  };

  return (
    <>
      <header className={`sitehead ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container sitehead__inner">
          <Link to="/" className="sitehead__brand" aria-label="Agent Sprite Forge 首页">
            <Brand />
          </Link>

          <nav className="sitehead__nav" aria-label="页内章节">
            {NAV.map((item) => (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                className={isHome && activeId === item.id ? "is-active" : ""}
                aria-current={isHome && activeId === item.id ? "location" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="sitehead__actions">
            <a
              className="head-star"
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="在 GitHub 查看 Agent Sprite Forge"
            >
              <GitHubIcon size={15} />
              <span>{SITE_STARS}</span>
            </a>
            <Link
              to="/docs"
              className="head-docs"
              onMouseEnter={prefetchDocs}
              onFocus={prefetchDocs}
            >
              读手册
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="head-burger"
              onClick={() => setOpen(true)}
              aria-label="打开菜单"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          className="mobmenu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="站点导航"
          ref={drawerRef}
        >
          <div className="mobmenu__top">
            <Brand compact />
            <button
              ref={closeRef}
              type="button"
              className="mobmenu__close"
              onClick={close}
              aria-label="关闭菜单"
            >
              <CloseIcon size={20} />
            </button>
          </div>
          <nav className="mobmenu__nav" aria-label="移动端章节">
            {NAV.map((item) => (
              <Link key={item.id} to={`/#${item.id}`} onClick={close}>
                <span>{item.no}</span>
                <strong>{item.label}</strong>
              </Link>
            ))}
          </nav>
          <div className="mobmenu__foot">
            <Link
              to="/docs"
              className="btn btn--ember"
              onClick={close}
              onMouseEnter={prefetchDocs}
              onFocus={prefetchDocs}
            >
              打开手册
            </Link>
            <a className="btn btn--ghost" href={REPO_URL} target="_blank" rel="noreferrer">
              <GitHubIcon size={16} />
              GitHub · {SITE_STARS}
            </a>
            <p>
              {SITE_LICENSE} 开源 · {EDITION} · {SITE_YEAR}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}

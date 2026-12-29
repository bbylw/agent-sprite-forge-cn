import { useEffect } from "react";
import { usePageMeta } from "../lib/router";
import { SiteHeader } from "../components/SiteHeader";
import { Hero } from "../components/landing/Hero";
import { Specimens } from "../components/landing/Specimens";
import { ForgeBench } from "../components/landing/ForgeBench";
import { PixelLab } from "../components/landing/PixelLab";
import { Worlds } from "../components/landing/Worlds";
import { AiRoutes } from "../components/landing/AiRoutes";
import { QuickStart } from "../components/landing/QuickStart";
import { SiteFooter } from "../components/SiteFooter";

export function LandingPage() {
  usePageMeta(
    "Agent Sprite Forge — 把一句话，锻成能玩的像素世界",
    "给 Claude Code、Codex、Grok 与 Antigravity 的 2D 游戏美术技能包：角色、动作、会转的物体、八方向行走、会呼吸的地图，直到一个能在浏览器里直接玩的 HTML 游戏。",
    "/",
  );

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    document.documentElement.classList.add("has-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-reveal");
    };
  }, []);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Specimens />
        <ForgeBench />
        <PixelLab />
        <Worlds />
        <AiRoutes />
        <QuickStart />
      </main>
      <SiteFooter />
    </>
  );
}

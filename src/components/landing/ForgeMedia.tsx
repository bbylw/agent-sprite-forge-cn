import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "../../lib/hooks";
import { media } from "../../lib/media";
import type { MediaAsset } from "../../data/site";

type ForgeMediaProps = {
  asset: MediaAsset;
  alt: string;
  className?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
};

/**
 * Image or silent looping video. Videos only play while visible and on-screen;
 * they pause off-screen, in background tabs, and for prefers-reduced-motion.
 */
export function ForgeMedia({
  asset,
  alt,
  className = "",
  fit = "cover",
  priority = false,
}: ForgeMediaProps) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || asset.kind !== "video") return;
    if (reduced) {
      video.pause();
      return;
    }
    const sync = () => {
      if (inView && !document.hidden) {
        video.play().catch(() => {
          /* autoplay can be refused; the poster stays visible */
        });
      } else {
        video.pause();
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [inView, reduced, asset.kind, asset.src]);

  if (asset.kind === "video") {
    return (
      <div ref={ref} className={`fmedia ${className}`.trim()}>
        <video
          key={asset.src}
          ref={videoRef}
          className="fmedia__el"
          style={{ objectFit: fit }}
          src={media(asset.src)}
          poster={asset.poster ? media(asset.poster) : undefined}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          tabIndex={-1}
        />
      </div>
    );
  }

  return (
    <div ref={ref} className={`fmedia ${className}`.trim()}>
      <img
        className="fmedia__el"
        style={{ objectFit: fit }}
        src={media(asset.src)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    </div>
  );
}

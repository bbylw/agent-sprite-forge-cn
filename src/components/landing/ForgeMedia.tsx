import { useCallback, useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "../../lib/hooks";
import { media } from "../../lib/media";
import type { MediaAsset } from "../../data/site";

type ForgeMediaProps = {
  asset: MediaAsset;
  alt: string;
  className?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  paused?: boolean;
  onMediaNode?: (node: HTMLImageElement | HTMLVideoElement | null) => void;
};

/**
 * Image or silent looping video. Videos lazily attach their src near the viewport
 * and only play while visible, on-screen, unpaused, and without reduced-motion.
 */
export function ForgeMedia({
  asset,
  alt,
  className = "",
  fit = "cover",
  priority = false,
  paused = false,
  onMediaNode,
}: ForgeMediaProps) {
  const reduced = useReducedMotion();
  const { ref: playRef, inView } = useInView<HTMLDivElement>("0px", 0.08);
  const { ref: nearRef, entered: nearEntered } = useInView<HTMLDivElement>("260px 0px", 0.01);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldLoad = priority || nearEntered;

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      playRef.current = node;
      nearRef.current = node;
    },
    [playRef, nearRef],
  );

  const setVideoRef = useCallback(
    (node: HTMLVideoElement | null) => {
      videoRef.current = node;
      onMediaNode?.(node);
    },
    [onMediaNode],
  );

  const setImgRef = useCallback(
    (node: HTMLImageElement | null) => {
      onMediaNode?.(node);
    },
    [onMediaNode],
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video || asset.kind !== "video") return;
    if (!shouldLoad || reduced || paused) {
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
  }, [inView, reduced, paused, shouldLoad, asset.kind, asset.src]);

  if (asset.kind === "video") {
    return (
      <div ref={setRefs} className={`fmedia ${className}`.trim()}>
        <video
          key={asset.src}
          ref={setVideoRef}
          className="fmedia__el"
          style={{ objectFit: fit }}
          src={shouldLoad ? media(asset.src) : undefined}
          poster={asset.poster ? media(asset.poster) : undefined}
          muted
          loop
          playsInline
          preload={priority ? "metadata" : "none"}
          aria-label={alt}
          tabIndex={-1}
        />
      </div>
    );
  }

  return (
    <div ref={setRefs} className={`fmedia ${className}`.trim()}>
      <img
        ref={setImgRef}
        className="fmedia__el"
        style={{ objectFit: fit }}
        src={media(asset.src)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        draggable={false}
      />
    </div>
  );
}

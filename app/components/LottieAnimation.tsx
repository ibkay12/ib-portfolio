"use client";

import { useEffect, useRef, useState } from "react";
import type { AnimationItem } from "lottie-web";

/**
 * Plays a Lottie (.json) animation as SVG, looping.
 * a11y: labelled as an image; visible pause/play button (same as LoopingVideo);
 * no autoplay when reduced motion is requested (first frame shows instead).
 */
/** Where to draw the animation over an image, as % of the image's box. */
export type LottieOverlay = { left: number; top: number; width: number };

export function LottieAnimation({ src, label, ratio, overlay }: { src: string; label: string; ratio: string; overlay?: LottieOverlay }) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const box = boxRef.current;
    if (!box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (cancelled) return;
      const anim = lottie.loadAnimation({ container: box, renderer: "svg", loop: true, autoplay: !reduce, path: src });
      anim.addEventListener("DOMLoaded", () => {
        // The drawing is decorative inside a labelled image; hide its SVG internals.
        box.querySelector("svg")?.setAttribute("aria-hidden", "true");
        setPlaying(!anim.isPaused);
      });
      animRef.current = anim;
    });

    return () => {
      cancelled = true;
      animRef.current?.destroy();
      animRef.current = null;
    };
  }, [src]);

  function toggle() {
    const a = animRef.current;
    if (!a) return;
    if (a.isPaused) { a.play(); setPlaying(true); }
    else { a.pause(); setPlaying(false); }
  }

  return (
    <span style={overlay ? { position: "absolute", inset: 0, pointerEvents: "none" } : { display: "block", position: "relative" }}>
      <span
        ref={boxRef}
        role="img"
        aria-label={label}
        style={overlay
          ? { position: "absolute", left: `${overlay.left}%`, top: `${overlay.top}%`, width: `${overlay.width}%`, aspectRatio: ratio, background: "#fff" } // covers the still list underneath
          : { display: "block", width: "100%", aspectRatio: ratio }}
      />
      <button type="button" className="video-toggle" style={{ pointerEvents: "auto" }} onClick={toggle} aria-label={playing ? "Pause animation" : "Play animation"}>
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="currentColor" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="currentColor" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 2.5v11a.5.5 0 0 0 .77.42l8.5-5.5a.5.5 0 0 0 0-.84l-8.5-5.5A.5.5 0 0 0 4 2.5z" fill="currentColor" /></svg>
        )}
      </button>
    </span>
  );
}

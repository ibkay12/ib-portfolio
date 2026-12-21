"use client";

import { useEffect, useRef, useState } from "react";
import type { Rive as RiveInstance } from "@rive-app/canvas";

/**
 * Plays a Rive (.riv) animation on a canvas.
 * a11y: the canvas is labelled as an image; a visible pause/play button
 * (same as LoopingVideo); no autoplay when reduced motion is requested.
 */
export function RiveAnimation({
  src,
  label,
  stateMachine,
  artboard,
}: {
  src: string;
  label: string;
  stateMachine?: string;
  artboard?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const riveRef = useRef<RiveInstance | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ratio, setRatio] = useState<string>("16 / 10");

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("@rive-app/canvas").then(({ Rive, Layout, Fit, Alignment }) => {
      if (cancelled) return;
      const r = new Rive({
        src,
        canvas,
        artboard,
        stateMachines: stateMachine,
        autoplay: !reduce,
        layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
        onLoad: () => {
          const b = r.bounds;
          if (b) setRatio(`${b.maxX - b.minX} / ${b.maxY - b.minY}`);
          r.resizeDrawingSurfaceToCanvas();
          setPlaying(r.isPlaying);
        },
        onPlay: () => setPlaying(true),
        onPause: () => setPlaying(false),
        onStop: () => setPlaying(false),
      });
      riveRef.current = r;
    });

    const onResize = () => riveRef.current?.resizeDrawingSurfaceToCanvas();
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      riveRef.current?.cleanup();
      riveRef.current = null;
    };
  }, [src, stateMachine, artboard]);

  function toggle() {
    const r = riveRef.current;
    if (!r) return;
    if (r.isPlaying) r.pause();
    else r.play();
  }

  return (
    <span style={{ display: "block", position: "relative" }}>
      <canvas ref={canvasRef} role="img" aria-label={label} style={{ width: "100%", aspectRatio: ratio, display: "block" }} />
      <button type="button" className="video-toggle" onClick={toggle} aria-label={playing ? "Pause animation" : "Play animation"}>
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="currentColor" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="currentColor" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 2.5v11a.5.5 0 0 0 .77.42l8.5-5.5a.5.5 0 0 0 0-.84l-8.5-5.5A.5.5 0 0 0 4 2.5z" fill="currentColor" /></svg>
        )}
      </button>
    </span>
  );
}

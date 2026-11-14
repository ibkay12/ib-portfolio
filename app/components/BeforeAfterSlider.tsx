"use client";

import { useId, useState } from "react";
import { MediaFrame } from "./MediaFrame";

type Side = { src: string; alt: string; placeholder?: boolean };

export function BeforeAfterSlider({
  before,
  after,
  caption,
}: {
  before: Side;
  after: Side;
  caption?: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <figure style={{ margin: "0 0 4rem" }}>
      <div
        style={{
          position: "relative",
          borderRadius: 12,
          overflow: "hidden",
          userSelect: "none",
          border: "1px solid var(--border)",
        }}
      >
        {/* After sits underneath, full width */}
        <div aria-hidden={true} style={{ position: "absolute", inset: 0 }}>
          <MediaFrame
            src={after.src}
            alt={after.alt}
            placeholder={after.placeholder}
            kind="image"
            style={{ width: "100%", height: "100%", objectFit: "cover", aspectRatio: "auto" }}
          />
        </div>

        {/* Before clipped to slider position, on top */}
        <div
          aria-hidden={true}
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
          }}
        >
          <MediaFrame
            src={before.src}
            alt={before.alt}
            placeholder={before.placeholder}
            kind="image"
            style={{ width: "100%", height: "100%", objectFit: "cover", aspectRatio: "auto" }}
          />
        </div>

        {/* Spacer to establish the frame's own aspect/height, matched to the placeholder aspect ratio */}
        <div style={{ aspectRatio: "16 / 10", position: "relative" }} />

        <label htmlFor={id} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>
          Drag to compare before and after
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="compare-range"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            margin: 0,
            opacity: 0,
            cursor: "ew-resize",
            zIndex: 3,
          }}
        />

        {/* Divider + handle, visually follows the input's value */}
        <div
          aria-hidden={true}
          className="compare-divider"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${pos}%`,
            width: 2,
            background: "#fff",
            boxShadow: "0 0 0 1px rgba(0,0,0,0.15)",
            transform: "translateX(-1px)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        >
          <div
            className="compare-handle"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#fff",
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              color: "var(--text)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
            }}
          >
            ↔
          </div>
        </div>

        <span
          aria-hidden={true}
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            fontSize: 11,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#fff",
            background: "rgba(20,20,20,0.82)",
            padding: "4px 10px",
            borderRadius: 20,
            zIndex: 2,
          }}
        >
          Before
        </span>
        <span
          aria-hidden={true}
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            fontSize: 11,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#fff",
            background: "rgba(20,20,20,0.82)",
            padding: "4px 10px",
            borderRadius: 20,
            zIndex: 2,
          }}
        >
          After
        </span>
      </div>
      {caption && (
        <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.75rem", letterSpacing: "0.02em", textAlign: "center" }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

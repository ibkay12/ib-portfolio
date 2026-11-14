"use client";

import { useId, useState } from "react";
import { MediaFrame } from "./MediaFrame";

type Annotation = { x: number; y: number; label: string };

export function AnnotatedImage({
  src,
  alt,
  placeholder,
  annotations,
  caption,
}: {
  src: string;
  alt: string;
  placeholder?: boolean;
  annotations: Annotation[];
  caption?: string;
}) {
  return (
    <figure style={{ marginTop: "1.25rem", marginBottom: 0 }}>
      <div style={{ position: "relative", borderRadius: 12, overflow: "hidden" }}>
        <MediaFrame src={src} alt={alt} placeholder={placeholder} kind="image" />
        {annotations.map((a, i) => (
          <AnnotationMarker key={i} index={i + 1} x={a.x} y={a.y} label={a.label} />
        ))}
      </div>
      {caption && (
        <figcaption style={{ fontSize: 12, color: "var(--muted)", marginTop: "0.5rem", letterSpacing: "0.02em", textAlign: "center" }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function AnnotationMarker({ index, x, y, label }: { index: number; x: number; y: number; label: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}>
      <button
        type="button"
        aria-label={`Annotation ${index}`}
        aria-describedby={id}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        style={{
          width: 24,
          height: 24,
          borderRadius: "50%",
          background: "var(--accent)",
          color: "#fff",
          fontSize: 11,
          fontWeight: 600,
          border: "2px solid #fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
        }}
      >
        <span aria-hidden="true">{index}</span>
      </button>
      <div
        role="tooltip"
        id={id}
        hidden={!open}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        style={{
          position: "absolute",
          top: "calc(100% + 8px)",
          left: "50%",
          transform: "translateX(-50%)",
          background: "var(--text)",
          color: "var(--bg)",
          fontSize: 12.5,
          lineHeight: 1.5,
          padding: "0.5rem 0.75rem",
          borderRadius: 6,
          width: 220,
          textAlign: "left",
          zIndex: 10,
        }}
      >
        {label}
      </div>
    </div>
  );
}

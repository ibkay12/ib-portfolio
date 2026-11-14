import type { CSSProperties } from "react";

type MediaFrameProps = {
  src: string;
  alt: string;
  placeholder?: boolean;
  kind?: "image" | "video";
  style?: CSSProperties;
};

export function MediaFrame({ src, alt, placeholder, kind = "image", style }: MediaFrameProps) {
  if (placeholder) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{
          aspectRatio: "16 / 10",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px dashed var(--border)",
          borderRadius: 12,
          background: "var(--bg)",
          color: "var(--muted)",
          fontSize: 12.5,
          letterSpacing: "0.02em",
          textAlign: "center",
          padding: "1.5rem",
          ...style,
        }}
      >
        [{alt}]
      </div>
    );
  }

  if (kind === "video") {
    return (
      <video
        src={src}
        controls
        aria-label={alt}
        style={{ width: "100%", display: "block", background: "var(--border)", ...style }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      style={{ width: "100%", display: "block", background: "var(--border)", ...style }}
    />
  );
}

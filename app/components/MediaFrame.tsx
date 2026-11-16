"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Part of the image to show inline, as fractions of its width/height (0 to 1).
    The full image still opens when clicked. */
export type Crop = { x: number; y: number; w: number; h: number; imageRatio: number };

type MediaFrameProps = {
  src: string;
  crop?: Crop;
  /** Skip the white panel, e.g. when several crops share one panel. */
  bare?: boolean;
  /** Let the screenshot run off the panel's right and bottom edges. */
  bleed?: boolean;
  alt: string;
  placeholder?: boolean;
  kind?: "image" | "video";
  style?: CSSProperties;
};

export function MediaFrame({ src, alt, placeholder, kind = "image", style, crop, bare, bleed }: MediaFrameProps) {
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

  return <ExpandableImage src={src} alt={alt} style={style} crop={crop} bare={bare} bleed={bleed} />;
}

/**
 * An image that opens full screen when clicked or activated with Enter/Space.
 * Uses the native <dialog> element: it traps focus, closes on Esc, and makes
 * the rest of the page inert. Focus goes back to the image when it closes.
 */
function ExpandableImage({ src, alt, style, crop, bare, bleed }: { src: string; alt: string; style?: CSSProperties; crop?: Crop; bare?: boolean; bleed?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden"; // no background scrolling
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) {
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="media-expand"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "none",
          cursor: "zoom-in",
          borderRadius: (style?.borderRadius as number | string | undefined) ?? 12,
        }}
      >
        {/* The image's alt text is the button's name; "View larger" is added
            so screen reader users know what activating it does. */}
        {crop ? (
          // Zoomed-in view: a window onto part of the image, framed like the
          // full-size mockups (white panel, ~3% padding, soft shadow on the screen).
          <span className={bare ? undefined : bleed ? "media-frame media-frame--bleed" : "media-frame"} style={{ display: "block", borderRadius: style?.borderRadius ?? 12 }}>
          <span
            className="media-frame-screen"
            style={{ aspectRatio: `${crop.w * crop.imageRatio} / ${crop.h}` }}
          >
            <img
              src={src}
              alt={alt}
              style={{
                position: "absolute",
                width: `${100 / crop.w}%`,
                maxWidth: "none",
                left: `${(-crop.x / crop.w) * 100}%`,
                top: `${(-crop.y / crop.h) * 100}%`,
              }}
            />
          </span>
          </span>
        ) : (
          <img
            src={src}
            alt={alt}
            style={{ width: "100%", display: "block", background: "var(--border)", ...style }}
          />
        )}
        <span className="sr-only">, view larger</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        className="media-lightbox"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          // Clicking the dark backdrop (the dialog itself, not the image) closes it.
          if (e.target === e.currentTarget) close();
        }}
      >
        <button type="button" className="media-lightbox-close" onClick={close} aria-label="Close larger image">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        {open && <img src={src} alt={alt} className="media-lightbox-img" />}
      </dialog>
    </>
  );
}

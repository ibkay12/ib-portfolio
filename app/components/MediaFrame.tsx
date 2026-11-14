"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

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

  return <ExpandableImage src={src} alt={alt} style={style} />;
}

/**
 * An image that opens full screen when clicked or activated with Enter/Space.
 * Uses the native <dialog> element: it traps focus, closes on Esc, and makes
 * the rest of the page inert. Focus goes back to the image when it closes.
 */
function ExpandableImage({ src, alt, style }: { src: string; alt: string; style?: CSSProperties }) {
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
        <img
          src={src}
          alt={alt}
          style={{ width: "100%", display: "block", background: "var(--border)", ...style }}
        />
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

"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

export default function BagGallery({ images, alt }: { images: string[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <section style={{ display: "grid", gap: 12 }}>
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(index)}
            aria-label={alt}
            style={{ border: 0, padding: 0, background: "none", cursor: "zoom-in", width: index ? "38%" : "100%" }}
          >
            <span className="prints-card-image" style={{ display: "flex" }}>
              <img src={src} alt={alt} loading={index ? "lazy" : undefined} />
            </span>
          </button>
        ))}
      </section>
      {open !== null && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(null)}
          style={{
            position: "fixed", inset: 0, zIndex: 1000, background: "rgba(20,18,16,.92)",
            display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
          }}
        >
          <button
            type="button" aria-label="Close" onClick={() => setOpen(null)}
            style={{ position: "absolute", top: 16, right: 20, background: "none", border: 0, color: "#fff", fontSize: 36, cursor: "pointer" }}
          >×</button>
          {images.length > 1 && (
            <button
              type="button" aria-label="Previous"
              onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }}
              style={{ position: "absolute", left: 12, background: "none", border: 0, color: "#fff", fontSize: 44, cursor: "pointer" }}
            >‹</button>
          )}
          <img
            src={images[open]} alt={alt}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "92vw", maxHeight: "88vh", objectFit: "contain", boxShadow: "0 24px 80px rgba(0,0,0,.5)" }}
          />
          {images.length > 1 && (
            <button
              type="button" aria-label="Next"
              onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }}
              style={{ position: "absolute", right: 12, background: "none", border: 0, color: "#fff", fontSize: 44, cursor: "pointer" }}
            >›</button>
          )}
        </div>,
        document.body,
      )}
    </>
  );
}

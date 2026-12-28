"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./gallery.module.css";

export type GalleryWork = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  sold: boolean;
  available: boolean;
  imageUrl: string;
  alt: string;
  href: string;
  aspect: number;
};

export type GalleryLabels = {
  eyebrow: string;
  heading: string;
  scrollHint: string;
  sold: string;
  available: string;
  open: string;
};

/**
 * Scroll-driven 3D gallery wall, modelled on the "walk the gallery"
 * demo sites: the paintings hang on the inside of a cylinder, page
 * scroll moves the camera along the wall, the centred work faces the
 * visitor flat while its neighbours curve away in perspective.
 *
 * Pure CSS 3D transforms driven from requestAnimationFrame with lerp
 * smoothing — no libraries. Transforms are written straight to the
 * DOM nodes so React only re-renders when the centred work changes.
 */
export default function GalleryWall({
  works,
  labels,
}: {
  works: GalleryWork[];
  labels: GalleryLabels;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const hintRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || works.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const STEP = 0.55; // radians of wall per painting
    let current = 0;
    let raf = 0;
    let running = true;

    const target = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return 0;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      return progress * (works.length - 1);
    };

    const frame = () => {
      if (!running) return;
      const goal = target();
      current += (goal - current) * 0.085;
      if (Math.abs(goal - current) < 0.0005) current = goal;

      const vw = track.clientWidth;
      const itemW = vw < 700 ? vw * 0.7 : Math.min(vw * 0.44, 520);
      const radius = (itemW * 1.18) / STEP;

      for (let i = 0; i < works.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const d = i - current;
        const angle = d * STEP;
        const x = Math.sin(angle) * radius;
        const z = -(1 - Math.cos(angle)) * radius;
        const rotY = (-angle * 180) / Math.PI;
        const ad = Math.abs(d);
        el.style.transform =
          `translate(-50%, -50%) translateX(${x.toFixed(1)}px) ` +
          `translateZ(${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`;
        el.style.opacity = ad > 2.6 ? "0" : String(Math.max(0, 1 - Math.max(0, ad - 1.7) * 0.9));
        el.style.visibility = ad > 2.8 ? "hidden" : "visible";
        el.style.zIndex = String(100 - Math.round(ad * 10));
        el.style.pointerEvents = ad < 1.6 ? "auto" : "none";
      }

      const nearest = Math.round(current);
      if (nearest !== activeRef.current) {
        activeRef.current = nearest;
        setActive(nearest);
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = current > 0.08 ? "0" : "1";
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
    };
  }, [works.length]);

  const work = works[active] ?? works[0];
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <>
      <div
        ref={trackRef}
        className={styles.track}
        style={{ height: `calc(100dvh + ${(works.length - 1) * 85}vh)` }}
      >
        <div className={styles.stage}>
          <div className={styles.heading} aria-hidden="true">
            <p className={styles.eyebrow}>{labels.eyebrow}</p>
            <h1 className={styles.title}>{labels.heading}</h1>
          </div>

          <div className={styles.wall}>
            {works.map((w, i) => (
              <Link
                key={w.slug}
                href={w.href}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={styles.frame}
                style={{ ["--ar" as string]: w.aspect }}
                aria-label={`${w.title}, ${w.year}${w.sold ? `, ${labels.sold}` : ""}`}
                tabIndex={i === active ? 0 : -1}
              >
                <span className={styles.mat}>
                  {/* Remote Supabase images; next/image domains are not
                      configured for every storage host, plain img is
                      what the rest of the site uses too. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={w.imageUrl}
                    alt={w.alt}
                    loading={i < 3 ? "eager" : "lazy"}
                    draggable={false}
                  />
                </span>
                {w.sold && <span className={styles.soldBadge}>{labels.sold}</span>}
              </Link>
            ))}
          </div>

          <div ref={hintRef} className={styles.hint} aria-hidden="true">
            <span>{labels.scrollHint}</span>
            <span className={styles.hintLine} />
          </div>

          {work && (
            <div className={styles.cardWrap}>
              <Link href={work.href} className={styles.card}>
                <span className={styles.counter}>
                  {pad(active)} / {pad(works.length - 1)}
                </span>
                <span className={styles.cardMain}>
                  <span className={styles.cardTitle}>{work.title}</span>
                  <span className={styles.cardMeta}>
                    {work.year} · {work.medium} · {work.size}
                  </span>
                </span>
                <span className={work.sold ? styles.statusSold : styles.statusAvailable}>
                  {work.sold ? labels.sold : labels.available}
                </span>
                <span className={styles.cardOpen}>
                  {labels.open} <span aria-hidden="true">↗</span>
                </span>
              </Link>
              <div className={styles.dots} aria-hidden="true">
                {works.map((w, i) => (
                  <span key={w.slug} className={i === active ? styles.dotActive : styles.dot} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reduced-motion / no-JS fallback: a plain grid of the same works. */}
      <div className={styles.grid}>
        <p className={styles.eyebrow}>{labels.eyebrow}</p>
        <h1 className={styles.gridTitle}>{labels.heading}</h1>
        <div className={styles.gridList}>
          {works.map((w) => (
            <Link key={w.slug} href={w.href} className={styles.gridItem}>
              <span className={styles.mat}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.imageUrl} alt={w.alt} loading="lazy" draggable={false} />
              </span>
              <span className={styles.gridMeta}>
                <strong>{w.title}</strong>
                <span>
                  {w.year} · {w.medium} · {w.size}
                  {w.sold ? ` · ${labels.sold}` : ""}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

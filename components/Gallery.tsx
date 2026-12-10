"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type Shot = { src: string; caption: string };

export default function Gallery({ shots, title, url, big = false }: { shots: Shot[]; title: string; url?: string; big?: boolean }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const many = shots.length > 1;
  const go = useCallback((d: number) => setActive((v) => (v + d + shots.length) % shots.length), [shots.length]);
  const uid = useId();
  const stageBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // The browser frame grows into place as it scrolls into view.
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "start 40%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce || !big ? 1 : 0.92, 1]);
  const tilt = useTransform(scrollYProgress, [0, 1], [reduce || !big ? 0 : 10, 0]);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (many && e.key === "ArrowRight") go(1);
      if (many && e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const back = stageBtn.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      back?.focus();
    };
  }, [open, many, go]);

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + shots.length) % shots.length;
    setActive(next);
    document.getElementById(`${uid}-t${next}`)?.focus();
  };

  const cur = shots[active];

  return (
    <div className="gallery">
      <motion.div ref={frame} className="frame" style={{ scale, rotateX: tilt, transformPerspective: 1400 }}>
        <div className="frame-bar">
          <span className="frame-dots" aria-hidden="true"><i /><i /><i /></span>
          {url && <span className="frame-url">{url}</span>}
          {many && <span className="frame-count">{active + 1} / {shots.length}</span>}
        </div>
        <button
          ref={stageBtn}
          type="button"
          className="stage"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge screenshot: ${cur.caption}`}
          id={`${uid}-panel`}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={cur.src}
              className="stage-img"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Blurred copy fills the letterbox so wide or tall screenshots don't leave flat bars. */}
              <Image src={cur.src} alt="" fill sizes="200px" quality={40} className="stage-backdrop" aria-hidden="true" />
              <Image
                src={cur.src}
                alt={`${title} — ${cur.caption}`}
                fill
                sizes="(max-width: 1100px) 100vw, 1100px"
                quality={90}
                style={{ objectFit: "contain", objectPosition: "center" }}
              />
            </motion.span>
          </AnimatePresence>
          <span className="zoom-hint" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="12" height="12"><path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            Enlarge
          </span>
        </button>
      </motion.div>

      {many && (
        <div className="thumbs" role="tablist" aria-label={`${title} screenshots`} onKeyDown={onTabKey}>
          {shots.map((s, i) => (
            <button
              key={s.src}
              id={`${uid}-t${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${uid}-panel`}
              tabIndex={i === active ? 0 : -1}
              className={`thumb${i === active ? " is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="thumb-img">
                <Image src={s.src} alt="" fill sizes="180px" style={{ objectFit: "cover", objectPosition: "top left" }} />
              </span>
              <span className="thumb-cap">{s.caption}</span>
              {i === active && <motion.span layoutId={`${uid}-bar`} className="thumb-bar" />}
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} — ${cur.caption}`}
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button ref={closeBtn} type="button" className="lb-btn lb-close" aria-label="Close" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
            {many && (
              <>
                <button type="button" className="lb-btn lb-prev" aria-label="Previous screenshot" onClick={(e) => { e.stopPropagation(); go(-1); }}>
                  <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button type="button" className="lb-btn lb-next" aria-label="Next screenshot" onClick={(e) => { e.stopPropagation(); go(1); }}>
                  <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </>
            )}
            <motion.div
              className="lb-body"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={cur.src} src={cur.src} alt={`${title} — ${cur.caption}`} />
              <span className="lb-cap">
                {cur.caption}
                {many ? ` · ${active + 1} / ${shots.length}` : ""}
                <span className="lb-hint"> · Esc to close{many ? ", ← → to browse" : ""}</span>
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type Shot = { src: string; caption: string };

export default function Gallery({ shots, title, url }: { shots: Shot[]; title: string; url?: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const many = shots.length > 1;
  const go = useCallback((d: number) => setActive((v) => (v + d + shots.length) % shots.length), [shots.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (many && e.key === "ArrowRight") go(1);
      if (many && e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, many, go]);

  const cur = shots[active];

  return (
    <div className="gallery">
      <div className="frame">
        <div className="bar">
          <i /><i /><i />
          {url && <span className="bar-url">{url}</span>}
        </div>
        <button type="button" className="stage" onClick={() => setOpen(true)} aria-label={`Enlarge: ${cur.caption}`}>
          <Image
            key={cur.src}
            src={cur.src}
            alt={`${title} — ${cur.caption}`}
            fill
            sizes="(max-width: 1100px) 100vw, 1080px"
            quality={90}
            priority={active === 0}
            style={{ objectFit: "contain", objectPosition: "top" }}
          />
          <span className="zoom-hint">⤢ Click to enlarge</span>
        </button>
      </div>

      {many && (
        <div className="thumbs" role="tablist">
          {shots.map((s, i) => (
            <button
              key={s.src}
              role="tab"
              aria-selected={i === active}
              className={`thumb${i === active ? " active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="thumb-img">
                <Image src={s.src} alt="" fill sizes="160px" style={{ objectFit: "cover", objectPosition: "top left" }} />
              </span>
              <span className="thumb-cap">{s.caption}</span>
            </button>
          ))}
        </div>
      )}

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setOpen(false)}>×</button>
          {many && (
            <>
              <button type="button" className="lb-nav prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
              <button type="button" className="lb-nav next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
            </>
          )}
          <div className="lb-body" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cur.src} alt={`${title} — ${cur.caption}`} />
            <span className="lb-count">{cur.caption}{many ? ` · ${active + 1} / ${shots.length}` : ""}</span>
          </div>
        </div>
      )}
    </div>
  );
}

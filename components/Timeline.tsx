"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "motion/react";

type Item = { when: string; role: string; company: string; where: string; points: string[] };

const EASE = [0.22, 1, 0.36, 1] as const;

function Entry({ e, i }: { e: Item; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: "0px 0px -45% 0px" });
  const current = /present/i.test(e.when);

  return (
    <li ref={ref} className={`tl-item${lit ? " is-lit" : ""}`}>
      <span className="tl-dot" aria-hidden="true" />
      <motion.div
        className="tl-when"
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <span>{e.when}</span>
        {current && <span className="tl-now">Current</span>}
      </motion.div>
      <motion.div
        className="tl-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
      >
        <div className="tl-top">
          <h3>{e.role}</h3>
          <span className="tl-co">{e.company}</span>
        </div>
        <p className="tl-where">{e.where}</p>
        <ul className="tl-points">
          {e.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>
        <span className="tl-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
      </motion.div>
    </li>
  );
}

/** Vertical timeline; the rail fills as the reader scrolls through it. */
export default function Timeline({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="tl">
      <span className="tl-rail" aria-hidden="true">
        <motion.span className="tl-fill" style={{ scaleY: fill }} />
      </span>
      {items.map((e, i) => <Entry key={e.company} e={e} i={i} />)}
    </ol>
  );
}

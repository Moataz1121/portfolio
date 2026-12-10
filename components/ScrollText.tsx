"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span className="st-word" style={{ opacity }}>
      {children}{" "}
    </motion.span>
  );
}

/** A statement whose words light up one by one as it scrolls through the viewport. */
export default function ScrollText({ text, accent = [] }: { text: string; accent?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");

  if (reduce) return <p className="statement">{text}</p>;

  return (
    <p ref={ref} className="statement">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const start = i / words.length;
          const el = (
            <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
              {w}
            </Word>
          );
          return accent.includes(w.replace(/[^\w-]/g, "")) ? <em key={i}>{el}</em> : el;
        })}
      </span>
    </p>
  );
}

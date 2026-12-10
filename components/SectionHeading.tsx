"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Numbered section header: index + label on a rule that draws in, then a large title. */
export default function SectionHeading({
  index,
  label,
  children,
  id,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
  id: string;
}) {
  return (
    <header className="sh">
      <div className="sh-meta">
        <span className="sh-index">{index}</span>
        <span className="sh-label">{label}</span>
        <motion.span
          className="sh-rule"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
        />
      </div>
      <motion.h2
        id={id}
        className="sh-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      >
        {children}
      </motion.h2>
    </header>
  );
}

"use client";

import { motion, type Variants } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Tag = "div" | "li" | "ul" | "ol" | "section" | "article" | "p" | "header";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  as = "div",
  className,
  amount = 0.2,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  as?: Tag;
  className?: string;
  amount?: number;
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function Stagger({
  children,
  as = "ul",
  className,
  amount = 0.15,
}: {
  children: React.ReactNode;
  as?: Tag;
  className?: string;
  amount?: number;
}) {
  const M = motion[as];
  return (
    <M className={className} variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount }}>
      {children}
    </M>
  );
}

export function StaggerItem({
  children,
  as = "li",
  className,
  style,
}: {
  children: React.ReactNode;
  as?: Tag;
  className?: string;
  style?: React.CSSProperties;
}) {
  const M = motion[as];
  return (
    <M className={className} style={style} variants={item}>
      {children}
    </M>
  );
}

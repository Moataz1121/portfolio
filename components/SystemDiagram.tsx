"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Node = { x: number; y: number; w: number; h: number; k: string; t: string; main?: boolean };
const NODES: Node[] = [
  { x: 20, y: 22, w: 150, h: 58, k: "CLIENT", t: "Web · Mobile" },
  { x: 270, y: 22, w: 150, h: 58, k: "PROVIDERS", t: "Travel · Meta API" },
  { x: 120, y: 158, w: 200, h: 68, k: "LARAVEL API", t: "REST · Auth · Jobs", main: true },
  { x: 14, y: 304, w: 125, h: 58, k: "DATABASE", t: "MySQL · Postgres" },
  { x: 157, y: 304, w: 125, h: 58, k: "CACHE", t: "Redis" },
  { x: 300, y: 304, w: 125, h: 58, k: "QUEUE", t: "RabbitMQ" },
];

const PATHS = [
  "M95 80 C95 125, 200 118, 205 158",
  "M235 158 C240 118, 345 125, 345 80",
  "M175 226 C172 266, 76 262, 76 304",
  "M220 226 C220 262, 219 268, 219 304",
  "M265 226 C268 266, 362 262, 362 304",
];

const LOG = [
  { m: "POST", p: "/api/v1/bookings", s: "201", t: "84ms" },
  { m: "GET", p: "/api/v1/flights?from=CAI", s: "200", t: "41ms" },
  { m: "JOB", p: "SyncProviderFares", s: "done", t: "1.2s" },
  { m: "HOOK", p: "meta/messages", s: "queued", t: "6ms" },
  { m: "GET", p: "/tenants/acme/usage", s: "200", t: "23ms" },
];

export default function SystemDiagram() {
  const reduce = useReducedMotion();
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setLine((v) => (v + 1) % LOG.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  const l = LOG[line];

  return (
    <motion.figure
      className="diagram"
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
      aria-label="Illustration: a request flowing from the client through a Laravel API to the database, cache, queue and third-party providers."
    >
      <div className="diagram-bar" aria-hidden="true">
        <span className="diagram-dots"><i /><i /><i /></span>
        <span className="diagram-name">request-lifecycle</span>
        <span className="diagram-live"><span className="pulse" /> live</span>
      </div>

      <svg viewBox="0 0 440 380" className="diagram-svg" aria-hidden="true">
        <defs>
          <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" className="d-grid" />
          </pattern>
        </defs>
        <rect width="440" height="380" fill="url(#dots)" />

        {PATHS.map((d, i) => (
          <g key={d}>
            <motion.path
              d={d}
              className="d-wire"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.9 + i * 0.12 }}
            />
            <path d={d} className="d-flow" />
            {!reduce && (
              <circle r="3.5" className="d-packet">
                <animateMotion dur={`${2.2 + (i % 3) * 0.5}s`} begin={`${1.8 + i * 0.4}s`} repeatCount="indefinite" path={d} />
              </circle>
            )}
          </g>
        ))}

        {NODES.map((n, i) => (
          <motion.g
            key={n.k}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.7 + i * 0.08 }}
            style={{ transformOrigin: `${n.x + n.w / 2}px ${n.y + n.h / 2}px` }}
          >
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" className={n.main ? "d-node d-main" : "d-node"} />
            <text x={n.x + 16} y={n.y + 24} className="d-k">{n.k}</text>
            <text x={n.x + 16} y={n.y + 44} className={n.main ? "d-t d-t-main" : "d-t"}>{n.t}</text>
          </motion.g>
        ))}
      </svg>

      <div className="diagram-log" aria-hidden="true">
        <span className="log-prompt">›</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={line}
            className="log-line"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <b>{l.m}</b> {l.p} <span className="log-s">{l.s}</span> <span className="log-t">{l.t}</span>
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.figure>
  );
}

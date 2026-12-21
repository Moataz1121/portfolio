"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import SystemDiagram from "./SystemDiagram";

const EASE = [0.22, 1, 0.36, 1] as const;

const LINES: React.ReactNode[] = [
  <>Hi, I&apos;m Moataz.</>,
  <>I build <em>scalable</em></>,
  <>backends &amp; the</>,
  <>products on top.</>,
];

function CairoTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span className="mono-dim">Cairo {t ?? "--:--"}</span>;
}

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = `${to}${suffix}`;
      return;
    }
    const c = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => ref.current && (ref.current.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => c.stop();
  }, [inView, to, suffix, reduce]);
  return <span ref={ref}>{`${to}${suffix}`}</span>;
}

export default function Hero({ email, cv }: { email: string; cv: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  return (
    <section id="top" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <motion.div className="wrap hero-grid" style={{ y, opacity: fade }}>
        <div className="hero-copy">
          <motion.p
            className="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="pulse" aria-hidden="true" />
            Available for new opportunities
            <span className="status-sep" aria-hidden="true" />
            <CairoTime />
          </motion.p>

          <h1 id="hero-title" className="hero-title">
            {LINES.map((line, i) => (
              <span className="line-mask" key={i}>
                <motion.span
                  className="line"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          >
            Full Stack &amp; Backend Engineer specializing in <strong>PHP and Laravel</strong> — SaaS platforms,
            RESTful APIs and third-party integrations, with modern frontend work in Next.js and React.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
          >
            <a className="btn btn-primary" href="#work">
              See selected work
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 2v11M3 8.5 8 13.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a className="btn btn-ghost" href={cv} download="Moataz-Ibrahim-CV.pdf">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 2v8.5M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Download CV
            </a>
            <a className="btn btn-link" href={`mailto:${email}`}>Get in touch</a>
          </motion.div>

          <motion.dl
            className="stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.95 }}
          >
            <div>
              <dt><Count to={3} suffix="+" /></dt>
              <dd>Years building production systems</dd>
            </div>
            <div>
              <dt>SaaS</dt>
              <dd>OTA, CRM, ERP &amp; marketplaces</dd>
            </div>
            <div>
              <dt>Laravel</dt>
              <dd>Primary stack, Next.js on the front</dd>
            </div>
          </motion.dl>
        </div>

        <SystemDiagram />
      </motion.div>

      <motion.a
        href="#about"
        className="scroll-cue"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="scroll-cue-track"><span className="scroll-cue-dot" /></span>
        <span>Scroll</span>
      </motion.a>
    </section>
  );
}

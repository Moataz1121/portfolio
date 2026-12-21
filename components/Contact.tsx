"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Links = { email: string; phone: string; phoneLabel: string; github: string; linkedin: string; cv: string };

export default function Contact({ links }: { links: Links }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  const rows = [
    { k: "Phone", v: links.phoneLabel, href: `tel:${links.phone}` },
    { k: "GitHub", v: "github.com/Moataz1121", href: links.github, ext: true },
    { k: "LinkedIn", v: "Moataz Ibrahim", href: links.linkedin, ext: true },
    { k: "Résumé", v: "Download CV · PDF", href: links.cv, dl: true },
  ];

  return (
    <div className="contact">
      <div className="contact-glow" aria-hidden="true" />
      <motion.p
        className="kicker"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        05 — Contact
      </motion.p>
      <motion.h2
        id="contact-title"
        className="contact-title"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ staggerChildren: 0.1 }}
      >
        {["Let's build", "something", "together."].map((w, i) => (
          <span className="line-mask" key={w}>
            <motion.span
              className="line"
              variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.9, ease: EASE } } }}
            >
              {i === 2 ? <em>{w}</em> : w}
            </motion.span>
          </span>
        ))}
      </motion.h2>
      <p className="contact-lead">
        I&apos;m open to full-time roles and interesting projects. The fastest way to reach me is email.
      </p>

      <div className="email-row">
        <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
        <button type="button" className="btn btn-ghost btn-sm copy" onClick={copy} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? "y" : "n"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {copied ? "Copied ✓" : "Copy email"}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <ul className="contact-rows">
        {rows.map((r) => (
          <li key={r.k}>
            <a href={r.href} {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(r.dl ? { download: "Moataz-Ibrahim-CV.pdf" } : {})}>
              <span className="cr-k">{r.k}</span>
              <span className="cr-v">{r.v}</span>
              <svg className="cr-arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {r.ext && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

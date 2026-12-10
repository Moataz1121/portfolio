import fs from "node:fs";
import path from "node:path";
import Gallery from "./Gallery";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";
import type { Project } from "@/data/content";

function shotsFor(p: Project) {
  // Only use screenshots that actually exist in /public/projects
  return p.images
    .filter((s) => fs.existsSync(path.join(process.cwd(), "public", "projects", s.file)))
    .map((s) => ({ src: `/projects/${s.file}`, caption: s.caption }));
}

function Visit({ href }: { href: string }) {
  return (
    <a className="visit" href={href} target="_blank" rel="noopener noreferrer">
      Visit live site
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Large case-study layout for featured work. */
export function FeaturedProject({ p, index, total }: { p: Project; index: number; total: number }) {
  const shots = shotsFor(p);
  const host = p.link ? new URL(p.link).host : undefined;
  const [name, ...sub] = p.title.split(" — ");

  return (
    <article className="case" aria-labelledby={`case-${index}`}>
      <Reveal className="case-head">
        <div className="case-meta">
          <span className="case-index">{String(index + 1).padStart(2, "0")}<span> / {String(total).padStart(2, "0")}</span></span>
          <span className="case-tag">{p.tag}</span>
        </div>
        <h3 id={`case-${index}`} className="case-title">
          {name}
          {sub.length > 0 && <span className="case-sub">{sub.join(" — ")}</span>}
        </h3>
      </Reveal>

      {shots.length > 0 && <Gallery shots={shots} title={p.title} url={host} big />}

      <div className="case-body">
        <Reveal className="case-desc">
          <p>{p.description}</p>
          <ul className="chips" aria-label="Stack and scope">
            {p.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
          {p.link && <Visit href={p.link} />}
        </Reveal>
        {p.highlights && (
          <div className="case-hl">
            <p className="kicker">What I built</p>
            <Stagger className="highlights">
              {p.highlights.map((h) => (
                <StaggerItem key={h}>{h}</StaggerItem>
              ))}
            </Stagger>
          </div>
        )}
      </div>
    </article>
  );
}

/** Compact card for the remaining projects. */
export function ProjectCard({ p, delay = 0 }: { p: Project; delay?: number }) {
  const shots = shotsFor(p);
  const host = p.link ? new URL(p.link).host : undefined;
  const [name, ...sub] = p.title.split(" — ");

  return (
    <Reveal as="article" className={`card${shots.length ? "" : " card-plain"}`} delay={delay}>
      {shots.length > 0 && <Gallery shots={shots} title={p.title} url={host} />}
      <div className="card-info">
        <p className="case-tag">{p.tag}</p>
        <h3 className="card-title">
          {name}
          {sub.length > 0 && <span className="case-sub">{sub.join(" — ")}</span>}
        </h3>
        <p className="card-desc">
          {p.description}
          {p.pending && <em className="todo"> (details to be added)</em>}
        </p>
        <ul className="chips" aria-label="Stack and scope">
          {p.stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
        {p.link && <Visit href={p.link} />}
      </div>
    </Reveal>
  );
}

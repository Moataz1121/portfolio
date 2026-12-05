import fs from "node:fs";
import path from "node:path";
import Gallery from "./Gallery";
import type { Project } from "@/data/content";

export default function ProjectCard({ p }: { p: Project }) {
  // Only use screenshots that actually exist in /public/projects
  const shots = p.images
    .filter((s) => fs.existsSync(path.join(process.cwd(), "public", "projects", s.file)))
    .map((s) => ({ src: `/projects/${s.file}`, caption: s.caption }));

  const host = p.link ? new URL(p.link).host : undefined;

  return (
    <article className={`project${p.featured ? " featured" : ""}`}>
      {shots.length > 0 && <Gallery shots={shots} title={p.title} url={host} />}
      <div className="info">
        <div className="info-main">
          <p className="tag">{p.tag}</p>
          <h3>{p.title}</h3>
          <p>
            {p.description}
            {p.pending && <em className="todo"> (details to be added)</em>}
          </p>
          <ul className="chips">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {p.link && (
            <a className="visit" href={p.link} target="_blank" rel="noopener noreferrer">
              Visit live site ↗
            </a>
          )}
        </div>
        {p.highlights && (
          <ul className="highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

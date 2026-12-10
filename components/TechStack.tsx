import {
  siPhp, siLaravel, siMysql, siPostgresql, siApache, siNginx, siNestjs, siFastapi, siNodedotjs, siPython,
  siNextdotjs, siReact, siTypescript, siJavascript, siHtml5, siJquery, siBootstrap,
  siRedis, siRabbitmq, siDocker, siGit, siGithub, siUbuntu,
} from "simple-icons";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";

type Icon = { title: string; path: string; hex: string };

const groups: { name: string; note: string; items: { label: string; icon: Icon }[] }[] = [
  {
    name: "Backend",
    note: "Where most of my time goes",
    items: [
      { label: "PHP", icon: siPhp },
      { label: "Laravel", icon: siLaravel },
      { label: "NestJS", icon: siNestjs },
      { label: "FastAPI", icon: siFastapi },
      { label: "Node.js", icon: siNodedotjs },
      { label: "Python", icon: siPython },
      { label: "PostgreSQL", icon: siPostgresql },
      { label: "MySQL", icon: siMysql },
      { label: "Nginx", icon: siNginx },
      { label: "Apache", icon: siApache },
    ],
  },
  {
    name: "Frontend",
    note: "Dashboards & customer-facing apps",
    items: [
      { label: "Next.js", icon: siNextdotjs },
      { label: "React", icon: siReact },
      { label: "TypeScript", icon: siTypescript },
      { label: "JavaScript", icon: siJavascript },
      { label: "HTML & CSS", icon: siHtml5 },
      { label: "Bootstrap", icon: siBootstrap },
      { label: "jQuery", icon: siJquery },
    ],
  },
  {
    name: "Messaging & DevOps",
    note: "Queues, caching & shipping",
    items: [
      { label: "Docker", icon: siDocker },
      { label: "Redis", icon: siRedis },
      { label: "RabbitMQ", icon: siRabbitmq },
      { label: "Linux", icon: siUbuntu },
      { label: "Git", icon: siGit },
      { label: "GitHub", icon: siGithub },
    ],
  },
];

/** Brand colours that are too dark to read on the dark theme fall back to the text colour. */
function brand(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.18 ? "var(--text)" : `#${hex}`;
}

export default function TechStack({ practices }: { practices: string[] }) {
  return (
    <div className="stack">
      {groups.map((g, gi) => (
        <Reveal key={g.name} className={`stack-group stack-g${gi}`} delay={gi * 0.08}>
          <div className="stack-head">
            <h3>{g.name}</h3>
            <span className="stack-count">{String(g.items.length).padStart(2, "0")}</span>
          </div>
          <p className="stack-note">{g.note}</p>
          <Stagger className="stack-grid">
            {g.items.map(({ label, icon }) => (
              <StaggerItem key={label} className="tool" style={{ "--brand": brand(icon.hex) } as React.CSSProperties}>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d={icon.path} fill="currentColor" />
                </svg>
                <span>{label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      ))}

      <Reveal className="stack-group stack-practices" delay={0.1}>
        <div className="stack-head">
          <h3>Practices</h3>
          <span className="stack-count">{String(practices.length).padStart(2, "0")}</span>
        </div>
        <p className="stack-note">What I optimise for, whatever the stack</p>
        <Stagger as="ol" className="practice-list">
          {practices.map((p, i) => (
            <StaggerItem key={p} className="practice">
              <span className="practice-i">{String(i + 1).padStart(2, "0")}</span>
              <span>{p}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>
    </div>
  );
}

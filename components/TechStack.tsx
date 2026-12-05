import {
  siPhp, siLaravel, siMysql, siPostgresql, siApache, siNginx, siNestjs, siFastapi, siNodedotjs, siPython,
  siNextdotjs, siReact, siTypescript, siJavascript, siHtml5, siJquery, siBootstrap,
  siRedis, siRabbitmq, siDocker, siGit, siGithub, siUbuntu,
} from "simple-icons";

type Icon = { title: string; path: string; hex: string };

const groups: { name: string; items: { label: string; icon: Icon }[] }[] = [
  {
    name: "Backend",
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

export default function TechStack() {
  return (
    <div className="tech">
      {groups.map((g) => (
        <div key={g.name}>
          <h4>{g.name}</h4>
          <ul className="tech-grid">
            {g.items.map(({ label, icon }) => (
              <li
                key={label}
                className="tech-item"
                style={{ "--brand": `#${icon.hex}` } as React.CSSProperties}
              >
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                  <path d={icon.path} fill="currentColor" />
                </svg>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

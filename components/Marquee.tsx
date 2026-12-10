const ITEMS = ["PHP", "Laravel", "REST APIs", "MySQL", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "Next.js", "React", "TypeScript", "Multi-tenancy", "Third-party Integrations"];

/** Slow, infinite strip of the core stack. CSS-only; pauses on hover and stops for reduced motion. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <li key={t}>
          {t}
          <span className="marquee-star" aria-hidden="true">✳</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label="Core technologies">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

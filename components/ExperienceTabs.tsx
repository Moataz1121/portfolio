"use client";

import { useState } from "react";

type Item = { when: string; role: string; company: string; where: string; points: string[] };

export default function ExperienceTabs({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const e = items[active];

  return (
    <div className="xp">
      <div className="xp-tabs" role="tablist" aria-label="Companies">
        {items.map((it, i) => (
          <button
            key={it.company}
            role="tab"
            aria-selected={i === active}
            className={`xp-tab${i === active ? " active" : ""}`}
            onClick={() => setActive(i)}
          >
            <strong>{it.company}</strong>
            <span>{it.when}</span>
          </button>
        ))}
      </div>
      <div className="xp-panel" role="tabpanel" key={active}>
        <h3>{e.role} <span className="at">· {e.company}</span></h3>
        <p className="where">{e.where} · {e.when}</p>
        <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
      </div>
    </div>
  );
}

import { portfolioData as p } from "@/data/portfolio";
import { Store, Workflow, Users, Network, Ticket } from "lucide-react";
function Diagram({ index }: { index: number }) {
  const Icon = [Store, Workflow, Users, Network, Ticket][index];
  return (
    <div
      aria-hidden="true"
      className="diagram"
      style={{
        color: ["#52f5bf", "#92baff", "#e0adff", "#74eaff", "#ffbf85"][index],
      }}
    >
      <svg viewBox="0 0 360 240" fill="none" stroke="currentColor">
        <g opacity=".3" strokeDasharray="2 4">
          <path d="M0 120H360M180 0V240" />
          <circle cx="180" cy="120" r="100" />
        </g>
        {index === 0 &&
          [0, 1, 2].map((i) => (
            <g
              key={i}
              transform={
                "translate(" + (55 + i * 25) + " " + (30 + i * 20) + ")"
              }
            >
              <rect width="175" height="126" rx="8" fill="#101d20" />
              <path d="M0 18H175M10 9H28M115 45H160M115 58H146M115 95H155" />
            </g>
          ))}
        {index > 0 &&
          index < 4 &&
          Array.from({ length: [0, 4, 3, 12][index] }, (_, i) => {
            const angle = (i * Math.PI * 2) / [0, 4, 3, 12][index] + 0.78;
            const x = 180 + 132 * Math.cos(angle),
              y = 120 + 91 * Math.sin(angle);
            return (
              <g key={i}>
                <path
                  d={
                    "M180 120 " +
                    (index === 1 ? "H" + x + "V" + y : "L" + x + " " + y)
                  }
                />
                <circle cx={x} cy={y} r={index === 3 ? 6 : 16} fill="#09111c" />
                {index === 2 && <Users x={x - 10} y={y - 10} size={20} />}
              </g>
            );
          })}
        {index === 4 && (
          <g transform="rotate(-12 180 120)">
            <rect
              x="58"
              y="55"
              width="244"
              height="130"
              rx="10"
              fill="#261f19"
            />
            <path d="M240 55V185" strokeDasharray="4 5" />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d={"M" + (254 + i * 3) + " 78v84"}
                strokeWidth={(i % 3) + 1}
              />
            ))}
          </g>
        )}
        <circle cx="180" cy="120" r="43" fill="#080e15" />
        <Icon x="160" y="100" size={40} strokeWidth={1.3} />
      </svg>
    </div>
  );
}
export function ProjectsSection() {
  return (
    <section id="projects">
      <h2>Selected projects</h2>
      {p.featuredProjects.map((a, i) => (
        <article key={a.name} className="project reveal">
          <Diagram index={i} />
          <div>
            <div className="label">
              0{i + 1} / {a.category}
            </div>
            <h3>{a.name}</h3>
            <small>{a.company}</small>
            <p className="my-4">{a.impact}</p>
            <p className="text-muted-foreground">{a.summary}</p>
            <details>
              <summary>Project details</summary>
              {a.proofPoints.map((t) => (
                <p key={t.label} className="my-4">
                  <b>{t.label}</b> · {t.text}
                </p>
              ))}
            </details>
            <div className="flex flex-wrap gap-2">
              {a.stack.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

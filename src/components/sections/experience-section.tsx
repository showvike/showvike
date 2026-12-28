import { portfolioData as p } from "@/data/portfolio";
export function ExperienceSection() {
  return (
    <section id="experience" className="split">
      <h2>Experience</h2>
      <div className="career">
        <div className="progress" />
        {p.experiences.map((e) => (
          <article key={e.company} className="reveal">
            <div className="label">{e.dates}</div>
            <h3>{e.role}</h3>
            <p>
              {e.company} · {e.location}
            </p>
            <p className="my-5">{e.scope}</p>
            <ul className="list-disc pl-4 space-y-3 text-muted-foreground marker:text-primary">
              {e.highlights.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

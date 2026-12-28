import { portfolioData as p } from "@/data/portfolio";
export function EducationAchievementsSection() {
  const e = p.education;
  return (
    <section id="education-achievements">
      <h2>Education &amp; achievements</h2>
      <div className="split">
        <div className="reveal">
          <div className="year">{e.graduationYear}</div>
          <h3>{e.degree}</h3>
          {e.institution}
          <p>Session {e.academicSession}</p>
        </div>
        <ul>
          {[...p.achievements.highlights, ...p.achievements.leadership].map(
            (a) => (
              <li key={a} className="reveal border-t py-5">
                {a}
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}

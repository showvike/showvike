import { portfolioData as p } from "@/data/portfolio";
import { ArrowUpRight, Terminal, ChartColumn, Code } from "lucide-react";
export function ProblemSolvingSection() {
  return (
    <section id="problem-solving">
      <h2>Problem solving</h2>
      {p.problemSolving.map((a, i) => {
        const Icon = [Terminal, ChartColumn, Code][i];
        return (
          <a
            className="platform reveal"
            key={a.name}
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon />
            {a.name}
            <ArrowUpRight className="ml-auto" />
          </a>
        );
      })}
    </section>
  );
}

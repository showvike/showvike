"use client";
import { portfolioData as p } from "@/data/portfolio";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Database,
  Cloud,
  Layers,
  Terminal,
  GitBranch,
} from "lucide-react";
const groups = {
  core: "Core stack",
  platform: "Platforms & libraries",
  tools: "Tools",
};
export function SkillsSection() {
  const [active, set] = useState("All");
  const reduced = useReducedMotion();
  return (
    <section id="skills">
      <h2>Technical skills</h2>
      <div className="flex flex-wrap gap-2 mb-8">
        {["All", ...Object.values(groups)].map((s) => (
          <button
            key={s}
            className="filter"
            aria-pressed={s === active}
            onClick={() => set(s)}
          >
            {s}
          </button>
        ))}
      </div>
      {Object.entries(p.skills).map(([key, list]: [string, string[]]) => {
        const label = groups[key as keyof typeof groups];
        if (active !== "All" && active !== label) return null;
        return (
          <div key={key + active} className="split py-6 border-t">
            <h3>{label}</h3>
            <div className="flex gap-3 flex-wrap">
              {list.map((s, i) => {
                const Icon = /mongo|sql|dynamo/i.test(s)
                  ? Database
                  : /AWS|azure|vercel/i.test(s)
                    ? Cloud
                    : /git/i.test(s)
                      ? GitBranch
                      : key === "tools"
                        ? Terminal
                        : key === "core"
                          ? Code2
                          : Layers;
                return (
                  <motion.span
                    className="skill"
                    key={s}
                    initial={
                      reduced || active === "All" ? false : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduced ? 0 : i * 0.018 }}
                  >
                    <Icon size={17} />
                    {s}
                  </motion.span>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
}

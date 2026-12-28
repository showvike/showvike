"use client";
import { portfolioData as p } from "@/data/portfolio";
import { useState } from "react";
import { Copy } from "lucide-react";
export function ContactFormSection() {
  const [message, set] = useState("Copy email");
  return (
    <section id="contact">
      <div className="halo" />
      <h2>
        Let’s build something<em>.</em>
      </h2>
      <p className="reveal max-w-xl mx-auto">{p.availability}</p>
      <div className="flex flex-wrap gap-3 justify-center my-7">
        {p.openToRoles.map((a) => (
          <span key={a} className="tag">
            {a}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 reveal">
        <a className="pill solid" href={"mailto:" + p.contact.email}>
          {p.contact.email}
        </a>
        <button
          className="pill"
          aria-live="polite"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(p.contact.email);
              set("Copied");
            } catch {
              set("Copy manually");
            }
            setTimeout(() => set("Copy email"), 2400);
          }}
        >
          <Copy />
          {message}
        </button>
        <a className="pill" href={p.contact.resumeUrl}>
          Resume ↗
        </a>
      </div>
    </section>
  );
}

import Image from "next/image";
import { portfolioData as p } from "@/data/portfolio";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
export function Social() {
  return (
    <div className="flex gap-5 items-center">
      <a aria-label="GitHub" href={p.contact.github}>
        <Github />
      </a>
      <a aria-label="LinkedIn" href={p.contact.linkedin}>
        <Linkedin />
      </a>
      <a aria-label="Email" href={"mailto:" + p.contact.email}>
        <Mail />
      </a>
    </div>
  );
}
export function HeroSection() {
  return (
    <section className="hero">
      <div className="relative z-10">
        <div className="status intro">
          <i /> Open to opportunities
        </div>
        <h1>
          {["Showvike", "Mondal Ovi"].map((line, i) => (
            <span key={line} className="block intro">
              {line}
              {i ? <em>.</em> : " "}
            </span>
          ))}
        </h1>
        <p className="role intro">{p.title}</p>
        <p className="intro max-w-md text-muted-foreground md:text-lg">
          {p.headline}
        </p>
        <div className="intro flex gap-3 flex-wrap mt-8">
          <a className="pill solid" href="#projects">
            View work <ArrowDown />
          </a>
          <a className="pill" href="#contact">
            Get in touch <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="orbit intro">
        <div className="halo" />
        <svg
          viewBox="0 0 500 500"
          aria-hidden="true"
          className="absolute inset-0 w-full fill-none stroke-current text-primary"
        >
          <circle
            cx="250"
            cy="250"
            r="238"
            opacity=".32"
            strokeDasharray="1 6"
            strokeWidth="6"
          />
          <circle cx="250" cy="250" r="218" opacity=".36" />
          <path
            d="M32 250a218 218 0 0 1 218-218M468 250a218 218 0 0 1-218 218"
            strokeWidth="1.6"
          />
          <circle cx="250" cy="32" r="5" className="fill-primary" />
          <circle cx="250" cy="468" r="5" className="fill-primary" />
        </svg>
        <div className="portrait">
          <Image
            src="/profile-image.jpeg"
            alt={p.name}
            fill
            preload
            sizes="(max-width: 760px) 66vw, (max-width: 1300px) 34vw, 440px"
          />
        </div>
        <span className="satellite">&lt;/&gt;</span>
        <span className="satellite">TS</span>
      </div>
      <div className="herofoot">
        <Social />
        <a className="label hidden md:flex" href="#about">
          Scroll to explore <ArrowDown size={15} />
        </a>
        <span className="inline-flex gap-2 items-center">
          <MapPin size={16} />
          Dhaka, Bangladesh
        </span>
      </div>
    </section>
  );
}
export function About() {
  return (
    <section id="about">
      <h2>About me</h2>
      <p className="reveal text-xl md:text-3xl leading-relaxed md:leading-relaxed max-w-5xl">
        {p.summary}
      </p>
      <div className="stats">
        {p.stats.map((s) => (
          <div className="reveal" key={s.value}>
            <strong>
              <span className="sr-only">{s.value}</span>
              <span aria-hidden="true" data-count={s.value}>
                {s.value}
              </span>
            </strong>
            {s.label}
          </div>
        ))}
      </div>
    </section>
  );
}

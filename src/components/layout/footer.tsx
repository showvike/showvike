import { Social } from "../sections/hero-section";
import { portfolioData as p } from "@/data/portfolio";
export function Footer() {
  return (
    <footer className="wrap border-t py-10 flex flex-wrap gap-6 justify-between items-center text-sm">
      <span>
        © {new Date().getFullYear()} {p.name} · {p.contact.location}
      </span>
      <Social />
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}

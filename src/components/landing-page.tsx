import { Header } from "./layout/header";
import { Footer } from "./layout/footer";
import { HeroSection, About } from "./sections/hero-section";
import { SkillsSection } from "./sections/skills-section";
import { ExperienceSection } from "./sections/experience-section";
import { ProjectsSection } from "./sections/projects-section";
import { ProblemSolvingSection } from "./sections/problem-solving-section";
import { EducationAchievementsSection } from "./sections/education-achievements-section";
import { ContactFormSection } from "./sections/contact-form-section";
import { Choreography } from "./animations/choreography";
import { portfolioData as p } from "@/data/portfolio";
import "./portfolio.css";
export default function LandingPage() {
  return (
    <div id="top" className="folio">
      <a
        className="sr-only focus:not-sr-only focus:fixed top-2 left-2 z-[101] bg-background"
        href="#main"
      >
        Skip to content
      </a>
      <Header
        name={p.name}
        contact={p.contact}
        resumeUrl={p.contact.resumeUrl}
      />
      <main id="main" className="wrap">
        <HeroSection />
        <About />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ProblemSolvingSection />
        <EducationAchievementsSection />
        <ContactFormSection />
      </main>
      <Footer />
      <Choreography />
    </div>
  );
}

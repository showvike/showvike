"use client";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import type { ContactInfo } from "@/data/portfolio";
import { Github, Linkedin, Menu, X as CloseIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface HeaderProps {
  contact: ContactInfo;
  name: string;
  resumeUrl: string;
}

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Header({ contact, name, resumeUrl }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const brandName = name.split(" ")[0].toLowerCase();

  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section) => section !== null)
      .reverse();
    let frame = 0;

    function updateNavigation() {
      frame = 0;
      setIsScrolled(window.scrollY > 12);

      const marker = (headerRef.current?.getBoundingClientRect().bottom ?? 80) + 24;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? sections[0]
        : sections.find((section) => {
            const anchorOffset = Number.parseFloat(window.getComputedStyle(section).scrollMarginTop);
            return section.getBoundingClientRect().top <= Math.max(marker, anchorOffset + 1);
          });
      setActiveSection(current?.id ?? "about");
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateNavigation);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 768px)");
    function closeOnDesktop() {
      if (desktop.matches) menuRef.current?.close();
    }
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  function openMenu() {
    menuRef.current?.showModal();
    setIsMenuOpen(true);
  }

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-border/70 bg-background/80 shadow-[0_14px_40px_rgba(2,6,23,0.28)] backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="font-mono text-lg font-semibold tracking-[0.18em] text-primary transition-colors duration-300 hover:text-foreground"
            aria-label={`${name} home`}
          >
            {brandName}
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.href.replace("#", ""))}
                aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
                className={`rounded-full px-3 py-2 text-sm font-mono transition-all duration-200 ${
                  activeSection === link.href.replace("#", "")
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/75 hover:bg-card/80 hover:text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="ml-3 flex items-center gap-2 rounded-full border border-border/70 bg-card/55 px-2 py-1 shadow-[0_8px_24px_rgba(2,6,23,0.14)]">
              <ThemeToggle />
              <Link
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                <Github size={18} />
              </Link>
              <Link
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                <Linkedin size={18} />
              </Link>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="btn-bc-style rounded-full px-5 font-mono shadow-none"
              >
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              </Button>
            </div>
          </nav>

          <div className="md:hidden">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={openMenu}
              aria-label="Toggle menu"
              aria-haspopup="dialog"
              aria-controls="mobile-navigation"
              aria-expanded={isMenuOpen}
            >
              <Menu className="h-6 w-6 text-primary" />
            </Button>
          </div>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        onClose={(event) => setIsMenuOpen(event.currentTarget.open)}
        className="fixed inset-x-0 bottom-0 top-20 m-0 h-[calc(100dvh-5rem)] max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background/95 p-6 text-foreground backdrop:bg-black/30 backdrop-blur-xl"
      >
        <div className="flex min-h-full flex-col gap-8">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => menuRef.current?.close()}
            aria-label="Close menu"
            className="self-end"
          >
            <CloseIcon className="h-6 w-6 text-primary" />
          </Button>
          <nav aria-label="Portfolio sections" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
                className={`rounded-2xl px-4 py-3 text-lg font-headline font-semibold transition-colors ${
                  activeSection === link.href.replace("#", "")
                    ? "bg-primary/10 text-primary"
                    : "bg-card/55 text-foreground hover:text-primary"
                }`}
                onClick={() => {
                  setActiveSection(link.href.replace("#", ""));
                  menuRef.current?.close();
                }}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-5">
            <Button
              variant="outline"
              size="lg"
              asChild
              className="btn-bc-style w-full rounded-full"
            >
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => menuRef.current?.close()}
              >
                Resume
              </a>
            </Button>
            <div className="flex items-center gap-4 text-muted-foreground">
              <ThemeToggle />
              <Link
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-border/70 bg-card/55 p-3 transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Github size={22} />
              </Link>
              <Link
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-border/70 bg-card/55 p-3 transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Linkedin size={22} />
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}

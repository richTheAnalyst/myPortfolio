"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { Menu, X } from "lucide-react";

const tabs = [
  { id: "about", label: "about.tsx" },
  { id: "skills", label: "skills.json" },
  { id: "projects", label: "projects/" },
  { id: "log", label: "log.md" },
  { id: "contact", label: "contact.sh" },
];

export default function Nav() {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = tabs
      .map((t) => document.getElementById(t.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleClick = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-ink-border" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 md:px-8">
        <a
          href="#top"
          className="focus-ring flex items-center gap-2 font-mono text-sm text-text"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent/15 text-accent">
            {profile.name.charAt(0)}
          </span>
          <span className="hidden sm:inline text-text-muted">
            {profile.name.split(" ")[0].toLowerCase()}
            <span className="text-accent">.dev</span>
          </span>
        </a>

        {/* Desktop tabs */}
        <nav className="hidden items-center gap-1 rounded-lg border border-ink-border bg-ink-surface/70 p-1 font-mono text-[13px] md:flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleClick(tab.id)}
              className={`focus-ring rounded-md px-3 py-1.5 transition-colors ${
                active === tab.id
                  ? "bg-ink-card text-text border border-ink-border"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={profile.resumeUrl}
            className="focus-ring rounded-md border border-ink-border bg-ink-surface px-3 py-1.5 font-mono text-[13px] text-text-muted transition-colors hover:border-accent-dim hover:text-text"
          >
            resume.pdf ↗
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="focus-ring rounded-md border border-ink-border p-2 text-text md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-ink-border bg-ink px-5 py-3 font-mono text-sm md:hidden">
          <div className="flex flex-col gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleClick(tab.id)}
                className={`focus-ring rounded-md px-3 py-2 text-left transition-colors ${
                  active === tab.id
                    ? "bg-ink-card text-text"
                    : "text-text-muted hover:text-text"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <a
              href={profile.resumeUrl}
              className="focus-ring mt-1 rounded-md border border-ink-border px-3 py-2 text-text-muted"
            >
              resume.pdf ↗
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

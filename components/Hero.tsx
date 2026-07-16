"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { ArrowDown, Github, Linkedin, Mail, Twitter } from "lucide-react";

const COMMAND = "whoami --verbose";

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setTyped(COMMAND);
      setShowOutput(true);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) {
        clearInterval(interval);
        setTimeout(() => setShowOutput(true), 300);
      }
    }, 55);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[92vh] max-w-5xl flex-col justify-center px-5 pb-16 pt-10 md:px-8"
    >
      <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        {/* Left: intro copy */}
        <div>
          {profile.availableForWork && (
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-surface px-3 py-1 font-mono text-xs text-text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              open to internships &amp; junior roles
            </div>
          )}

          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-text sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-mono text-base text-accent-soft sm:text-lg">
            {profile.role} <span className="text-text-faint">·</span>{" "}
            {profile.subtitle}
          </p>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-text-muted">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="focus-ring rounded-md bg-accent px-4 py-2.5 font-mono text-sm font-medium text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="focus-ring rounded-md border border-ink-border px-4 py-2.5 font-mono text-sm text-text transition-colors hover:border-accent-dim hover:text-accent-soft"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-7 flex items-center gap-4 text-text-muted">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="focus-ring transition-colors hover:text-text"
            >
              <Github size={19} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="focus-ring transition-colors hover:text-text"
            >
              <Linkedin size={19} />
            </a>
            <a
              href={profile.socials.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter / X"
              className="focus-ring transition-colors hover:text-text"
            >
              <Twitter size={19} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="focus-ring transition-colors hover:text-text"
            >
              <Mail size={19} />
            </a>
          </div>
        </div>

        {/* Right: terminal window */}
        <div className="animate-float">
          <div className="overflow-hidden rounded-xl border border-ink-border bg-ink-surface shadow-[0_0_60px_-15px_rgba(124,156,255,0.15)]">
            <div className="flex items-center gap-1.5 border-b border-ink-border bg-ink-card px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-text-faint">
                zsh — 80×24
              </span>
            </div>
            <div className="min-h-[220px] px-5 py-5 font-mono text-[13px] leading-relaxed">
              <p className="text-text-muted">
                <span className="text-mint">
                  {profile.name.split(" ")[0].toLowerCase()}
                </span>
                <span className="text-text-faint">@portfolio</span>
                <span className="text-text-faint">:~$</span>{" "}
                <span className="text-text">{typed}</span>
                <span className="animate-caret text-accent">▍</span>
              </p>

              {showOutput && (
                <div className="mt-3 animate-fade-up space-y-1 text-text-muted">
                  <p>
                    <span className="text-accent-soft">name:</span>{" "}
                    {profile.name}
                  </p>
                  <p>
                    <span className="text-accent-soft">role:</span>{" "}
                    {profile.role}
                  </p>
                  <p>
                    <span className="text-accent-soft">status:</span>{" "}
                    {profile.subtitle}
                  </p>
                  <p>
                    <span className="text-accent-soft">location:</span>{" "}
                    {profile.location}
                  </p>
                  <p>
                    <span className="text-accent-soft">focus:</span> web
                    apps, clean UI, solid backends
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="focus-ring mx-auto mt-14 flex flex-col items-center gap-1 text-text-faint transition-colors hover:text-text-muted md:mt-0 md:absolute md:bottom-6 md:left-1/2 md:-translate-x-1/2"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[11px]">scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </a>
    </section>
  );
}

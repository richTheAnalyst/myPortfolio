"use client";

import { useEffect, useState } from "react";
import Image from 'next/image';
import { profile } from "@/lib/data";
import { ArrowDown, Github, Linkedin, Mail, Twitter, TerminalSquare, Minus, Square, X } from "lucide-react";

const COMMAND = "whoami --verbose";

const slides = [
  {
    id: 1,
    src: "/images/Richard Kodah - Python.png",
    alt: "Python",
  },
  {
    id: 2,
    src: "/images/Richard Kodah - Intermediate Machine Learning.png",
    alt: "Into to ML",
  },
  {
    id: 3,
    src: "/images/Richard Kodah - Intermediate Machine Learning.png",
    alt: "MID ML",
  },
  {
    id: 4,
    src: "/images/Richard Kodah - Pandas.png",
    alt: "PANDAS",
  },
  {
    id: 5,
    src: "/images/Richard Kodah - Data Visualization.png",
    alt: "Data visualization certification",
  },
];

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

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
      className="relative flex min-h-[92vh] w-full max-w-5xl flex-col justify-center px-5 pb-16 pt-10 md:px-8 lg:max-w-full lg:px-16"
    >
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
        {/* Left: intro copy */}
        <div className="flex-1">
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
        </div>

{/**curosel and terminal window */}
<div className="">
   {/* Right: carousel + terminal window */}
        <div className=" gap-6 m-12 w-full max-w-4xl mx-auto">
          <div className=" w-full max-w-4xl">
            <div
              id="default-carousel"
              className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-[0_0_60px_-15px_rgba(124,156,255,0.15)]"
              data-carousel="slide"
            >
            <div className="relative h-56 overflow-hidden rounded-2xl md:h-96">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    index === activeSlide ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                  data-carousel-item
                  aria-hidden={index !== activeSlide}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent" />
                </div>
              ))}
            </div>

            <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 space-x-3 rtl:space-x-reverse">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`h-3 w-3 rounded-full transition-all ${
                    index === activeSlide ? "bg-white" : "bg-white/40"
                  }`}
                  aria-current={index === activeSlide ? "true" : "false"}
                  aria-label={`Slide ${index + 1}`}
                  data-carousel-slide-to={index}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>

            <button
              type="button"
              className="absolute start-0 top-0 z-30 flex h-full items-center justify-center px-4 text-white/80 transition hover:text-white"
              data-carousel-prev
              onClick={() =>
                setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/30 backdrop-blur-sm">
                <svg className="h-5 w-5 rtl:rotate-180" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="m15 19-7-7 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
                <span className="sr-only">Previous</span>
              </span>
            </button>

            <button
              type="button"
              className="absolute end-0 top-0 z-30 flex h-full items-center justify-center px-4 text-white/80 transition hover:text-white"
              data-carousel-next
              onClick={() => setActiveSlide((current) => (current + 1) % slides.length)}
              aria-label="Next slide"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/30 backdrop-blur-sm">
                <svg className="h-5 w-5 rtl:rotate-180" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="m9 5 7 7-7 7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
                <span className="sr-only">Next</span>
              </span>
            </button>
          </div>
        </div>

        
      </div>
      {/* Terminal window */}
        <div className="justify-end animate-float mt-10">
          <div className="overflow-hidden rounded-lg border border-[#3a3a3a] bg-black shadow-[0_0_60px_-15px_rgba(124,156,255,0.15)]">
            {/* Windows-style title bar */}
            <div className="flex items-center justify-between bg-[#0c0c0c] pl-3 pr-0">
              <div className="flex items-center gap-2 py-2">
                <TerminalSquare size={14} className="text-text-faint" />
                <span className="font-mono text-xs text-[#cccccc]">
                  MINGW64:/c/Users/
                  {profile.name.split(" ")[0].toLowerCase()}/portfolio
                </span>
              </div>
              <div className="flex h-full items-stretch">
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="Minimize"
                  className="flex w-11 items-center justify-center text-[#cccccc] transition-colors hover:bg-[#2b2b2b]"
                >
                  <Minus size={14} />
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="Maximize"
                  className="flex w-11 items-center justify-center text-[#cccccc] transition-colors hover:bg-[#2b2b2b]"
                >
                  <Square size={11} />
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label="Close"
                  className="flex w-11 items-center justify-center text-[#cccccc] transition-colors hover:bg-[#e81123] hover:text-white"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Terminal body */}
            <div className="min-h-[220px] px-4 py-4 font-mono text-[13px] leading-relaxed">
              <p className="text-[#dcdcdc]">
                <span className="font-semibold text-[#16c60c]">
                  {profile.name.split(" ")[0]}@
                  {profile.name.split(" ")[0].toUpperCase()}-PC
                </span>{" "}
                <span className="text-[#cccccc]">MINGW64</span>{" "}
                <span className="font-semibold text-[#3b78ff]">
                  ~/portfolio
                </span>{" "}
                <span className="text-[#d7ba7d]">(main)</span>
              </p>
              <p className="mt-0.5 text-[#dcdcdc]">
                <span className="text-[#16c60c]">$</span>{" "}
                <span className="text-white">{typed}</span>
                <span className="animate-caret text-[#dcdcdc]">▍</span>
              </p>

              {showOutput && (
                <div className="mt-3 animate-fade-up space-y-1 text-[#cccccc]">
                  <p>
                    <span className="text-[#3b78ff]">name:</span>{" "}
                    {profile.name}
                  </p>
                  <p>
                    <span className="text-[#3b78ff]">role:</span>{" "}
                    {profile.role}
                  </p>
                  <p>
                    <span className="text-[#3b78ff]">status:</span>{" "}
                    {profile.subtitle}
                  </p>
                  <p>
                    <span className="text-[#3b78ff]">location:</span>{" "}
                    {profile.location}
                  </p>
                  <p>
                    <span className="text-[#3b78ff]">focus:</span> web apps,
                    clean UI, solid backends
                  </p>
                  <p className="mt-2 text-[#dcdcdc]">
                    <span className="text-[#16c60c]">$</span>{" "}
                    <span className="animate-caret text-[#dcdcdc]">▍</span>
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

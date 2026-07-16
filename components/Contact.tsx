import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-24 md:px-8">
      <Reveal>
        <SectionHeading eyebrow="05" title="Contact" file="contact.sh" />
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-8 overflow-hidden rounded-xl border border-ink-border bg-ink-surface">
          <div className="flex items-center gap-2 border-b border-ink-border bg-ink-card px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-text-faint">
              contact.sh
            </span>
          </div>

          <div className="px-6 py-10 text-center md:px-10 md:py-14">
            <p className="font-mono text-sm text-text-muted">
              <span className="text-mint">$</span> ./say-hello --to{" "}
              {profile.name.split(" ")[0].toLowerCase()}
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
              Let&apos;s build something.
            </h3>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-text-muted">
              Open to internships, junior developer roles, and interesting
              freelance projects. Reach out — I usually reply within a day.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="focus-ring mt-7 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-sm font-medium text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <Mail size={16} />
              {profile.email}
            </a>

            <div className="mt-8 flex items-center justify-center gap-5 text-text-muted">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="focus-ring transition-colors hover:text-text"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="focus-ring transition-colors hover:text-text"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={profile.socials.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter / X"
                className="focus-ring transition-colors hover:text-text"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-24 md:px-8">
      <Reveal>
        <SectionHeading eyebrow="01" title="About" file="about.tsx" />
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-8 overflow-hidden rounded-xl border border-ink-border bg-ink-surface">
          <div className="flex items-center gap-2 border-b border-ink-border bg-ink-card px-4 py-2.5">
            <span className="font-mono text-xs text-text-faint">
              README.md
            </span>
          </div>
          <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <p className="whitespace-pre-line text-[15px] leading-relaxed text-text-muted">
                {profile.bio}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 font-mono text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-text-faint">location</dt>
                  <dd className="mt-1 text-text">{profile.location}</dd>
                </div>
                <div>
                  <dt className="text-text-faint">focus</dt>
                  <dd className="mt-1 text-text">Full-stack web</dd>
                </div>
                <div>
                  <dt className="text-text-faint">status</dt>
                  <dd className="mt-1 text-mint">
                    {profile.availableForWork ? "Open to work" : "Not looking"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

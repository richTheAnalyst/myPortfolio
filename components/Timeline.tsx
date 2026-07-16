import { timeline } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GraduationCap, Briefcase, Trophy } from "lucide-react";

const tagIcon = {
  education: GraduationCap,
  work: Briefcase,
  achievement: Trophy,
};

const tagColor = {
  education: "text-accent-soft bg-accent/10",
  work: "text-mint bg-mint/10",
  achievement: "text-amber bg-amber/10",
};

export default function Timeline() {
  return (
    <section id="log" className="mx-auto max-w-5xl px-5 py-24 md:px-8">
      <Reveal>
        <SectionHeading eyebrow="04" title="Journey" file="log.md" />
      </Reveal>

      <div className="mt-8 overflow-hidden rounded-xl border border-ink-border bg-ink-surface">
        <div className="flex items-center gap-2 border-b border-ink-border bg-ink-card px-4 py-2.5">
          <span className="font-mono text-xs text-text-faint">
            git log --oneline --graph
          </span>
        </div>

        <div className="p-2 md:p-4">
          {timeline.map((entry, i) => {
            const Icon = tagIcon[entry.tag];
            const isLast = i === timeline.length - 1;
            return (
              <Reveal key={entry.title} delay={i * 90}>
                <div className="relative flex gap-4 px-3 py-4 md:px-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-border ${tagColor[entry.tag]}`}
                    >
                      <Icon size={15} />
                    </span>
                    {!isLast && (
                      <span className="mt-1 w-px flex-1 bg-ink-border" />
                    )}
                  </div>
                  <div className={`${isLast ? "" : "pb-4"} flex-1`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h3 className="font-medium text-text">{entry.title}</h3>
                      <span className="font-mono text-xs text-text-faint">
                        {entry.date}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[13px] text-accent-soft">
                      {entry.place}
                    </p>
                    <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-text-muted">
                      {entry.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

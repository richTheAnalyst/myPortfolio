import { skills } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="mx-auto max-w-5xl px-5 py-24 md:px-8">
      <Reveal>
        <SectionHeading eyebrow="02" title="Skills" file="skills.json" />
      </Reveal>

      <div className="mt-8 overflow-hidden rounded-xl border border-ink-border bg-ink-surface">
        <div className="flex items-center gap-2 border-b border-ink-border bg-ink-card px-4 py-2.5">
          <span className="font-mono text-xs text-text-faint">
            skills.json
          </span>
        </div>
        <div className="p-6 font-mono text-[13px] leading-relaxed md:p-8">
          <p className="text-text-faint">{"{"}</p>
          {categories.map(([category, items], i) => (
            <Reveal key={category} delay={i * 90}>
              <div className="pl-4">
                <p>
                  <span className="text-accent-soft">
                    &quot;{category.toLowerCase()}&quot;
                  </span>
                  <span className="text-text-faint">: [</span>
                </p>
                <div className="flex flex-wrap gap-2 py-2 pl-4">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-ink-border bg-ink-card px-2.5 py-1 text-[12px] text-text transition-colors hover:border-accent-dim hover:text-accent-soft"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="text-text-faint">
                  ]{i < categories.length - 1 ? "," : ""}
                </p>
              </div>
            </Reveal>
          ))}
          <p className="text-text-faint">{"}"}</p>
        </div>
      </div>
    </section>
  );
}

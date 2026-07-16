import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";

const statusMap = {
  shipped: { label: "shipped", color: "text-mint" },
  "in-progress": { label: "in progress", color: "text-amber" },
  archived: { label: "archived", color: "text-text-faint" },
};

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-5 py-24 md:px-8">
      <Reveal>
        <SectionHeading eyebrow="03" title="Projects" file="projects/" />
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map((project, i) => {
          const status = statusMap[project.status];
          return (
            <Reveal key={project.slug} delay={i * 90}>
              <article className="group flex h-full flex-col rounded-xl border border-ink-border bg-ink-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-dim hover:shadow-[0_0_40px_-15px_rgba(124,156,255,0.25)]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono text-[15px] text-text">
                    <FolderGit2
                      size={16}
                      className="text-accent-soft shrink-0"
                    />
                    {project.name}
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[11px] ${status.color}`}
                  >
                    ● {status.label}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-text-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-ink-borderSoft px-2 py-0.5 font-mono text-[11px] text-text-faint"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-ink-borderSoft pt-4 font-mono text-[13px]">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring flex items-center gap-1.5 text-text-muted transition-colors hover:text-text"
                    >
                      <Github size={14} /> code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring flex items-center gap-1.5 text-text-muted transition-colors hover:text-accent-soft"
                    >
                      <ExternalLink size={14} /> live
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

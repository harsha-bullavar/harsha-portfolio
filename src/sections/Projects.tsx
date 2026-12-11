import { ArrowUpRight, FolderGit2, Github } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { projects, type Project } from "../data/projects";

const categories = [...new Set(projects.flatMap(({ category }) => category ? [category] : []))];

function projectImageUrl(project: Project, file: string) {
  return `${import.meta.env.BASE_URL}projects/${project.id}/${file}`;
}

function ProjectPreview({ title, subtitle, category, description }: Project) {
  return (
    <div className="relative flex min-h-52 items-end overflow-hidden border-b border-(--color-border) bg-[linear-gradient(135deg,var(--color-elevated),var(--color-background-secondary))] p-5 sm:p-6">
      <div aria-hidden="true" className="absolute right-0 top-0 h-32 w-32 rounded-full border border-(--color-accent)/10 translate-x-1/3 -translate-y-1/3" />
      <div aria-hidden="true" className="absolute right-8 top-8 h-16 w-16 rounded-full border border-(--color-accent)/10" />
      <div className="relative max-w-xl">
        {category && (
          <p className="mb-3 text-[0.68rem] font-semibold tracking-[0.13em] text-(--color-accent-soft)">
            {category.toUpperCase()}
          </p>
        )}
        <h3 className="font-display text-2xl font-semibold tracking-tight text-(--color-ink) sm:text-3xl">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-2 text-sm font-medium text-(--color-ink)">{subtitle}</p>
        )}
        <p className="mt-3 text-sm leading-7 text-(--color-text-secondary)">
          {description}
        </p>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={Math.min(index, 3) * 0.06}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-card) shadow-[0_12px_36px_rgba(1,7,19,0.16)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-(--color-accent)/55 hover:shadow-[0_20px_44px_rgba(22,67,145,0.2)]">
        {project.image && (
          <img
            src={projectImageUrl(project, project.image.file)}
            alt={project.image.label}
            width={1920}
            height={1200}
            loading="lazy"
            className="block h-auto w-full border-b border-(--color-border)"
          />
        )}
        <ProjectPreview {...project} />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {project.highlights && project.highlights.length > 0 && (
            <ul aria-label="Key highlights" className="mt-4 flex flex-wrap gap-2">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="rounded-md border border-(--color-accent)/20 bg-(--color-accent)/5 px-2.5 py-1 text-[0.68rem] font-medium text-(--color-text-secondary)">
                  {highlight}
                </li>
              ))}
            </ul>
          )}
          {project.technologies.length > 0 && (
            <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li key={technology} className="rounded-full border border-(--color-border) bg-(--color-elevated)/55 px-3 py-1.5 text-xs font-medium text-(--color-text-secondary)">
                  {technology}
                </li>
              ))}
            </ul>
          )}
          {project.screenshots && project.screenshots.length > 0 && (
            <details className="mt-5 text-sm text-(--color-text-secondary)">
              <summary className="w-fit cursor-pointer font-medium hover:text-(--color-accent-soft)">
                More screenshots
              </summary>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.screenshots.map(({ file, label }) => (
                  <li key={file}>
                    <a
                      href={projectImageUrl(project, file)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-(--color-accent-soft)"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 border-t border-(--color-border) pt-5 sm:mt-6">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-2 text-sm font-medium text-(--color-text-secondary) transition-colors hover:text-(--color-accent-soft)"
                >
                  <Github size={16} /> {project.githubLabel ?? "View Source Code"} <ArrowUpRight size={14} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-2 text-sm font-medium text-(--color-text-secondary) transition-colors hover:text-(--color-accent-soft)"
                >
                  Live Demo <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const [category, setCategory] = useState<string | null>(null);
  const visibleProjects = category === null ? projects : projects.filter((project) => project.category === category);

  return (
    <section id="projects" className="px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">PROJECTS</p>
          <h2 className="section-title">Made With Curiosity</h2>
        </Reveal>

        {projects.length === 0 ? (
          <Reveal delay={0.1}>
            <div className="relative mt-10 overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-card) p-6 shadow-[0_16px_44px_rgba(1,7,19,0.18)] sm:p-9 lg:p-11">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-(--color-accent)/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-7 -top-16 h-48 w-48 rounded-full border border-(--color-accent)/10" />
              <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-12">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-(--color-border) bg-(--color-elevated)/55 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.13em] text-(--color-accent-soft)">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-(--color-accent-soft)" />
                    BUILDING IN PROGRESS
                  </span>
                  <p className="mt-5 text-lg font-medium leading-8 text-(--color-ink) sm:text-xl sm:leading-9">
                    I&apos;m currently working on building practical projects. Stay tuned for what&apos;s coming next.
                  </p>
                </div>
                <div aria-hidden="true" className="flex h-28 w-28 items-center justify-center rounded-3xl border border-(--color-border) bg-(--color-background-secondary) text-(--color-accent-soft) shadow-[inset_0_1px_rgba(255,255,255,0.025)] sm:h-32 sm:w-32">
                  <FolderGit2 size={38} strokeWidth={1.2} />
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <>
            <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
              {[null, ...categories].map((option) => (
                <button
                  key={option ?? "all"}
                  type="button"
                  aria-pressed={category === option}
                  onClick={() => setCategory(option)}
                  className="min-h-11 cursor-pointer rounded-full border border-(--color-border) bg-(--color-elevated)/55 px-3 text-sm font-medium text-(--color-text-secondary) transition-colors hover:text-(--color-accent-soft) aria-pressed:border-(--color-accent) aria-pressed:text-(--color-accent-soft)"
                >
                  {option ?? "All"}
                </button>
              ))}
            </div>
            <div className="mt-5 grid items-stretch gap-5 md:grid-cols-2 lg:gap-6">
              {visibleProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

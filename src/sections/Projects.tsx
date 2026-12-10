import { useState } from "react";
import { ArrowUpRight, Code2, FolderGit2, Github, Image as ImageIcon } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { projects } from "../data/projects";

function ProjectPreview({ title, image }: { title: string; image?: string }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!image || imageFailed) {
    return (
      <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-(--color-border) bg-[#0b1425]">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(96,165,250,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.045)_1px,transparent_1px)] bg-size-[28px_28px]" />
        <div aria-hidden="true" className="absolute h-36 w-36 rounded-full bg-(--color-accent)/10 blur-3xl" />
        <div className="relative flex flex-col items-center gap-3 text-(--color-text-secondary)">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-(--color-border) bg-(--color-card) text-(--color-accent-soft)">
            {imageFailed ? <ImageIcon size={23} strokeWidth={1.5} /> : <Code2 size={23} strokeWidth={1.5} />}
          </span>
          <span className="text-xs tracking-wide">{imageFailed ? "Preview unavailable" : "Project preview"}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[16/9] overflow-hidden border-b border-(--color-border) bg-(--color-background-secondary)">
      <img
        src={image}
        alt={`${title} project preview`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        onError={() => setImageFailed(true)}
      />
    </div>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <Reveal delay={Math.min(index, 3) * 0.06}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-card) shadow-[0_12px_36px_rgba(1,7,19,0.16)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-(--color-accent)/55 hover:shadow-[0_20px_44px_rgba(22,67,145,0.2)]">
        <ProjectPreview title={project.title} image={project.image} />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {project.category && (
            <p className="mb-2 text-[0.68rem] font-semibold tracking-[0.13em] text-(--color-accent-soft)">
              {project.category.toUpperCase()}
            </p>
          )}
          <h3 className="font-display text-xl font-semibold tracking-tight text-(--color-ink) sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-(--color-text-secondary)">{project.description}</p>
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
          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 border-t border-(--color-border) pt-5 sm:mt-6">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-2 text-sm font-medium text-(--color-text-secondary) transition-colors hover:text-(--color-accent-soft)"
                >
                  <Github size={16} /> View Source Code <ArrowUpRight size={14} />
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
  return (
    <section id="projects" className="px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">SELECTED WORK</p>
          <h2 className="section-title">Projects that showcase my thinking.</h2>
          <p className="section-subtitle">
            A collection of things I&apos;m building, experimenting with and learning along the way.
          </p>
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
          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 lg:gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

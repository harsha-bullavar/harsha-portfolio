import { ArrowUpRight, Check, Github } from "lucide-react";
import { flushSync } from "react-dom";
import { useEffect, useState } from "react";
import { ProjectGallery } from "../components/ProjectGallery";
import { Reveal } from "../components/Reveal";
import { projects, type Project } from "../data/projects";
import "./Projects.css";

const categories = [...new Set(projects.flatMap(p => p.category ? [p.category] : []))];
const inProgress = "In Progress";

function matchesFilter(project: Project, filter: string | null) {
  return filter === inProgress ? !!project.development : !filter || project.category === filter;
}

function ProjectCard({ project }: { project: Project }) {
  const { id, title, demo } = project;
  return (
    <article id={`project-${id}`} tabIndex={-1} aria-labelledby={`title-${id}`}
      className="project-card scroll-mt-5" data-featured={!!demo}>
      <div className="project-intro">
        <div>
          <p className="section-label">{demo && "FLAGSHIP / "}{project.category?.toUpperCase()}</p>
          <h3 id={`title-${id}`} className="mt-3 font-display text-3xl font-bold tracking-tight">{title}</h3>
          {project.subtitle && <p className="mt-2 font-medium">{project.subtitle}</p>}
          <p className="mt-4 leading-7 text-(--color-text-secondary)">{project.description}</p>
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="action-button action-button-secondary mt-5"
            aria-label={`View on GitHub: ${title}`}>
            <Github size={17} aria-hidden="true" /> View on GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>}
        </div>
        {project.screenshots.length > 0 && <ProjectGallery project={project} />}
        {project.development && (
          <div className="rounded-2xl border border-(--color-border) bg-(--color-elevated) p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display font-semibold">Development phases</h4>
              <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold">
                <span aria-hidden="true" className="mr-2 inline-block size-2 rounded-full bg-amber-400" />
                Under development
              </span>
            </div>
            <ol className="mt-3 divide-y divide-(--color-border) text-sm">
              {project.development.map(({ phase, name, status }) => (
                <li key={phase} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
                  <span className="w-7 shrink-0 font-mono text-(--color-text-secondary)">{phase}</span>
                  <span className="min-w-0 flex-[1_1_9rem] wrap-anywhere">{name}</span>
                  <span className={status === "Planned" ? "text-(--color-text-secondary)" : "text-(--color-accent-soft)"}>{status}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
      {demo && (
        <div className="demo-results">
          <h4 className="section-label">SYNTHETIC DEMONSTRATION RESULTS</h4>
          <dl>
            {demo.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <div className="project-details">
        <div>
          <h4>{demo ? "Security capabilities" : "Key features"}</h4>
          <ul className="mt-3 space-y-2">
            {project.highlights?.map(item => (
              <li key={item} className="flex gap-2">
                <Check size={16} className="mt-1 shrink-0 text-(--color-accent-soft)" aria-hidden="true" />{item}
              </li>
            ))}
          </ul>
          <h4 className="mt-6">Technology stack</h4>
          <ul className="project-stack">
            {project.technologies.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="space-y-4">
          {project.contribution && <div><h4>My contribution</h4><p>{project.contribution}</p></div>}
          <div><h4>Testing</h4><p>{project.testing}</p></div>
          <div><h4>Limitations</h4><p>{project.limitations}</p></div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [category, setCategory] = useState<string | null>(null);
  // A deep link may point to a card hidden by the current filter.
  useEffect(() => {
    function revealProject() {
      const id = window.location.hash.slice(1);
      if (!projects.some(project => id === "project-" + project.id)) return;
      if (!document.getElementById(id)) flushSync(() => setCategory(null));
      const card = document.getElementById(id);
      card?.focus({ preventScroll: true });
      card?.scrollIntoView({ block: "start" });
    }
    const frame = requestAnimationFrame(revealProject);
    window.addEventListener("hashchange", revealProject);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", revealProject);
    };
  }, []);

  function filterProjects(option: string | null) {
    if (window.location.hash.startsWith("#project-")) {
      history.replaceState(history.state, "", "#projects");
    }
    setCategory(option);
  }

  const visibleProjects = projects.filter(project => matchesFilter(project, category));
  return (
    <section id="projects" className="section-space" aria-labelledby="projects-title">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">PROJECTS</p>
          <h2 id="projects-title" className="section-title">Selected work</h2>
        </Reveal>
        <div role="group" aria-label="Filter projects" className="project-filters">
          {[null, ...categories, inProgress].map(option => (
            <button key={option ?? "all"} type="button" aria-pressed={category === option}
              aria-controls="project-list" onClick={() => filterProjects(option)}>
              {option ?? "All"} <span>{projects.filter(p => matchesFilter(p, option)).length}</span>
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">Showing {visibleProjects.map(p => p.title).join(" and ")}</p>
        <div id="project-list" className="grid gap-8">
          {visibleProjects.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}

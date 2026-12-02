import { Reveal } from "../components/Reveal";
import { skillGroups } from "../data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">TECHNICAL SKILLS</p>
          <h2 className="section-title font-bold">My Technical Toolkit.</h2>
          <p className="section-subtitle">My skills and areas of focus.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.04}>
              <article className="surface-card h-full">
                <h3 className="font-display text-lg font-semibold text-(--color-ink)">{group.title}</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-(--color-accent-soft)">
                  {group.items.map((skill) => (
                    <li key={skill} className="pl-1 text-sm font-medium leading-6 text-(--color-ink)/85">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

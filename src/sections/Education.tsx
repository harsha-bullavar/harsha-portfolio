import { GraduationCap } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { educationEntries } from "../data/portfolio";

export function Education() {
  return (
    <section id="education" className="px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">EDUCATION</p>
          <h2 className="section-title">Learning, at every stage.</h2>
        </Reveal>
        <div className="relative mt-10 space-y-4 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-(--color-border)">
          {educationEntries.map((entry, index) => (
            <Reveal key={entry.institution} delay={index * 0.08} className="relative pl-12">
              <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-(--color-border) bg-(--color-card) text-(--color-accent-soft)">
                <GraduationCap size={19} />
              </span>
              <article className="surface-card">
                <p className="text-xs font-semibold tracking-wide text-(--color-accent-soft)">{entry.duration}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-(--color-ink)">{entry.institution}</h3>
                <p className="mt-1 text-sm text-(--color-text-secondary)">{entry.qualification}</p>
                <p className="mt-1 text-sm text-(--color-text-secondary)">{entry.branch}</p>
                {entry.academicDetails && <p className="mt-3 text-sm leading-6 text-(--color-text-secondary)">{entry.academicDetails}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Clock3 } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { displayDate, experience, milestones, statusFor } from "../data/journey";
import "./Journey.css";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-space">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">EXPERIENCE</p>
          <h2 className="section-title" id="experience-title">Professional experience</h2>
        </Reveal>
        {experience.map(item => (
          <Reveal key={item.organization + item.start} className="mt-7">
            <article className="surface-card flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-5">
                <BriefcaseBusiness aria-hidden="true" className="rounded-2xl bg-(--color-accent)/10 p-3 text-(--color-accent-soft)" size={52} />
                <div>
                  <p className="journey-label">{statusFor(item)}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{item.role}</h3>
                  <p className="mt-1 text-(--color-text-secondary)">{item.organization}</p>
                </div>
              </div>
              <dl className="grid gap-3 text-sm">
                <div>
                  <dt className="flex items-center gap-2 text-(--color-text-secondary)"><CalendarDays size={16} aria-hidden="true" /> Start date</dt>
                  <dd className="mt-1 pl-6"><time dateTime={item.start}>{displayDate(item.start)}</time></dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-(--color-text-secondary)"><Clock3 size={16} aria-hidden="true" /> Planned duration</dt>
                  <dd className="mt-1 pl-6">{item.duration}</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="section-space section-tint">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">JOURNEY</p>
          <h2 className="section-title" id="journey-title">Milestones</h2>
        </Reveal>
        <ol className="journey-list">
          {milestones.map(item => (
            <li key={item.start + item.title}>
              <Reveal>
                <a href={item.href}>
                  <time dateTime={item.start}>{displayDate(item.start)}</time>
                  <div>
                    <p className="journey-label">{item.kind}{item.entry && " · " + statusFor(item.entry)}</p>
                    <h3 className="my-1 font-display text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-(--color-text-secondary)">{item.detail}</p>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

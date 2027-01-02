import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Clock3, FileText } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { displayDate, experience, milestones } from "../data/journey";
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
              <div className="flex min-w-0 flex-[1_1_28rem] flex-wrap items-center gap-5">
                {item.logo ? (
                  <img src={item.logo} alt="" width={52} height={52}
                    className="size-[52px] self-start rounded-2xl bg-white object-contain" />
                ) : (
                  <BriefcaseBusiness aria-hidden="true" className="rounded-2xl bg-(--color-accent)/10 p-3 text-(--color-accent-soft)" size={52} />
                )}
                <div className="min-w-0 flex-[1_1_16rem] wrap-anywhere">
                  <p className="journey-label">{item.confirmedStatus}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{item.role}</h3>
                  <p className="mt-1 text-(--color-text-secondary)">{item.organization}</p>
                  {item.category && <p className="mt-2 text-sm font-medium">{item.category}</p>}
                  <p className="mt-2 max-w-prose text-sm leading-6 text-(--color-text-secondary)">{item.description}</p>
                  {item.appointment && (
                    <>
                      <h4 className="mt-4 text-sm font-semibold">Assigned responsibilities</h4>
                      <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-(--color-text-secondary)">
                        {item.appointment.responsibilities.map(task => <li key={task}>{task}</li>)}
                      </ul>
                      <a className="action-button action-button-secondary mt-5" href={item.appointment.letter}
                        target="_blank" rel="noopener noreferrer">
                        <FileText size={17} aria-hidden="true" className="shrink-0" />
                        View Appointment Letter<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </>
                  )}
                </div>
              </div>
              <dl className="grid gap-3 text-sm">
                <div>
                  <dt className="flex items-center gap-2 text-(--color-text-secondary)"><CalendarDays size={16} aria-hidden="true" /> {item.appointment ? "Appointment date" : "Start date"}</dt>
                  <dd className="mt-1 pl-6"><time dateTime={item.start}>{displayDate(item.start)}</time></dd>
                </div>
                {item.appointment && (
                  <div>
                    <dt className="flex items-center gap-2 text-(--color-text-secondary)"><Clock3 size={16} aria-hidden="true" /> Tenure · {item.appointment.tenure}</dt>
                    <dd className="mt-1 pl-6">{displayDate(item.start.slice(0, 7))} – Present</dd>
                  </div>
                )}
                <div>
                  <dt className="flex items-center gap-2 text-(--color-text-secondary)"><Clock3 size={16} aria-hidden="true" /> Expected completion</dt>
                  <dd className="mt-1 pl-6"><time dateTime={item.end}>{displayDate(item.end)}</time></dd>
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
                    <p className="journey-label">{item.kind}{item.entry && " · " + item.entry.confirmedStatus}</p>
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

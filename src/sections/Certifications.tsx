import { ExternalLink } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { CERTIFICATIONS, isLearningCredential, type Certification } from "../data/certifications";

function CredentialCard({ record }: { record: Certification }) {
  return (
    <article className="surface-card flex h-full flex-col gap-4">
      <a className="credential-preview" href={record.credentialUrl} target="_blank" rel="noopener noreferrer"
        aria-label={`View credential: ${record.title} (PDF, new tab)`}>
        <img loading="lazy" decoding="async" src={record.image ?? record.credentialUrl.replace(/\.pdf$/i, ".jpg")}
          alt={`${record.title} certificate`} />
        <span>View credential <ExternalLink size={15} aria-hidden="true" /></span>
      </a>
      <div>
        <p className="journey-label">{record.kind}</p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{record.title}</h3>
        <p className="mt-3 text-sm leading-6">{record.organization}</p>
        {record.date && <p className="mt-1 text-sm leading-6 text-(--color-text-secondary)">{record.date}</p>}
      </div>
    </article>
  );
}

function Credentials({ courses }: { courses: boolean }) {
  const id = courses ? "certifications" : "achievements";
  const records = CERTIFICATIONS
    .filter(c => isLearningCredential(c) === courses)
    .sort((a, b) => {
      if (!a.start || !b.start) return Number(!a.start) - Number(!b.start);
      return a.start.localeCompare(b.start);
    });
  return (
    <section id={id} className={courses ? "section-space section-tint" : "section-space"} aria-labelledby={id + "-title"}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">{courses ? "CERTIFICATIONS" : "ACHIEVEMENTS"}</p>
          <h2 className="section-title" id={id + "-title"}>{courses ? "Courses & workshops" : "Hackathons & competitions"}</h2>
        </Reveal>
        <div className={records.length === 1 ? "mt-7 credential-wide" : "mt-7 grid gap-5 md:grid-cols-2"}>
          {records.map((record, i) => (
            <Reveal key={record.credentialUrl} delay={Math.min(i, 3) * .07}>
              <CredentialCard record={record} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certifications() { return <Credentials courses />; }
export function Achievements() { return <Credentials courses={false} />; }

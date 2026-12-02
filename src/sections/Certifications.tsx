import { Award, ExternalLink } from "lucide-react";
import { Reveal } from "../components/Reveal";

type Certification = {
  title: string;
  organization: string;
  date: string;
  credentialUrl?: string;
  image?: string;
};

const CERTIFICATIONS: Certification[] = [
  {
    title: "CodeClash Hackathon 2025 — Certificate of Participation",
    organization: "GeeksforGeeks",
    date: "October 13, 2025 · GM University Campus",
    credentialUrl: "/certifications/Harsha-BR-GFG-CodeClash-2025.pdf",
  },
  {
    title: "Ideathon 2025 — National Level Idea Pitching Contest",
    organization: "Bangalore Institute of Technology",
    date: "September 29, 2025",
    credentialUrl: "/certifications/Harsha-BR-BIT-Ideathon-2025.pdf",
  },
  {
    title: "Digital Essentials — Mastering Everyday Tech Tools",
    organization: "GM University",
    date: "Semester 2 · Academic Year 2024–25",
    credentialUrl: "/certifications/Digital-Essentials-Mastering-Everyday-Tech-Tools.pdf",
  },
  {
    title: "IDEA Hackathon — Ayush Habba 2026",
    organization: "GM University · Ayush Habba 2026 Committee",
    date: "January 31–February 1, 2026 · Mangalore",
    credentialUrl: "/certifications/Harsha-BR-Ayush-Habba-IDEA-Hackathon-2026.pdf",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="bg-(--color-background-secondary) px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label">CERTIFICATIONS</p>
          <h2 className="section-title">Learning, one step at a time.</h2>
        </Reveal>
        {CERTIFICATIONS.length === 0 ? (
          <Reveal delay={0.1}>
            <div className="empty-state mt-10">
              <Award size={26} strokeWidth={1.5} className="shrink-0 text-(--color-accent-soft)" />
              <p>Certifications will appear here as I earn them.</p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((certification, index) => (
              <Reveal key={`${certification.title}-${certification.organization}`} delay={index * 0.06}>
                <article className="surface-card h-full">
                  {certification.image && (
                    <img src={certification.image} alt={`${certification.title} certificate`} loading="lazy" className="mb-5 aspect-video w-full rounded-lg object-cover" />
                  )}
                  <h3 className="font-display text-base font-semibold text-(--color-ink)">{certification.title}</h3>
                  <p className="mt-2 text-sm text-(--color-text-secondary)">{certification.organization}</p>
                  <p className="mt-1 text-xs text-(--color-text-secondary)">{certification.date}</p>
                  {certification.credentialUrl && (
                    <a href={certification.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-(--color-accent-soft) hover:text-(--color-ink)">
                      View credential <ExternalLink size={14} />
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

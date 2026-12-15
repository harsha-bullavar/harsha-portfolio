import { ArrowUpRight, FileBadge, FolderGit2, Network, Radar, ScanSearch } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { CERTIFICATIONS } from "../data/certifications";
import { projects } from "../data/projects";

const focusAreas = [
  { icon: Network, title: "Network security", detail: "How devices communicate and where unusual activity can show up." },
  { icon: Radar, title: "Alert triage", detail: "How to use sign-in patterns and source IPs to decide which alerts deserve a closer look." },
  { icon: ScanSearch, title: "Digital forensics & incident response", detail: "How to reconstruct the sequence of events behind a security alert." },
];

const profileLinks = [
  { icon: FolderGit2, label: "Projects", href: "#projects", count: projects.length },
  { icon: FileBadge, label: "Certificates", href: "#certifications", count: CERTIFICATIONS.filter(item => item.credentialUrl).length },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-tint section-space">
      <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="section-label">ABOUT ME</p>
          <h2 id="about-title" className="section-title">Hi, I’m Harsha Bullavar.</h2>
          <div className="mt-5 max-w-prose space-y-4 leading-7 text-(--color-text-secondary)">
            <p>
              I’m studying Computer Science Engineering with a focus on Information Security at GM University.
              I’m drawn to defensive security because I like figuring out what happened from the traces people leave in a system.
            </p>
            <p>
              My goal is to work as a SOC analyst. Building SENTINEL gives me a way to practice investigating alerts.
              I use it to look for suspicious patterns in failed sign-ins and decide what to check next.
            </p>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {profileLinks.map(({ icon: Icon, label, href, count }) => (
              <a key={href} href={href} className="surface-card group grid grid-cols-[1fr_auto] items-center gap-y-2" style={{ padding: "clamp(.875rem, 2vw, 1.25rem)" }}>
                <Icon size={20} className="text-(--color-accent-soft)" aria-hidden="true" />
                <ArrowUpRight size={16} className="text-(--color-text-secondary) group-hover:text-(--color-accent-soft)" aria-hidden="true" />
                <span className="col-span-2 flex flex-col items-baseline gap-x-2 text-sm sm:flex-row text-(--color-text-secondary)">
                  <strong className="font-display text-3xl text-(--color-ink)">{count}</strong> {label}
                </span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <aside aria-labelledby="focus-title" className="surface-card relative isolate overflow-hidden">
            <div aria-hidden="true" className="ambient-spot absolute -top-32 -right-28 -z-10 size-72" />
            <h3 id="focus-title" className="font-display text-2xl font-semibold tracking-tight">What I’m learning</h3>
            <dl className="mt-2 divide-y divide-(--color-border)">
              {focusAreas.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="relative py-5 pl-13 last:pb-1">
                  <dt className="font-semibold">
                    <span className="absolute left-0 grid size-10 place-items-center rounded-xl bg-(--color-accent)/10 text-(--color-accent-soft)">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    {title}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-(--color-text-secondary)">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

import { Reveal } from "../components/Reveal";
import { Tilt } from "../components/Tilt";
import { ScribbleUnderline } from "../components/Doodles";
import { Shield, Search, Database } from "lucide-react";

const FOCUS = [
  { icon: Shield, title: "SOC Operations", text: "Monitoring and triage" },
  { icon: Search, title: "Blue Team & DFIR", text: "Defence, forensics, incident response" },
  { icon: Database, title: "Foundations", text: "C, Python, SQL, web development" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; About Me</p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Hi, I&rsquo;m Harsha &mdash; I&rsquo;m learning to protect systems.
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-violet)" />
          </h2>
          <p className="mt-6 max-w-lg text-(--color-ink)/85">
            I&rsquo;m an Information Security student at GM University, pursuing Computer Science Engineering with a focus on Cybersecurity.
            I have a solid foundation in C, Python, SQL and web development, and I love learning about network security and system protection.
            Right now I&rsquo;m strengthening my skills through continuous learning and academic projects.
            I&rsquo;m especially drawn to SOC operations, Blue Team security, and Digital Forensics &amp; Incident Response (DFIR).
          </p>
        </Reveal>
        <div className="grid gap-4">
          {FOCUS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <Tilt className="flex items-center gap-4 rounded-2xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-5 shadow-[4px_5px_0_0_var(--color-shadow)] hover:border-(--color-accent)/60">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-(--color-accent) text-(--color-canvas)"><Icon size={20} /></span>
                <div><p className="font-display font-extrabold">{title}</p><p className="text-sm text-(--color-ink)/70">{text}</p></div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

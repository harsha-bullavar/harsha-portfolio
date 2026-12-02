import { Network, Radar, Shield } from "lucide-react";
import { Reveal } from "../components/Reveal";

const LEARNING_INTERESTS = [
  { icon: Shield, title: "Information security", text: "Learning security fundamentals and ways to protect digital systems." },
  { icon: Network, title: "Network security", text: "Exploring how networks communicate and how their environments can be secured." },
  { icon: Radar, title: "SOC & incident response", text: "Building familiarity with alert triage, digital forensics and incident response." },
];

export function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-(--color-background-secondary) px-6 py-20 md:px-12 md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-(--color-accent)/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14 lg:gap-16">
        <div className="max-w-2xl md:pt-2">
          <Reveal>
            <p className="section-label">ABOUT ME</p>
            <h2 className="section-title">A Little About Me.</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-(--color-text-secondary)">
              I&apos;m Harsha Bullavar, an engineering student with a strong interest in technology, software development and problem-solving. I enjoy exploring how things work, learning new technologies and turning ideas into practical solutions.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-(--color-text-secondary)">
              My journey is about continuous learning, experimenting with new concepts and improving my technical skills. I&apos;m looking forward to building meaningful projects and growing as a developer.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.12} className="w-full">
          <aside className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-(--color-border)/80 bg-gradient-to-br from-(--color-card) via-(--color-canvas-raised) to-(--color-canvas) p-6 shadow-[0_20px_56px_rgba(3,10,26,0.26)] sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-(--color-accent)/12 blur-3xl" />
            <div className="relative">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-(--color-accent-soft)">LEARNING INTERESTS</p>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-(--color-ink)">Currently Exploring.</h3>
                <p className="mt-2 text-sm leading-6 text-(--color-text-secondary)">
                  Areas I&apos;m learning about and building familiarity with.
                </p>
              </div>
              <div className="mt-6">
                {LEARNING_INTERESTS.map(({ icon: Icon, title, text }, index) => (
                  <div key={title} className={`flex gap-4 py-4 first:pt-0 last:pb-0 ${index > 0 ? "border-t border-(--color-border)/70" : ""}`}>
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--color-accent)/10 text-(--color-accent-soft)">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <h4 className="text-sm font-semibold text-(--color-ink)">{title}</h4>
                      <p className="mt-1 text-sm leading-6 text-(--color-text-secondary)">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { GraduationCap } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { Tilt } from "../components/Tilt";
import { ScribbleUnderline } from "../components/Doodles";

const EDU = [
  { school: "GM Institute of Technology", degree: "Bachelor of Technology, Computer Science Engineering (Cybersecurity)", when: "September 2024" },
  { school: "Sri Taralabalu Jagadguru College of Physical Education, Davangere", degree: "PUC, PCMB", when: "June 2022 – February 2024" },
];

export function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section id="education" className="relative px-6 py-20 md:px-12">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; Education</p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Where I&rsquo;ve studied
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-violet)" />
          </h2>
        </Reveal>
        <div ref={ref} className="relative mt-12 space-y-8 pl-10">
          <div className="absolute left-[15px] top-0 h-full w-0.5 bg-(--color-ink)/10" />
          <motion.div style={{ scaleY, transformOrigin: "top" }} className="absolute left-[15px] top-0 h-full w-0.5 bg-(--color-accent) shadow-[0_0_12px_var(--color-accent)]" />
          {EDU.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.1} className="relative">
              <span className="absolute -left-10 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-(--color-accent) text-(--color-canvas)"><GraduationCap size={16} /></span>
              <Tilt className="rounded-2xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-6 shadow-[4px_5px_0_0_var(--color-shadow)] hover:border-(--color-accent)/60">
                <p className="font-display text-lg font-extrabold">{e.school}</p>
                <p className="mt-1 text-(--color-ink)/80">{e.degree}</p>
                <p className="mt-2 text-sm font-semibold text-(--color-accent)">{e.when}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

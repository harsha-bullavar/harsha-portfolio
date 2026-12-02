import { motion } from "motion/react";
import { Reveal } from "../components/Reveal";
import { ScribbleUnderline } from "../components/Doodles";

const GROUPS = [
  { title: "Top Skills", items: ["Web Development", "Database Management System (DBMS)", "Python"] },
  { title: "Languages", items: ["Python", "C", "SQL"] },
  { title: "Focus Areas", items: ["Cybersecurity", "Network Security", "System Protection", "SOC Operations", "Blue Team Security", "DFIR"] },
];

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; Skills</p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            What I work with
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-accent)" />
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.1}>
              <h3 className="mb-4 font-display text-lg font-extrabold text-(--color-violet) [text-shadow:0_0_0_transparent] brightness-150">{g.title}</h3>
              <div className="flex flex-wrap gap-3">
                {g.items.map((s) => (
                  <motion.span key={s} whileHover={{ scale: 1.08, y: -3 }} transition={{ type: "spring", stiffness: 300, damping: 16 }}
                    className="rounded-xl border-2 border-(--color-violet)/40 bg-(--color-canvas-raised) px-4 py-2 text-sm font-semibold shadow-[3px_4px_0_0_var(--color-shadow)] hover:border-(--color-accent) hover:text-(--color-accent)">
                    {s}
                  </motion.span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

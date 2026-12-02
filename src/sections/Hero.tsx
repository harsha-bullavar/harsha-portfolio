import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Shield, ChevronDown, Mail } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";
import { Particles } from "../components/Particles";
import { Shield3D } from "../components/Shield3D";
import { ScribbleUnderline, HalftoneDots, SparkleBurst } from "../components/Doodles";

const TAGLINE = "Aspiring SOC analyst learning to defend systems.";
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

function Typed({ text }: { text: string }) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) return;
    const start = setTimeout(() => {
      const id = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 1)), 40);
    }, 900);
    return () => clearTimeout(start);
  }, [text, reduce]);
  return <span className="caret" aria-label={text}>{text.slice(0, n)}</span>;
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-32 pb-24 md:px-12 md:pt-40">
      <Particles />
      <div className="pointer-events-none absolute -left-16 top-24 h-64 w-64 rounded-full bg-(--color-violet)/25 blur-3xl" />
      <HalftoneDots className="pointer-events-none absolute left-4 bottom-10 h-28 w-44 text-(--color-cyan) opacity-30 md:left-10" />
      <SparkleBurst className="pointer-events-none absolute right-[8%] top-16 h-8 w-8 text-(--color-gold) opacity-70" />
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
        initial="hidden" animate="show"
        className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-2"
      >
        <div>
          <motion.p variants={item} className="mb-4 inline-flex items-center gap-2 rounded-full bg-(--color-canvas-raised) px-4 py-1.5 text-sm font-medium text-(--color-ink)/80">
            <Shield size={14} className="text-(--color-accent)" /> Hey, I&rsquo;m
          </motion.p>
          <motion.h1 variants={item} className="relative font-display text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
            Harsha<br />Bullavar
            <ScribbleUnderline className="absolute -bottom-4 left-0 h-4 w-48 text-(--color-accent) sm:w-56" />
          </motion.h1>
          <motion.p variants={item} className="mt-9 max-w-md text-lg font-medium text-(--color-ink)/85">
            <Typed text={TAGLINE} />
          </motion.p>
          <motion.p variants={item} className="mt-3 max-w-md text-sm text-(--color-ink)/65">
            Information Security Student @ GM University &middot; Cybersecurity Enthusiast &middot; Davangere, India
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 rounded-full bg-(--color-accent) px-7 py-4 font-display text-sm font-extrabold text-(--color-canvas) shadow-[4px_6px_0_0_var(--color-shadow)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_var(--color-accent)]">
              <Mail size={16} /> Get in touch
            </MagneticButton>
            <MagneticButton onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full border-2 border-(--color-ink)/25 px-7 py-4 font-display text-sm font-extrabold transition-colors hover:border-(--color-accent) hover:text-(--color-accent)">
              About me
            </MagneticButton>
          </motion.div>
        </div>
        <motion.div variants={item} className="flex justify-center md:justify-end"><Shield3D /></motion.div>
      </motion.div>
      <motion.a href="#about" data-cursor="grow" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-(--color-ink)/60 md:flex" aria-label="Scroll down">
        <span className="font-display text-xs font-bold uppercase tracking-widest">Scroll</span><ChevronDown size={18} />
      </motion.a>
    </section>
  );
}

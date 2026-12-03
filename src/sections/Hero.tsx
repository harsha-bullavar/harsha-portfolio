import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, Circle, Download } from "lucide-react";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.6 } },
  };

  return (
    <section id="top" className="relative flex min-h-[92vh] scroll-mt-24 items-center overflow-hidden px-6 pb-16 pt-28 sm:pb-20 sm:pt-32 md:px-12">
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } } }}>
          <motion.p variants={reveal} className="mb-5 flex items-center gap-2 text-sm font-medium tracking-wide text-(--color-text-secondary)">
            <span className="text-(--color-accent-soft)">HELLO, I&apos;M</span>
          </motion.p>
          <motion.h1 variants={reveal} className="font-display text-5xl font-bold leading-[1.06] tracking-tight text-(--color-ink) sm:text-6xl lg:text-7xl">
            Harsha <span className="text-(--color-accent-soft)">Bullavar</span>
          </motion.h1>
          <motion.p variants={reveal} className="mt-5 text-lg font-medium text-(--color-ink) sm:text-xl">
            Engineering Student <span className="text-(--color-accent-soft)">|</span> <span className="text-(--color-accent-soft)">Cybersecurity &amp; AI Enthusiast</span>
          </motion.p>
          <motion.p variants={reveal} className="mt-5 max-w-xl text-base leading-7 text-(--color-text-secondary)">
            I&apos;m an engineering student passionate about technology, problem-solving and exploring how things work. I&apos;m continuously learning and building my skills to turn ideas into practical solutions.
          </motion.p>
          <motion.p variants={reveal} className="mt-6 inline-flex items-center gap-2 rounded-full border border-(--color-border) bg-(--color-card)/80 px-3.5 py-2 text-xs font-semibold tracking-wide text-(--color-text-secondary)">
            <Circle size={8} fill="currentColor" className="text-(--color-accent-soft)" />
            OPEN TO LEARNING &amp; OPPORTUNITIES
          </motion.p>
          <motion.div variants={reveal} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="action-button action-button-primary">Explore My Work <ArrowRight size={16} /></a>
            <a href="/resume/Harsha_Resume.pdf" download="Harsha Resume.pdf" className="action-button action-button-secondary">
              <Download size={16} /> Download Resume
            </a>
            <a href="#contact" className="action-button action-button-secondary">Get In Touch <ArrowRight size={16} /></a>
          </motion.div>
        </motion.div>
        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.2 }}
          className="relative flex justify-center lg:justify-end">
          <div className="cyber-avatar" aria-label="Illustration of Harsha as a cyber engineer">
            <img
              src="/hero/neon-cyber-avatar.png?v=2"
              alt=""
              className="cyber-avatar-image"
              fetchPriority="high"
            />
          </div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs text-(--color-text-secondary) transition-colors hover:text-(--color-accent-soft)">
        DISCOVER MORE <ArrowDown size={14} />
      </a>
    </section>
  );
}

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 120);
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    LINKS.forEach((l) => { const el = document.getElementById(l.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.header
      animate={{ y: hidden && !open ? "-110%" : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40 bg-(--color-canvas)/70 px-6 py-4 backdrop-blur-md md:px-12"
    >
      <div className="flex items-center justify-between">
        <a href="#top" data-cursor="grow" className="font-display text-xl font-extrabold tracking-tight">
          HARSHA<span className="text-(--color-accent)">.</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} data-cursor="grow"
              className={`relative text-sm font-medium transition-colors hover:text-(--color-accent) ${active === l.id ? "text-(--color-accent)" : "text-(--color-ink)/80"}`}>
              {l.label}
              {active === l.id && (
                <motion.span layoutId="nav-active" className="absolute -bottom-2 left-0 h-0.5 w-full rounded bg-(--color-accent)" />
              )}
            </a>
          ))}
        </nav>
        <button onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-(--color-ink)/25 md:hidden">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && (
        <nav className="mt-4 flex flex-col gap-4 pb-2 md:hidden">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}
              className={active === l.id ? "text-(--color-accent)" : "text-(--color-ink)/80"}>{l.label}</a>
          ))}
        </nav>
      )}
    </motion.header>
  );
}

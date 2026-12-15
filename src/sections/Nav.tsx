import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const JOURNEY_LINKS = [
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
  { label: "Achievements", id: "achievements" },
  { label: "Education", id: "education" },
  { label: "Timeline", id: "journey" },
];

const LINKS = [
  { label: "Home", id: "top" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  ...JOURNEY_LINKS,
  { label: "Contact", id: "contact" },
];

function JourneyLinks({ active }: { active: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) ref.current.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  return (
    <details ref={ref} className="journey-nav"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
      <summary data-active={JOURNEY_LINKS.some(link => link.id === active)}>
        Journey <ChevronDown size={15} aria-hidden="true" />
      </summary>
      <div>
        {JOURNEY_LINKS.map(link => (
          <a key={link.id} href={"#" + link.id} aria-current={active === link.id ? "location" : undefined}
            onClick={() => { if (ref.current) ref.current.open = false; }}>
            {link.label}
          </a>
        ))}
      </div>
    </details>
  );
}

export function Nav() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 280);
      let current = "top";

      LINKS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top + window.scrollY <= marker) current = id;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "contact";
      }

      setActive(current);
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (open && headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.requestAnimationFrame(() => firstMobileLinkRef.current?.focus());

    return () => {
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnDesktopResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    };
    window.addEventListener("resize", closeOnDesktopResize);
    return () => window.removeEventListener("resize", closeOnDesktopResize);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className="site-header"
    >
      <div className="nav-bar">
        <a
          href="#top"
          onClick={closeMenu}
          className="brand"
        >
          <span className="monogram">HB</span>{" "}<span>Harsha Bullavar</span>
          <span className="sr-only">Home</span>
        </a>
        <nav aria-label="Main navigation" className="desktop-links hidden items-center lg:flex">
          {LINKS.filter(link => !JOURNEY_LINKS.includes(link) || link.id === "journey").map(({ label, id }) => id === "journey" ? (
            <JourneyLinks key={id} active={active} />
          ) : (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`relative flex h-11 items-center text-sm font-semibold tracking-[0.01em] transition-colors duration-200 hover:text-(--color-accent-soft) ${
                active === id ? "text-(--color-accent-soft)" : "text-(--color-text-secondary)"
              }`}
            >
              {label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-1/4 bottom-0 h-[2px] rounded-full shadow-[0_0_9px_var(--color-accent)] origin-center bg-(--color-accent) transition-transform duration-200 ${
                  active === id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-(--color-border) bg-(--color-card)/50 text-(--color-ink) transition-colors duration-200 hover:border-(--color-accent) lg:hidden"
        >
          <span className="relative block h-5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0.5 top-[4px] h-[2px] w-[15px] rounded-full bg-current transition-[transform,top] duration-200 ${
                open ? "top-[9px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0.5 top-[9px] h-[2px] w-[15px] rounded-full bg-current transition-opacity duration-150 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0.5 top-[14px] h-[2px] w-[15px] rounded-full bg-current transition-[transform,top] duration-200 ${
                open ? "top-[9px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              tabIndex={-1}
              aria-label="Close navigation menu"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
              onClick={closeMenu}
              className="fixed inset-x-0 bottom-0 top-[72px] z-[40] h-[calc(100vh-72px)] w-full cursor-default bg-(--color-shadow)/55 backdrop-blur-[2px] lg:hidden"
            />
            <motion.nav
              id="mobile-navigation" data-lenis-prevent=""
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
              className="absolute left-0 right-0 top-[72px] z-[41] max-h-[calc(100vh-72px)] overflow-y-auto border-b border-(--color-border) bg-(--color-canvas)/98 px-4 py-3 shadow-[0_24px_50px_rgba(4,9,20,0.38)] backdrop-blur-xl sm:px-6 lg:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1">
                {LINKS.map(({ label, id }, index) => (
                  <a
                    key={id}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={`#${id}`}
                    onClick={closeMenu}
                    aria-current={active === id ? "location" : undefined}
                    className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-semibold transition-colors duration-200 hover:bg-(--color-elevated)/75 ${
                      active === id
                        ? "bg-(--color-accent)/10 text-(--color-accent-soft)"
                        : "text-(--color-text-secondary)"
                    }`}
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full bg-(--color-accent) transition-opacity ${
                        active === id ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                ))}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

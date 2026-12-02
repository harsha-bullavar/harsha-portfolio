import { Instagram, Linkedin, Mail } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { contactEmail } from "../data/portfolio";
const LINKEDIN = "https://www.linkedin.com/in/harsha-bullavar";
const INSTAGRAM = "https://www.instagram.com/harshhh._.a/";

const CONTACT_LINK_CLASS =
  "flex h-12 w-12 items-center justify-center rounded-full border border-(--color-border) bg-(--color-canvas)/50 text-(--color-text-secondary) transition-colors hover:border-(--color-accent) hover:bg-(--color-accent)/10 hover:text-(--color-accent-soft)";

export function Contact() {
  return (
    <section id="contact" className="bg-(--color-background-secondary) px-6 py-20 md:px-12 md:py-24">
      <Reveal>
        <div className="mx-auto max-w-6xl rounded-3xl border border-(--color-border) bg-(--color-card) px-6 py-10 md:px-12 md:py-14">
          <p className="section-label">CONTACT</p>
          <h2 className="section-title">Let&apos;s Connect.</h2>
          <p className="mt-4 max-w-xl leading-7 text-(--color-text-secondary)">
            I&apos;m always glad to connect, exchange ideas and learn from others in technology.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <a className={CONTACT_LINK_CLASS} href={`mailto:${contactEmail}`} aria-label="Send Harsha an email" title="Email">
              <Mail size={20} />
            </a>
            <a className={CONTACT_LINK_CLASS} href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="Harsha on LinkedIn" title="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a className={CONTACT_LINK_CLASS} href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Harsha on Instagram" title="Instagram">
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

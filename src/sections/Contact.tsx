import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { contactEmail } from "../data/portfolio";
import "./Contact.css";

const profiles = [
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/harsha-bullavar" },
  { name: "GitHub", icon: Github, href: "https://github.com/harsha-bullavar" },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/harshhh._.a/" },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-space">
      <div className="contact-panel">
        <div>
          <p className="section-label">CONTACT</p>
          <h2 id="contact-title">Let’s <span>connect.</span></h2>
          <p className="contact-invite">
            Have a question about SENTINEL or an idea for a defensive security project?
            I’d love to hear from you.
          </p>
        </div>
        <ul className="contact-profiles" aria-label="Contact options">
          <li>
            <a href={`mailto:${contactEmail}`}>
              <Mail size={21} aria-hidden="true" />
              Email
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </li>
          {profiles.map(({ name, icon: Icon, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon size={21} aria-hidden="true" />
                {name}
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

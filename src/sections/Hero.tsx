import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, Download, Mail, Pause, Play } from "lucide-react";

import { GhostHud } from "./GhostHud";
import portraitImage from "../assets/hero-portrait.png";
import hackerImage from "../assets/hacker-mode.webp";

const interests = ["Information Security Student", "Aspiring SOC Analyst", "Blue Team Enthusiast", "DFIR Enthusiast", "Full Stack Developer"];
function CareerInterests() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % interests.length), 3600);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <div className="career-line">
      <span className="sr-only">{interests.join(", ")}</span>
      <span aria-hidden="true" key={index}>{interests[index]}</span>
      {!reduced && (
        <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? "Resume career interests" : "Pause career interests"}>
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </div>
  );
}

function HeroIdentity() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  useEffect(() => {
    function pause() {
      if (document.hidden) setActive(false);
    }
    document.addEventListener("visibilitychange", pause);
    return () => document.removeEventListener("visibilitychange", pause);
  }, []);

  const portrait = (
    <img src={portraitImage} alt="Portrait of Harsha Bullavar"
      width={864} height={1152} fetchPriority="high" draggable={false} />
  );

  return (
    <div className="identity-frame" data-active={active}>
      <button type="button" className="identity-trigger" aria-label="Hacker Mode"
        aria-pressed={active} disabled={!ready}
        onPointerEnter={e => { if (ready && e.pointerType === "mouse") setActive(true); }}
        onPointerLeave={e => { if (e.pointerType === "mouse") setActive(false); }}
        onClick={e => {
          if (e.detail === 0 || (e.nativeEvent as PointerEvent).pointerType !== "mouse") {
            setActive(value => !value);
          }
        }}
        onBlur={() => setActive(false)}
        onKeyDown={e => { if (e.key === "Escape") setActive(false); }} />
      <span className="portrait-layer" aria-hidden={active}>{portrait}</span>
      <span className="hacker-layer" aria-hidden={!active}>
        <GhostHud active={active} />
        <img src={hackerImage} alt="Faceless blue hooded character" draggable={false}
          onLoad={e => {
            setReady(true);
            if (matchMedia("(hover: hover)").matches && e.currentTarget.closest(".identity-frame:hover")) setActive(true);
          }}
          onError={() => { setReady(false); setActive(false); }} />
      </span>
      <span className="ghost-pulse" aria-hidden="true" />
      <span className="scan-beam" aria-hidden="true" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="section-label">HELLO, I&apos;M</p>
          <h1 id="hero-name">Harsha <span>Bullavar</span></h1>
          <CareerInterests />
          <p className="hero-summary">
            I study information security at GM University. I build tools to analyze authentication logs and explore how defenders investigate suspicious activity.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="action-button action-button-primary">
              View Projects <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="/resume/Harsha_Resume.pdf" download="Harsha CV.pdf" className="action-button action-button-secondary">
              <Download size={17} aria-hidden="true" /> Download CV
            </a>
            <a href="#contact" className="action-button action-button-secondary">
              <Mail size={17} aria-hidden="true" /> Get in Touch
            </a>
          </div>
        </div>
        <HeroIdentity />
      </div>
    </section>
  );
}

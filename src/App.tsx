import { useEffect, useState } from "react";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Journey, Experience } from "./sections/Journey";
import { Certifications, Achievements } from "./sections/Certifications";
import { Education } from "./sections/Education";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { FluidCursor } from "./components/FluidCursor";
import { WelcomeIntro } from "./components/WelcomeIntro";
import { initHover } from "./lib/hover";
import { initLenis } from "./lib/lenis";

export default function App() {
  useEffect(initHover, []);

  const [showIntro, setShowIntro] = useState(() => {
    try {
      return sessionStorage.getItem("harsha-welcome-seen") !== "true";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!showIntro) return;
    try {
      sessionStorage.setItem("harsha-welcome-seen", "true");
    } catch {
      // Storage may be blocked. The introduction can still finish normally.
    }
  }, [showIntro]);

  useEffect(() => {
    const cleanupLenis = initLenis();
    return () => cleanupLenis?.();
  }, []);

  return (
    <>
      <FluidCursor />
      {showIntro && <WelcomeIntro onComplete={() => setShowIntro(false)} />}
      <div inert={showIntro} className="contents">
        <Nav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Achievements />
          <Education />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

import { useEffect, useState } from "react";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Certifications } from "./sections/Certifications";
import { Education } from "./sections/Education";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { WelcomeIntro } from "./components/WelcomeIntro";
import { initLenis } from "./lib/lenis";

export default function App() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("harsha-welcome-seen") === "true") return;
    sessionStorage.setItem("harsha-welcome-seen", "true");
    setShowIntro(true);
  }, []);

  useEffect(() => {
    const cleanupLenis = initLenis();
    return () => cleanupLenis?.();
  }, []);

  return (
    <>
      {showIntro && <WelcomeIntro onComplete={() => setShowIntro(false)} />}
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import Lenis from "lenis";

export function initLenis() {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let instance: Lenis | undefined;

  function syncMotion() {
    instance?.destroy();
    instance = motion.matches ? undefined : new Lenis({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
    });
  }

  syncMotion();
  motion.addEventListener("change", syncMotion);
  return () => {
    motion.removeEventListener("change", syncMotion);
    instance?.destroy();
  };
}

// Delegate across dynamically mounted tabs, links and gallery dialogs.
export function initHover() {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  let current: HTMLElement | null = null;
  let frame = 0;

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!current) return;
    current.removeAttribute("data-hover");
    current.style.removeProperty("--spot-x");
    current.style.removeProperty("--spot-y");
    current = null;
  }

  function track(event: PointerEvent) {
    if (!current || frame || !motion.matches || !current.matches(".action-button-secondary, .contact-profiles a, .skill-tabs button, .project-filters button")) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!current) return;
      const rect = current.getBoundingClientRect();
      current.style.setProperty("--spot-x", (event.clientX - rect.left) + "px");
      current.style.setProperty("--spot-y", (event.clientY - rect.top) + "px");
    });
  }

  function enter(event: PointerEvent) {
    if (event.pointerType !== "mouse") return clear();
    const target = event.target instanceof Element
      ? event.target.closest<HTMLElement>("a, button:not(.identity-trigger):enabled, summary") : null;
    if (target === current) return;
    clear();
    if (!target) return;
    current = target;
    target.setAttribute("data-hover", "");
    track(event);
  }

  function leave(event: PointerEvent) {
    if (current && !(event.relatedTarget instanceof Node && current.contains(event.relatedTarget))) clear();
  }

  document.addEventListener("pointerover", enter);
  document.addEventListener("pointerout", leave);
  document.addEventListener("pointermove", track, { passive: true });
  window.addEventListener("blur", clear);
  return () => {
    clear();
    document.removeEventListener("pointerover", enter);
    document.removeEventListener("pointerout", leave);
    document.removeEventListener("pointermove", track);
    window.removeEventListener("blur", clear);
  };
}

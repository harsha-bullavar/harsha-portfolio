import { useEffect, useRef } from "react";

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    const mobile = innerWidth < 768;
    const N = mobile ? 28 : 64;
    let w = 0, h = 0, raf = 0, mx = 0, my = 0;
    const css = getComputedStyle(document.documentElement);
    const col = css.getPropertyValue("--color-accent").trim() || "#00e0a0";
    const col2 = css.getPropertyValue("--color-violet").trim() || "#3f83ff";
    const resize = () => { w = c.parentElement!.clientWidth; h = c.parentElement!.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const pts = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * h, z: 0.3 + Math.random() * 0.7, vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15 }));
    const mm = (e: MouseEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const sy = scrollY * 0.05;
      for (const p of pts) {
        p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
        const x = p.x + mx * 40 * p.z, y = ((p.y - sy * p.z) % h + h) % h + my * 40 * p.z;
        ctx.beginPath(); ctx.arc(x, y, 1.2 + p.z * 1.6, 0, 7);
        ctx.fillStyle = p.z > 0.65 ? col : col2; ctx.globalAlpha = 0.25 * p.z + 0.1; ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    addEventListener("resize", resize); addEventListener("mousemove", mm);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("mousemove", mm); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-60" />;
}

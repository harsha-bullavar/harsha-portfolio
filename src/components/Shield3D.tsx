import { useEffect, useRef } from "react";
import { Shield, Lock, Terminal, Network, KeyRound, Eye } from "lucide-react";

const FACES = [Shield, Lock, Terminal, Network, KeyRound, Eye];
const T = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];

export function Shield3D() {
  const root = useRef<HTMLDivElement>(null);
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mx = 0, my = 0, raf = 0, t = 0, cx = 0, cy = 0;
    const mm = (e: MouseEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    addEventListener("mousemove", mm);
    const loop = () => {
      t += 0.35;
      cx += (mx - cx) * 0.06; cy += (my - cy) * 0.06;
      const s = scrollY;
      if (outer.current) outer.current.style.transform = `rotateX(${-20 + cy * 40 + s * 0.05}deg) rotateY(${t + cx * 60 + s * 0.15}deg)`;
      if (inner.current) inner.current.style.transform = `rotateX(${-t * 1.2}deg) rotateY(${-t * 0.8}deg)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); removeEventListener("mousemove", mm); };
  }, []);
  const size = 180, half = size / 2;
  return (
    <div ref={root} aria-hidden className="pointer-events-none relative mx-auto flex h-[320px] w-[320px] items-center justify-center md:h-[400px] md:w-[400px]" style={{ perspective: 900 }}>
      <div className="absolute h-64 w-64 rounded-full bg-(--color-accent)/20 blur-3xl" />
      <div className="absolute h-72 w-72 rounded-full border border-(--color-violet)/40 [transform:rotateX(70deg)] md:h-96 md:w-96" />
      <div ref={outer} className="relative [transform-style:preserve-3d]" style={{ width: size, height: size }}>
        {FACES.map((Icon, i) => (
          <div key={i} className="absolute inset-0 flex items-center justify-center border-2 border-(--color-accent)/70 bg-(--color-canvas-raised)/40 text-(--color-accent) shadow-[inset_0_0_30px_color-mix(in_srgb,var(--color-accent)_25%,transparent)]" style={{ transform: `${T[i]} translateZ(${half}px)` }}>
            <Icon size={56} strokeWidth={1.5} />
          </div>
        ))}
        <div ref={inner} className="absolute inset-0 m-auto [transform-style:preserve-3d]" style={{ width: 80, height: 80 }}>
          {T.map((tr, i) => (
            <div key={i} className="absolute inset-0 border border-(--color-violet) bg-(--color-violet)/20" style={{ transform: `${tr} translateZ(40px)` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

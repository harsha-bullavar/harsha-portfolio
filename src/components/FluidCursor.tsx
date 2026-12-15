import { useEffect, useRef } from "react";

const colors = ["#0066FF", "#007BFF", "#00A3FF", "#38BDF8", "#E0F7FF"];
const widths = [36, 21, 10, 5, 1.8];
const opacity = [.055, .12, .32, .78, 1];

function attachCursor(canvas: HTMLCanvasElement, sight: SVGSVGElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const points = Array.from({ length: 22 }, () => ({ x: 0, y: 0 }));
  const head = points[0];
  let x = 0, y = 0, speed = 0, frame = 0, last = 0, moved = 0;
  let interactive = false;
  let left = 0, top = 0, width = 0, height = 0;

  function clearTrail() {
    cancelAnimationFrame(frame);
    frame = speed = 0;
    ctx!.clearRect(left, top, width, height);
  }

  function stop() {
    sight.style.display = "none";
    clearTrail();
  }

  function resize() {
    stop();
    const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(3200000 / (innerWidth * innerHeight)));
    canvas.width = Math.ceil(innerWidth * scale);
    canvas.height = Math.ceil(innerHeight * scale);
    ctx!.setTransform(scale, 0, 0, scale, 0, 0);
    ctx!.lineCap = "round";
  }

  const draw = (now: number) => {
    const age = now - moved;
    if (age >= 460) return clearTrail();
    const dt = Math.min(40, Math.max(1, now - last));
    last = now;
    speed += (Math.min(1, Math.hypot(x - head.x, y - head.y) / (dt * 2.8)) - speed)
      * (1 - Math.exp(-dt / 60));
    sight.style.translate = `${x - 18}px ${y - 18}px`;
    sight.style.display = "block";
    head.x = x;
    head.y = y;

    // The tip stays on the pointer. Successive followers soften tight turns.
    const follow = 1 / (1 + (6 + 6 * speed) / dt);
    ctx.clearRect(left, top, width, height);
    let minX = x, maxX = x, minY = y, maxY = y;
    for (let i = 1; i < points.length; i++) {
      const p = points[i], prev = points[i - 1];
      p.x += (prev.x - p.x) * follow;
      p.y += (prev.y - p.y) * follow;
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }
    left = minX - 32;
    top = minY - 32;
    width = maxX - minX + 64;
    height = maxY - minY + 64;

    const fade = Math.min(1, (460 - age) / 360);
    const power = (.78 + speed * .22) * (interactive ? 1.16 : 1);
    // Overlapping translucent layers simulate bloom without full-screen blur.
    for (let layer = 0; layer < colors.length; layer++) {
      ctx.strokeStyle = colors[layer];
      const strength = opacity[layer] * power * fade * fade;
      let startX = x, startY = y;
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i], b = points[i + 1];
        const endX = (a.x + b.x) / 2, endY = (a.y + b.y) / 2;
        const taper = 1 - i / (points.length - 1);
        if (i === 0 || Math.abs(endX - startX) + Math.abs(endY - startY) > .6) {
          ctx.globalAlpha = Math.min(1, strength * taper);
          ctx.lineWidth = widths[layer] * power * taper;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.quadraticCurveTo(a.x, a.y, endX, endY);
          ctx.stroke();
          startX = endX;
          startY = endY;
        }
      }
    }
    frame = requestAnimationFrame(draw);
  };

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || document.hidden || event.buttons) return stop();
    x = event.clientX;
    y = event.clientY;
    moved = performance.now();
    interactive = event.target instanceof Element &&
      !!event.target.closest("a,button,summary,[role=button],[role=tab],label,[tabindex='0']");
    if (!frame) {
      for (const p of points) { p.x = x; p.y = y; }
      last = moved;
      frame = requestAnimationFrame(draw);
    }
  }

  resize();
  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  window.addEventListener("pointermove", move, options);
  window.addEventListener("resize", resize, options);
  window.addEventListener("blur", stop, options);
  document.addEventListener("visibilitychange", stop, options);
  document.documentElement.addEventListener("pointerleave", stop, options);
  return () => {
    controller.abort();
    stop();
    canvas.width = canvas.height = 0;
  };
}

export function FluidCursor() {
  const ref = useRef<HTMLCanvasElement>(null);
  const sight = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let detach: (() => void) | undefined;
    function sync() {
      detach?.();
      detach = media.matches && ref.current && sight.current ? attachCursor(ref.current, sight.current) : undefined;
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      detach?.();
    };
  }, []);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" width={0} height={0}
        className="pointer-events-none fixed inset-0 z-[101] h-full w-full" />
      <svg ref={sight} aria-hidden="true" width="36" height="36" viewBox="0 0 36 36"
        className="pointer-events-none fixed left-0 top-0 z-[102] motion-safe:animate-spin"
        style={{ display: "none", animationDuration: "4s", color: "var(--color-accent)" }}>
        <path d="M11 3H3V11 M25 3H33V11 M33 25V33H25 M11 33H3V25"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="18" cy="18" r="2.2" fill="currentColor" />
      </svg>
    </>
  );
}

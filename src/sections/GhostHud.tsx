import { useEffect, useRef } from "react";
import "./GhostHud.css";

const readings = [
  ["IDENTITY", "CLASSIFIED"], ["ACCESS LEVEL", "RESTRICTED"],
  ["SIGNAL", "ENCRYPTED"], ["PROTOCOL", "ACTIVE"],
  ["TRACE STATUS", "UNKNOWN"], ["DEFENSE SYSTEM", "ONLINE"],
];

export function GhostHud({ active }: { active: boolean }) {
  const panel = useRef<HTMLSpanElement>(null);

  // Only the decorative glyphs change. Leave React and the accessible name alone.
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const labels = Array.from(panel.current!.querySelectorAll("b"), node => ({
      node, text: node.textContent ?? "",
    }));
    let step = 0;
    const timer = window.setInterval(() => {
      step++;
      for (const { node, text } of labels) {
        node.textContent = text.replace(/[A-Z]/g, (letter, i) =>
          i < text.length * (step - 2) / 8 ? letter : "0123456789ABCDEF"[Math.floor(Math.random() * 16)]);
      }
      if (step === 10) clearInterval(timer);
    }, 72);
    return () => {
      clearInterval(timer);
      for (const { node, text } of labels) node.textContent = text;
    };
  }, [active]);

  return (
    <span className="ghost-hud" ref={panel} aria-hidden="true">
      <span className="ghost-field" />
      <span className="ghost-radar">
        <span className="ghost-sweep" />
        <svg viewBox="0 0 360 360" fill="none" stroke="currentColor">
          <circle cx="180" cy="180" r="176" strokeDasharray="1 5.144" strokeWidth="6" />
          <circle cx="180" cy="180" r="164" strokeDasharray="76 8 2 6 12 25" strokeWidth="2" />
          <circle cx="180" cy="180" r="146" strokeDasharray="118 6 4 10" />
        </svg>
      </span>
      <svg className="ghost-lines" viewBox="0 0 400 500" fill="none" stroke="currentColor">
        <defs>
          <g id="ghost-guide">
            <path d="M13 126H88L111 149H125 M13 220H77L96 239 M13 402H70L90 382" />
            <path d="M10 126h10m-10 94h10m-10 182h10" strokeWidth="3" />
          </g>
        </defs>
        <use href="#ghost-guide" />
        <use href="#ghost-guide" transform="translate(400 0) scale(-1 1)" />
        <path className="ghost-wave" d="M14 231h9l3 -5 4 11 5 -14 4 13 4 -8 3 3h17" />
        <path className="ghost-arc" d="M118 157l-13 25 4 -3 -16 26 6 -4 -9 15 M298 245l13 18 -3 -9 19 32 -4 -1 9 17" />
      </svg>
      <span className="ghost-code">0F<br/>A1<br/>08<br/>F2</span>
      <span className="ghost-code right-code">1B<br/>04<br/>CE<br/>10</span>
      <span className="ghost-dust" />
      <span className="ghost-title"><b>GHOST PROTOCOL</b>HACKER MODE ACTIVATED</span>
      {readings.map(([key, value], i) => (
        <span key={key} className={"ghost-reading station-" + i}>
          {key}<b>{value}</b>
          {i === 3 && <span className="ghost-bars"><i/><i/><i/><i/><i/><i/></span>}
        </span>
      ))}
      <span className="ghost-footer"><b>// DIGITAL GHOST ONLINE</b></span>
    </span>
  );
}

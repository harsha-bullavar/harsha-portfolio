import { useEffect } from "react";
import { Radio, Shield } from "lucide-react";

export function WelcomeIntro({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(onComplete, reducedMotion ? 500 : 2800);
    return () => window.clearTimeout(timeout);
  }, [onComplete]);

  return (
    <div className="welcome-intro" role="status" aria-live="polite">
      <div className="welcome-grid" aria-hidden="true" />
      <div className="welcome-orbit welcome-orbit-one" aria-hidden="true" />
      <div className="welcome-orbit welcome-orbit-two" aria-hidden="true" />
      <div className="welcome-content">
        <p className="welcome-status"><Radio size={14} /> CONNECTION ESTABLISHED</p>
        <div className="welcome-emblem" aria-hidden="true"><Shield size={42} strokeWidth={1.2} /></div>
        <h1>HEY, STRANGER.</h1>
        <p className="welcome-lead">You&apos;ve entered a different kind of space.</p>
        <p className="welcome-subtitle">Exploring the digital world, one connection at a time.</p>
        <p className="welcome-message">WELCOME, VISITOR</p>
        <p className="welcome-initializing">INITIALIZING YOUR EXPERIENCE...</p>
        <div className="welcome-progress" aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}

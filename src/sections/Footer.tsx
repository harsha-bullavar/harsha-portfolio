import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <div className="footer-signature">
          <span className="monogram" aria-hidden="true">HB</span>
          <div>
            <p>Designed &amp; built by Harsha Bullavar</p>
            <small>© {new Date().getFullYear()} Harsha Bullavar. All rights reserved.</small>
          </div>
        </div>
        <nav aria-label="Footer">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#journey">Journey</a>
          <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </nav>
      </div>
    </footer>
  );
}

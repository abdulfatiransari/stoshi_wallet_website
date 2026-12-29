import Logo from "./Logo";
import type { NavActive } from "./Header";

export default function Footer({ active = "none" }: { active?: NavActive }) {
  const isHome = active === "home";
  const hash = (id: string) => (isHome ? id : `/${id}`);

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>
              Self-custody means you hold your keys and your responsibility.
              Never share your recovery phrase with anyone.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="/" aria-current={active === "home" ? "page" : undefined}>
              Home
            </a>
            <a href={hash("#features")}>Features</a>
            <a href={hash("#offline")}>Offline</a>
            <a href={hash("#market")}>Market</a>
            <a
              href="/privacy"
              aria-current={active === "privacy" ? "page" : undefined}
            >
              Privacy
            </a>
            <a
              href="/terms"
              aria-current={active === "terms" ? "page" : undefined}
            >
              Terms
            </a>
          </nav>
        </div>
        <div className="footer-meta">
          <small>
            This site sets no tracking cookies and runs no analytics.
          </small>
          <span className="footer-pill">Self-Custody · Zero Tracking</span>
        </div>
      </div>
      <div className="footer-horizon" aria-hidden="true" />
    </footer>
  );
}

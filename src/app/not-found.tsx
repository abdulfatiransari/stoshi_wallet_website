import Header from "./Header";
import Footer from "./Footer";
import { StoshiMark } from "./Logo";

export default function NotFound() {
  return (
    <>
      <Header active="none" />
      <main className="notfound">
        <div className="hero-ribbons" aria-hidden="true">
          <span className="ribbon ribbon-1" />
          <span className="ribbon ribbon-glow nf-glow" />
        </div>

        <div className="notfound-card">
          <div className="nf-code" aria-label="404">
            <span className="nf-num green-grad">4</span>
            <span className="nf-orb">
              <StoshiMark size={118} />
            </span>
            <span className="nf-num orange-grad">4</span>
          </div>
          <p className="eyebrow">Page Not Found</p>
          <h1>
            This page wandered <span className="orange">offline.</span>
          </h1>
          <p className="sub">
            The link you opened does not exist or has moved. Your wallet and
            keys are unaffected jump back to the main site or inspect our
            privacy and terms pages.
          </p>
          <div className="nf-actions">
            <a className="btn" href="/">
              ← Back to Home
            </a>
            <a className="btn btn-ghost" href="/#offline">
              Explore Offline Mode
            </a>
          </div>
          <div className="nf-links">
            <a href="/#features">Features</a>
            <a href="/#market">Live Market</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Use</a>
          </div>
        </div>
      </main>
      <Footer active="none" />
    </>
  );
}

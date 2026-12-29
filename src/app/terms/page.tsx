import type { Metadata } from "next";
import Header from "../Header";
import Footer from "../Footer";
import { StoshiMark } from "../Logo";

export const metadata: Metadata = {
  title: "Terms of Use Stoshi Wallet",
  description:
    "Clear, plain-language terms for Stoshi Wallet: self-custody ownership, native approval checks, 7-day offline packet expiry, and risk notice.",
};

const TERMS_CARDS = [
  {
    icon: "key",
    tone: "green",
    title: "You Hold the Keys",
    text: "Stoshi Wallet is self-custody software. You alone control your recovery phrase and funds.",
  },
  {
    icon: "shield",
    tone: "orange",
    title: "Verify Before Signing",
    text: "Always review address, amount, network, and fee on the approval screen before confirming.",
  },
  {
    icon: "clock",
    tone: "leaf",
    title: "7-Day Packet Expiry",
    text: "Offline signed packets expire within 7 days and execute at most once with duplicate checks.",
  },
  {
    icon: "alert",
    tone: "dual",
    title: "No Financial Advice",
    text: "Crypto prices can rise or fall sharply. Nothing on this site is investment or financial advice.",
  },
] as const;

const TOC = [
  ["#self-custody", "01", "Self-Custody Software"],
  ["#recovery", "02", "Recovery Phrase & Loss"],
  ["#approvals", "03", "Approvals & Irreversibility"],
  ["#offline-packets", "04", "Offline Signed Packets"],
  ["#risks", "05", "Market Risk & Notice"],
  ["#privacy-link", "06", "Privacy & Security"],
] as const;

function TermsIcon({ name }: { name: string }) {
  const shapes: Record<string, React.ReactNode> = {
    key: (
      <path
        d="M14.5 9.5a4 4 0 1 0-4.9 3.9L18.2 22l2.3-2.3-2-2 1.8-1.8-2.1-2.1-1.8 1.8-1.6-1.6c.4-.8.7-1.6.7-2.5z"
        transform="translate(-1 -1)"
        fill="currentColor"
      />
    ),
    shield: (
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z" />
        <path d="M9.2 12.1l2 2 3.8-4" />
      </g>
    ),
    clock: (
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </g>
    ),
    alert: (
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3.5l9.2 16.2a1 1 0 0 1-.87 1.5H3.67a1 1 0 0 1-.87-1.5L12 3.5z" />
        <path d="M12 9.5v4.5M12 17.5h.01" />
      </g>
    ),
    arrowLeft: (
      <path
        d="M19 12H5M11 6l-6 6 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    check: (
      <path
        d="M5 12.5l4.2 4.2L19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  };
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {shapes[name]}
    </svg>
  );
}

export default function Terms() {
  return (
    <>
      <Header active="terms" />

      <main className="privacy-page">
        <section className="privacy-hero">
          <div className="hero-ribbons" aria-hidden="true">
            <span className="ribbon ribbon-1" />
            <span className="ribbon ribbon-glow privacy-glow" />
          </div>

          <div className="privacy-hero-inner">
            <div className="privacy-hero-copy">
              <a className="back-link" href="/">
                <TermsIcon name="arrowLeft" />
                Back to Stoshi Wallet
              </a>
              <p className="hero-eyebrow">
                <span>Terms of Use</span>
                <i aria-hidden="true" />
              </p>
              <h1>
                Clear Rules.
                <br />
                <span className="green">Your Keys,</span>{" "}
                <span className="orange">Your Control.</span>
              </h1>
              <p className="lead">
                Stoshi Wallet is self-custody software designed to be
                straightforward and honest. Before using the wallet or relaying
                offline packets, review these plain-language terms.
              </p>
              <div className="privacy-badges">
                <span className="p-badge badge-green">
                  <TermsIcon name="check" /> Self-Custody
                </span>
                <span className="p-badge badge-orange">
                  <TermsIcon name="clock" /> 7-Day Expiry
                </span>
                <span className="p-badge badge-neutral">
                  <TermsIcon name="shield" /> No Blind Signing
                </span>
              </div>
            </div>

            <aside
              className="privacy-status-card"
              aria-label="Key terms summary"
            >
              <div className="psc-head">
                <StoshiMark size={48} />
                <div>
                  <strong>Key Responsibilities</strong>
                  <span>Self-custody essentials</span>
                </div>
                <span className="psc-pill">Plain Text</span>
              </div>
              <ul className="psc-list">
                <li>
                  <span>Key &amp; phrase custody</span>
                  <strong className="green">User only</strong>
                </li>
                <li>
                  <span>Wallet recovery by Stoshi</span>
                  <strong className="orange">Not possible</strong>
                </li>
                <li>
                  <span>On-chain transactions</span>
                  <strong className="orange">Irreversible</strong>
                </li>
                <li>
                  <span>Offline packet lifetime</span>
                  <strong className="green">Max 7 days</strong>
                </li>
                <li>
                  <span>Execution count</span>
                  <strong className="green">At most once</strong>
                </li>
              </ul>
              <div className="psc-foot">
                <TermsIcon name="shield" />
                <span>Always verify recipient, amount, network, and fee.</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="privacy-glance" aria-label="Terms highlights">
          <div className="privacy-glance-grid">
            {TERMS_CARDS.map((item) => (
              <article className="glance-card" key={item.title}>
                <span className={`pillar-tile tone-${item.tone}`}>
                  <TermsIcon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="privacy-content">
          <div className="privacy-layout">
            <aside className="privacy-toc" aria-label="On this page">
              <p className="toc-title">On This Page</p>
              <nav>
                {TOC.map(([href, num, label]) => (
                  <a href={href} key={href}>
                    <span className="toc-num">{num}</span>
                    <span>{label}</span>
                  </a>
                ))}
              </nav>
              <div className="toc-card">
                <strong>Curious about data?</strong>
                <p>
                  See why Stoshi collects zero analytics and keeps keys inside
                  your device keychain.
                </p>
                <a className="toc-link" href="/privacy">
                  Read Privacy Policy →
                </a>
              </div>
            </aside>

            <div className="privacy-article">
              <article id="self-custody" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">01</span>
                  <h2>Self-Custody Software</h2>
                </div>
                <p>
                  Stoshi Wallet is <strong>self-custody software</strong>.
                  Unlike a custodial exchange, we never hold your assets, never
                  store your private keys, and cannot move funds on your behalf.
                </p>
                <p>
                  You remain solely responsible for securing your device, your
                  6-digit PIN, your biometric lock, and any wallet activity
                  approved from your keys.
                </p>
              </article>

              <article id="recovery" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">02</span>
                  <h2>Recovery Phrase &amp; Loss</h2>
                </div>
                <p>
                  Your recovery phrase is the master backup for your wallet. You
                  alone control it and your responsibility for protecting it
                  offline.
                </p>
                <div className="policy-callout callout-amber">
                  <span className="callout-icon">
                    <TermsIcon name="alert" />
                  </span>
                  <div>
                    <strong>
                      If you lose your recovery phrase, nobody can recover your
                      wallet.
                    </strong>
                    <p>
                      Never enter your recovery phrase on unknown websites or
                      share it with anyone claiming to offer support. Stoshi
                      will never ask for your phrase.
                    </p>
                  </div>
                </div>
              </article>

              <article id="approvals" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">03</span>
                  <h2>Approval Screens &amp; Irreversibility</h2>
                </div>
                <p>
                  Every dApp connection, message signature, and transaction
                  displays a native approval screen no blind signing. Always
                  verify the <strong>address, amount, network, and fee</strong>{" "}
                  before confirming.
                </p>
                <p>
                  Transactions broadcast to public blockchains are{" "}
                  <strong>irreversible</strong>. Once confirmed on-chain, they
                  cannot be cancelled, undone, or refunded by Stoshi.
                </p>
              </article>

              <article id="offline-packets" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">04</span>
                  <h2>Offline Signed Packets</h2>
                </div>
                <p>
                  Offline signed transactions are packaged for relay via
                  checksummed QR chunks or Bluetooth LE. Each signed packet{" "}
                  <strong>expires within 7 days</strong> and includes duplicate
                  detection so it executes <strong>at most once</strong>.
                </p>
                <div className="policy-callout callout-green">
                  <span className="callout-icon">
                    <TermsIcon name="shield" />
                  </span>
                  <div>
                    <strong>Relay Security Boundary</strong>
                    <p>
                      A relay service or friend&apos;s phone carrying your
                      packet can delay delivery, but cannot alter the recipient,
                      amount, network, or fee of a signed transaction.
                    </p>
                  </div>
                </div>
              </article>

              <article id="risks" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">05</span>
                  <h2>Market Risk &amp; Disclaimer</h2>
                </div>
                <p>
                  Cryptocurrency values can fall as well as rise. Live market
                  metrics displayed when the wallet backend is connected are
                  provided for informational purposes only
                  <strong>
                    {" "}
                    nothing on this website is financial, legal, or investment
                    advice
                  </strong>
                  .
                </p>
              </article>

              <article id="privacy-link" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">06</span>
                  <h2>Privacy &amp; Security</h2>
                </div>
                <p>
                  This website sets no tracking cookies, runs no analytics, and
                  enforces strict browser security headers. Read the full
                  breakdown in our Privacy Policy.
                </p>
                <div className="policy-actions">
                  <a className="btn" href="/privacy">
                    Read Privacy Policy <span aria-hidden="true">→</span>
                  </a>
                  <a className="btn btn-ghost" href="/">
                    Back to Home
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer active="terms" />
    </>
  );
}

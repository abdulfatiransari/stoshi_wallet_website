import type { Metadata } from "next";
import Header from "../Header";
import Footer from "../Footer";
import { StoshiMark } from "../Logo";

export const metadata: Metadata = {
  title: "Privacy Policy Stoshi Wallet",
  description:
    "How Stoshi Wallet protects your privacy by architecture: zero analytics, zero tracking cookies, device-only keychain storage, and public-only backend data.",
};

const AT_A_GLANCE = [
  {
    icon: "eyeOff",
    tone: "orange",
    title: "Never Collected",
    text: "Private keys, recovery phrases, PINs, biometrics, and browsing analytics are never collected or uploaded.",
  },
  {
    icon: "lock",
    tone: "green",
    title: "Stays on Device",
    text: "Keys live strictly in your device keychain behind a 6-digit PIN, biometric unlock, and screenshot protection.",
  },
  {
    icon: "server",
    tone: "leaf",
    title: "Public Data Only",
    text: "The backend reads public balances, prices, market metrics, and history for addresses you choose to view.",
  },
  {
    icon: "globe",
    tone: "dual",
    title: "On-Chain Reality",
    text: "Public blockchains are permanent ledgers. Anyone can view activity tied to a public wallet address.",
  },
] as const;

const TOC = [
  ["#summary", "01", "At a Glance"],
  ["#website", "02", "This Website"],
  ["#keys", "03", "Keys & Device Storage"],
  ["#backend", "04", "Backend & Public Data"],
  ["#offline-relay", "05", "Offline Relay Packets"],
  ["#blockchain", "06", "Public Blockchains"],
  ["#headers", "07", "Security Headers"],
  ["#control", "08", "Your Responsibility"],
] as const;

const SECURITY_HEADERS = [
  [
    "Content-Security-Policy",
    "default-src 'self' · frame-ancestors 'none' · object-src 'none'",
  ],
  ["Referrer-Policy", "no-referrer"],
  ["Permissions-Policy", "camera=(), microphone=(), geolocation=()"],
  ["X-Content-Type-Options", "nosniff"],
  ["Strict-Transport-Security", "max-age=63072000; includeSubDomains"],
] as const;

function PrivacyIcon({ name }: { name: string }) {
  const shapes: Record<string, React.ReactNode> = {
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
    lock: (
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="11" width="14" height="10" rx="2.5" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none" />
      </g>
    ),
    eyeOff: (
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 3l18 18" />
        <path d="M10.6 10.6A2.5 2.5 0 0 0 13.4 13.4" />
        <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6 0 9.5 7 9.5 7a16.8 16.8 0 0 1-3.1 4.1" />
        <path d="M6.4 6.4A16.5 16.5 0 0 0 2.5 12s3.5 7 9.5 7c1.6 0 3-.4 4.3-1" />
      </g>
    ),
    server: (
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="14" width="18" height="6" rx="2" />
        <path d="M7 7h.01M7 17h.01" />
      </g>
    ),
    globe: (
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 4 5.8 4 9s-1.5 6.3-4 9c-2.5-2.7-4-5.8-4-9s1.5-6.3 4-9z" />
      </g>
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
  };

  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {shapes[name]}
    </svg>
  );
}

export default function Privacy() {
  return (
    <>
      <Header active="privacy" />

      <main className="privacy-page">
        {/* Hero Banner */}
        <section className="privacy-hero">
          <div className="hero-ribbons" aria-hidden="true">
            <span className="ribbon ribbon-1" />
            <span className="ribbon ribbon-glow privacy-glow" />
          </div>

          <div className="privacy-hero-inner">
            <div className="privacy-hero-copy">
              <a className="back-link" href="/">
                <PrivacyIcon name="arrowLeft" />
                Back to Stoshi Wallet
              </a>
              <p className="hero-eyebrow">
                <span>Privacy &amp; Transparency</span>
                <i aria-hidden="true" />
              </p>
              <h1>
                Private by <span className="green">Design.</span>
                <br />
                <span className="orange">Zero</span> Tracking.
              </h1>
              <p className="lead">
                Our privacy policy is short because we do not collect what we do
                not need. Your recovery phrase stays on your phone, this site
                runs zero analytics, and every security rule is enforced
                directly in code.
              </p>
              <div className="privacy-badges">
                <span className="p-badge badge-green">
                  <PrivacyIcon name="check" /> 0 Trackers
                </span>
                <span className="p-badge badge-green">
                  <PrivacyIcon name="check" /> 0 Cookies
                </span>
                <span className="p-badge badge-orange">
                  <PrivacyIcon name="lock" /> Device-Only Keys
                </span>
                <span className="p-badge badge-neutral">
                  <PrivacyIcon name="shield" /> Strict CSP
                </span>
              </div>
            </div>

            <aside
              className="privacy-status-card"
              aria-label="Privacy architecture summary"
            >
              <div className="psc-head">
                <StoshiMark size={48} />
                <div>
                  <strong>Privacy Posture</strong>
                  <span>Verified architecture defaults</span>
                </div>
                <span className="psc-pill">Active</span>
              </div>
              <ul className="psc-list">
                <li>
                  <span>Website analytics</span>
                  <strong className="green">Disabled (0)</strong>
                </li>
                <li>
                  <span>Tracking cookies</span>
                  <strong className="green">None set</strong>
                </li>
                <li>
                  <span>Recovery phrase storage</span>
                  <strong className="green">Device keychain</strong>
                </li>
                <li>
                  <span>Offline relay access</span>
                  <strong className="orange">Signed · Read-only</strong>
                </li>
                <li>
                  <span>External fonts / CDNs</span>
                  <strong className="green">Blocked by CSP</strong>
                </li>
              </ul>
              <div className="psc-foot">
                <PrivacyIcon name="shield" />
                <span>Self-custody software keys never leave your device.</span>
              </div>
            </aside>
          </div>
        </section>

        {/* 4-Column At-a-Glance Strip */}
        <section className="privacy-glance" aria-label="Privacy highlights">
          <div className="privacy-glance-grid">
            {AT_A_GLANCE.map((item) => (
              <article className="glance-card" key={item.title}>
                <span className={`pillar-tile tone-${item.tone}`}>
                  <PrivacyIcon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Editorial Two-Column Policy Body */}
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
                <strong>Need the legal rules?</strong>
                <p>
                  Review how self-custody, approvals, and offline packet expiry
                  work.
                </p>
                <a className="toc-link" href="/terms">
                  Read Terms of Use →
                </a>
              </div>
            </aside>

            <div className="privacy-article">
              {/* 01 */}
              <article id="summary" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">01</span>
                  <h2>At a Glance</h2>
                </div>
                <p>
                  Stoshi Wallet is built to minimize trust and eliminate
                  unnecessary data collection. Here is the complete picture of
                  where information lives:
                </p>
                <div className="matrix-grid">
                  <div className="matrix-col matrix-green">
                    <span className="matrix-tag">Stays on your phone</span>
                    <ul>
                      <li>Recovery phrase</li>
                      <li>Private signing keys</li>
                      <li>6-digit PIN &amp; biometric gate</li>
                      <li>Pre-broadcast signing drafts</li>
                    </ul>
                  </div>
                  <div className="matrix-col matrix-orange">
                    <span className="matrix-tag">Never sent to us</span>
                    <ul>
                      <li>Secret keys or seed words</li>
                      <li>Analytics or click telemetry</li>
                      <li>Tracking cookies or ad IDs</li>
                      <li>Camera, mic, or GPS data</li>
                    </ul>
                  </div>
                  <div className="matrix-col matrix-neutral">
                    <span className="matrix-tag">Public by nature</span>
                    <ul>
                      <li>Public wallet addresses</li>
                      <li>On-chain balances &amp; history</li>
                      <li>Token prices &amp; market data</li>
                      <li>Broadcasted signed packets</li>
                    </ul>
                  </div>
                </div>
              </article>

              {/* 02 */}
              <article id="website" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">02</span>
                  <h2>This Website</h2>
                </div>
                <p>
                  This website runs <strong>no analytics</strong>, loads{" "}
                  <strong>
                    no third-party advertising or tracking scripts
                  </strong>
                  , and sets <strong>no tracking cookies</strong>. All visual
                  assets and typography are served locally from the same origin.
                </p>
                <p>
                  When you visit a page, only the standard HTTP request required
                  to deliver the page is made, with{" "}
                  <code>Referrer-Policy: no-referrer</code> enabled so your
                  browsing origin is not forwarded elsewhere.
                </p>
              </article>

              {/* 03 */}
              <article id="keys" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">03</span>
                  <h2>Keys, PIN &amp; Device Storage</h2>
                </div>
                <p>
                  The Stoshi Wallet app stores your recovery phrase and private
                  keys <strong>only inside your device keychain</strong>. They
                  are protected behind your 6-digit PIN and biometric unlock,
                  and are never transmitted to our servers.
                </p>
                <p>
                  Sensitive recovery screens also enable screenshot protection
                  to reduce accidental exposure on your device. Every dApp
                  connection, message signature, and transaction displays a
                  native approval screen never blind signing.
                </p>
                <div className="policy-callout callout-amber">
                  <span className="callout-icon">
                    <PrivacyIcon name="alert" />
                  </span>
                  <div>
                    <strong>Important Self-Custody Notice</strong>
                    <p>
                      Never share your recovery phrase with anyone. Because we
                      never receive or store your keys, nobody including Stoshi
                      can view, reset, or recover a lost wallet.
                    </p>
                  </div>
                </div>
              </article>

              {/* 04 */}
              <article id="backend" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">04</span>
                  <h2>Wallet Backend &amp; Public Data</h2>
                </div>
                <p>
                  The wallet backend is used strictly for{" "}
                  <strong>public blockchain and market data</strong> such as
                  token prices, balances, market metrics, and transaction
                  history for public addresses you choose to look up and to
                  relay already-signed offline transactions.
                </p>
                <p>
                  When the market backend is not connected, this site displays
                  an honest empty notice rather than placeholder or fabricated
                  numbers.
                </p>
              </article>

              {/* 05 */}
              <article id="offline-relay" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">05</span>
                  <h2>Offline Signed Transactions &amp; Relay</h2>
                </div>
                <p>
                  When you sign a transaction offline, your private key stays on
                  your device. The signed packet is packaged into checksummed QR
                  chunks or shared over Bluetooth LE so it can be carried to an
                  internet-connected phone or relay service.
                </p>
                <div className="policy-callout callout-green">
                  <span className="callout-icon">
                    <PrivacyIcon name="shield" />
                  </span>
                  <div>
                    <strong>Cryptographically Tamper-Resistant</strong>
                    <p>
                      A relay cannot alter the recipient, amount, or network of
                      an already-signed packet. Signed packets expire within{" "}
                      <strong>7 days</strong> and include duplicate detection so
                      they can execute at most once. A relay could delay
                      delivery, but could never steal or modify your funds.
                    </p>
                  </div>
                </div>
              </article>

              {/* 06 */}
              <article id="blockchain" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">06</span>
                  <h2>Public Blockchains</h2>
                </div>
                <p>
                  Blockchain networks (including Ethereum, BSC, Polygon, and
                  other supported EVM chains) are{" "}
                  <strong>public ledgers by design</strong>. Once a transaction
                  is broadcast and confirmed on-chain, anyone can view the
                  transaction details and activity associated with that public
                  address.
                </p>
                <p>
                  Always double-check the recipient address, amount, network,
                  and fee on the native approval screen before signing confirmed
                  on-chain transactions are irreversible.
                </p>
              </article>

              {/* 07 */}
              <article id="headers" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">07</span>
                  <h2>Hardened Browser Security Headers</h2>
                </div>
                <p>
                  Every response from this website enforces strict browser-level
                  protections configured directly in the application server:
                </p>
                <div
                  className="headers-table"
                  role="table"
                  aria-label="Configured HTTP security headers"
                >
                  {SECURITY_HEADERS.map(([header, value]) => (
                    <div className="headers-row" role="row" key={header}>
                      <span className="header-key" role="cell">
                        {header}
                      </span>
                      <code className="header-val" role="cell">
                        {value}
                      </code>
                    </div>
                  ))}
                </div>
                <p className="headers-note">
                  Network requests from the browser (<code>connect-src</code>)
                  are restricted strictly to this site itself and, when
                  configured, the wallet backend API origin for live public
                  market metrics.
                </p>
              </article>

              {/* 08 */}
              <article id="control" className="policy-card">
                <div className="policy-head">
                  <span className="policy-num">08</span>
                  <h2>Your Control &amp; Responsibility</h2>
                </div>
                <p>
                  Because Stoshi Wallet is self-custody software, privacy and
                  security work together: you decide which addresses to look up,
                  which dApps to approve, and when to relay an offline
                  transaction. Keep your device updated, protect your recovery
                  phrase offline, and verify every approval screen before
                  confirming.
                </p>
                <div className="policy-actions">
                  <a className="btn" href="/#offline">
                    See How Offline Works <span aria-hidden="true">→</span>
                  </a>
                  <a className="btn btn-ghost" href="/terms">
                    Read Terms of Use
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer active="privacy" />
    </>
  );
}

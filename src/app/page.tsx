import OfflineExplainer from "./OfflineExplainer";
import Logo, { StoshiMark } from "./Logo";
import { fetchMarket, fmtPrice } from "@/lib/market";

const PILLARS = [
  ["keys", "Self-Custody", "PIN · Biometric · Keychain", "green"],
  ["market", "Portfolio", "Track · Prices · History", "orange"],
  ["dapp", "dApp Browser", "Approve · No Blind Sign", "green"],
  ["leaf", "Private", "0 Trackers · 0 Ads", "leaf"],
  ["offline", "Offline Relay", "QR Chunks · Bluetooth", "dual"],
] as const;

const FEATURES = [
  ["keys", "Self-Custody", "Your recovery phrase stays in the device keychain, behind PIN and biometric lock."],
  ["dapp", "dApp Browser", "Every connect, message and transaction shows a native approval screen. No blind signing."],
  ["offline", "Offline Send", "Sign with no connection and relay the packet by QR chunks or Bluetooth."],
  ["market", "Portfolio & Market", "Balances, prices and history across Ethereum, BSC, Polygon and 16+ EVM networks."],
  ["privacy", "Private by Design", "No trackers, no analytics. Screenshot protection on the recovery phrase screen."],
] as const;

const STEPS = [
  ["Create or restore", "Generate a new wallet or restore from your recovery phrase."],
  ["Set your PIN", "Add a 6-digit PIN and biometric unlock before anything else."],
  ["Fund and explore", "Receive coins, track your portfolio, open dApps with approval screens."],
  ["Go offline when needed", "Sign offline and relay by QR or Bluetooth — no connection required."],
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    shield: <path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z" fill="currentColor" />,
    bolt: <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" fill="currentColor" />,
    leaf: (
      <>
        <path d="M5 19C5 10 11 4 20 4c0 9-5 15-13 15z" fill="currentColor" />
        <path d="M5 19c2-5 6-9 10-11" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    keys: (
      <path
        d="M14.5 9.5a4 4 0 1 0-4.9 3.9L18.2 22l2.3-2.3-2-2 1.8-1.8-2.1-2.1-1.8 1.8-1.6-1.6c.4-.8.7-1.6.7-2.5z"
        transform="translate(-1 -1)"
        fill="currentColor"
      />
    ),
    dapp: (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        <path d="M4 9.5h16M7.5 6.8h.01M10.5 6.8h.01" />
      </g>
    ),
    offline: (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <path d="M14 14h3v3h-3zM20 17v3h-3" />
      </g>
    ),
    market: (
      <g fill="currentColor">
        <rect x="3" y="11" width="4" height="9" rx="1.2" />
        <rect x="10" y="5" width="4" height="15" rx="1.2" />
        <rect x="17" y="8" width="4" height="12" rx="1.2" />
      </g>
    ),
    privacy: (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z" />
        <path d="M9.3 12.2l1.9 1.9 3.6-4" />
      </g>
    ),
    wallet: (
      <path
        d="M3 7a2 2 0 0 1 2-2h13v3M3 7v10a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-1zm13 6.5h.01"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    globe: (
      <g fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 4 5.8 4 9s-1.5 6.3-4 9c-2.5-2.7-4-5.8-4-9s1.5-6.3 4-9z" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default async function Home() {
  const coins = await fetchMarket();
  const playUrl = process.env.NEXT_PUBLIC_PLAY_STORE_URL;
  return (
    <>
      <header className="nav">
        <Logo />
        <nav aria-label="Main navigation">
          <a className="active" href="/">Home</a>
          <a href="#features">Features</a>
          <a href="#offline">Offline</a>
          <a href="#market">Market</a>
          <a href="#how">How it works</a>
          <a href="/privacy">Privacy</a>
        </nav>
        <div className="nav-right">
          <span className="lang" aria-hidden="true">
            <Icon name="globe" />
            <span>EN</span>
          </span>
          {playUrl
            ? <a className="btn btn-sm" href={playUrl}><Icon name="wallet" /> Get the App</a>
            : <span className="btn btn-sm btn-disabled"><Icon name="wallet" /> Coming Soon</span>}
        </div>
      </header>

      <section className="hero">
        <div className="hero-ribbons" aria-hidden="true">
          <span className="ribbon ribbon-1" />
          <span className="ribbon ribbon-2" />
          <span className="ribbon ribbon-glow" />
        </div>

        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span>Self-Custody Wallet</span>
              <i aria-hidden="true" />
            </p>
            <h1>
              Your Keys,<br />
              <span className="green">Even</span> <span className="orange">Offline.</span>
            </h1>
            <p className="hero-tagline">
              Hold · Send · Sign · Relay Offline · Built for Real Utility
            </p>
            <p className="lead">
              A glossy, self-custody Web3 wallet where PIN &amp; biometric security,
              clear dApp approvals, and offline QR / Bluetooth relay unite — your
              recovery phrase never leaves your phone.
            </p>
            <div className="cta-row">
              {playUrl
                ? <a className="btn" href={playUrl}>Get the App <span aria-hidden="true">→</span></a>
                : <span className="btn btn-disabled">Google Play — Coming Soon <span aria-hidden="true">→</span></span>}
              <a className="btn btn-ghost" href="#offline">
                <span className="play" aria-hidden="true">▶</span>
                Watch How Offline Works
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="orb-stage">
              <div className="orb-ambient" />
              <div className="orb-halo-ring" />
              <div className="orb-hero">
                <StoshiMark size={380} />
              </div>
              <div className="pedestal">
                <div className="pedestal-top">
                  <span className="pedestal-caustic" />
                </div>
                <div className="pedestal-body" />
                <div className="pedestal-shadow" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pillars-band" aria-label="Wallet highlights">
        <div className="pillars">
          {PILLARS.map(([icon, t, d, tone]) => (
            <a className="pillar" href={icon === "offline" ? "#offline" : "#features"} key={t}>
              <span className={`pillar-tile tone-${tone}`}>
                <Icon name={icon} />
              </span>
              <strong>{t}</strong>
              <span className="pillar-sub">{d}</span>
            </a>
          ))}
        </div>
      </section>

      <section id="features" className="section">
        <p className="eyebrow">Core Security</p>
        <h2>Built for <span className="green">Trust</span> &amp; <span className="orange">Freedom</span></h2>
        <p className="sub">Every layer is designed around self-custody clarity — no blind signing, no telemetry, no compromises.</p>
        <div className="feature-cards">
          {FEATURES.map(([icon, t, d]) => (
            <article className="feature-card" key={t}>
              <div className={`feature-art art-${icon}`}><Icon name={icon} /></div>
              <h3>{t}</h3>
              <p>{d}</p>
              <a className="arrow-btn" href="#offline" aria-label={`More about ${t}`}>→</a>
            </article>
          ))}
        </div>
        <div className="stats">
          <div><strong className="green">16+</strong><span>EVM networks</span></div>
          <div><strong className="orange">7 days</strong><span>Offline packet expiry</span></div>
          <div><strong className="green">0</strong><span>Trackers or analytics</span></div>
          <div><strong className="orange">100%</strong><span>Self-custody keys</span></div>
        </div>
      </section>

      <section id="offline" className="section section-pearl">
        <p className="eyebrow">Offline Mode</p>
        <h2>No Signal? <span className="orange">Still</span> <span className="green">Send.</span></h2>
        <p className="sub">Tap each step to see how an offline transaction travels from your phone to the blockchain.</p>
        <OfflineExplainer />
      </section>

      <section id="market" className="section">
        <p className="eyebrow">Live Market</p>
        <h2>Market <span className="green">At a Glance</span></h2>
        {coins.length ? (
          <div className="market-grid">
            {coins.map((c) => (
              <div className="coin-card" key={c.symbol}>
                <strong>{c.symbol}</strong>
                <span>{c.name}</span>
                <b>{fmtPrice(c.price)}</b>
                <em className={(c.change24h ?? 0) >= 0 ? "up" : "down"}>
                  {c.change24h === null ? "—" : `${c.change24h >= 0 ? "+" : ""}${c.change24h.toFixed(2)}%`}
                </em>
              </div>
            ))}
          </div>
        ) : <p className="sub">Live prices appear here once the wallet backend is connected. No placeholder numbers — ever.</p>}
      </section>

      <section id="how" className="section section-pearl">
        <p className="eyebrow">How It Works</p>
        <h2>Set Up in <span className="green">Minutes</span></h2>
        <div className="steps">
          {STEPS.map(([t, d], i) => (
            <article className="step" key={t}>
              <span>STEP 0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <div className="cta-orb">
          <StoshiMark size={92} />
        </div>
        <h2>Take Your Keys <span>Anywhere</span></h2>
        <p className="sub">Stoshi Wallet is in final testing. The Google Play listing will be linked here at launch.</p>
        {playUrl
          ? <a className="btn btn-light" href={playUrl}>▶ Get it on Google Play</a>
          : <span className="btn btn-light btn-disabled">▶ Google Play — coming soon</span>}
        <div className="cta-horizon" aria-hidden="true" />
      </section>

      <footer>
        <div className="footer-inner">
          <Logo />
          <p>Self-custody means you hold your keys — and your responsibility. Never share your recovery phrase with anyone.</p>
          <nav aria-label="Footer navigation">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="#features">Features</a>
            <a href="#offline">Offline</a>
          </nav>
          <small>This site sets no tracking cookies and runs no analytics.</small>
        </div>
        <div className="footer-horizon" aria-hidden="true" />
      </footer>
    </>
  );
}

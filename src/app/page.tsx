import OfflineExplainer from "./OfflineExplainer";
import Logo, { StoshiMark } from "./Logo";
import { fetchMarket, fmtPrice } from "@/lib/market";

// Feature cards follow the reference layout: a visual area on top,
// title, one-line description and a circular arrow button below.
const FEATURES = [
  ["keys", "Self-Custody", "Your recovery phrase stays in the device keychain, behind PIN and biometric lock."],
  ["dapp", "dApp Browser", "Every connect, message and transaction shows a native approval screen. No blind signing."],
  ["offline", "Offline Send", "Sign with no connection and relay the packet by QR chunks or Bluetooth."],
  ["market", "Portfolio & Market", "Balances, prices and history across Ethereum, BSC, Polygon and 16+ EVM networks."],
  ["privacy", "Private by Design", "No trackers, no analytics. Screenshot protection on the recovery phrase screen."],
] as const;

const TRUST = [
  ["shield", "Self-Custody", "Secure & transparent"],
  ["bolt", "Offline Ready", "QR · Bluetooth relay"],
  ["leaf", "Green & Clean", "No trackers, no ads"],
  ["people", "Community Driven", "Built for real users"],
] as const;

const STEPS = [
  ["Create or restore", "Generate a new wallet or restore from your recovery phrase."],
  ["Set your PIN", "Add a 6-digit PIN and biometric unlock before anything else."],
  ["Fund and explore", "Receive coins, track your portfolio, open dApps with approval screens."],
  ["Go offline when needed", "Sign offline and relay by QR or Bluetooth — no connection required."],
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    shield: <path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z" />,
    bolt: <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />,
    leaf: <path d="M5 19C5 10 11 4 20 4c0 9-5 15-13 15M5 19c2-5 6-9 10-11" fill="none" strokeWidth="2" />,
    people: <path d="M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm8 0a3.5 3.5 0 1 0-1-6.9M2.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5M15.5 15.3c2.4.3 4.3 1.9 4.9 4.7" fill="none" strokeWidth="2" strokeLinecap="round" />,
    keys: <path d="M14 10a4 4 0 1 0-4 4c.5 0 1-.1 1.4-.3L20 22l2-2-2.5-2.5L22 15l-6.6-6.6c.4-.7.6-1.5.6-2.4z" transform="scale(.92)" />,
    dapp: <path d="M4 5h16v14H4zM4 9h16M7 7h.01M10 7h.01" fill="none" strokeWidth="2" strokeLinecap="round" />,
    offline: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 17v3h-3" fill="none" strokeWidth="2" />,
    market: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" fill="none" strokeWidth="2.4" strokeLinecap="round" />,
    privacy: <path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3zm-2.5 9l2 2 3.5-4" fill="none" strokeWidth="2" strokeLinejoin="round" />,
    wallet: <path d="M3 7a2 2 0 0 1 2-2h13v3M3 7v10a2 2 0 0 0 2 2h16a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-1zm13 7h.01" fill="none" strokeWidth="2" strokeLinecap="round" />,
  };
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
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
        <nav>
          <a className="active" href="/">Home</a>
          <a href="#features">Features</a>
          <a href="#offline">Offline</a>
          <a href="#market">Market</a>
          <a href="#how">How it works</a>
          <a href="/privacy">Privacy</a>
        </nav>
        <span className="lang" aria-hidden="true">🌐 EN ▾</span>
        {playUrl
          ? <a className="btn btn-sm" href={playUrl}><Icon name="wallet" /> Get the App</a>
          : <span className="btn btn-sm btn-disabled"><Icon name="wallet" /> Coming Soon</span>}
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="hero-pill">Next-Gen Self-Custody Wallet</p>
          <h1>Your Keys,<br /><span className="orange">Even</span> <span className="green">Offline.</span></h1>
          <p className="lead">
            Hold, send and sign with the STOSHI Wallet — where self-custody,
            dApp approvals and offline relay unite. Your phrase never leaves your phone.
          </p>
          <div className="cta-row">
            {playUrl
              ? <a className="btn" href={playUrl}>Get the App <span aria-hidden="true">→</span></a>
              : <span className="btn btn-disabled">Google Play — Coming Soon</span>}
            <a className="btn btn-ghost" href="#offline"><span className="play" aria-hidden="true">▶</span> See How Offline Works</a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="coin">
            <div className="coin-inner">
              <StoshiMark size={300} />
              <span className="orbit-dot dot-green" />
              <span className="orbit-dot dot-orange" />
              <span className="orbit-dot dot-small" />
            </div>
          </div>
          <div className="pedestal" />
        </div>
      </section>

      <section className="trust">
        {TRUST.map(([icon, t, d]) => (
          <div className="trust-item" key={t}>
            <span className="trust-icon"><Icon name={icon} /></span>
            <div><strong>{t}</strong><span>{d}</span></div>
          </div>
        ))}
      </section>

      <section id="features" className="section">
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
          <div><strong>16+</strong><span>EVM networks</span></div>
          <div><strong>7 days</strong><span>Offline packet expiry</span></div>
          <div><strong>0</strong><span>Trackers or analytics</span></div>
          <div><strong>100%</strong><span>Self-custody keys</span></div>
        </div>
      </section>

      <section id="offline" className="section section-tint">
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
              <div className="coin-card" key={c.symbol}><strong>{c.symbol}</strong><span>{c.name}</span>
                <b>{fmtPrice(c.price)}</b>
                <em className={(c.change24h ?? 0) >= 0 ? "up" : "down"}>{c.change24h === null ? "—" : `${c.change24h >= 0 ? "+" : ""}${c.change24h.toFixed(2)}%`}</em>
              </div>
            ))}
          </div>
        ) : <p className="sub">Live prices appear here once the wallet backend is connected. No placeholder numbers — ever.</p>}
      </section>

      <section id="how" className="section section-tint">
        <p className="eyebrow">How It Works</p>
        <h2>Set Up in <span className="green">Minutes</span></h2>
        <div className="steps">
          {STEPS.map(([t, d], i) => (
            <article className="step" key={t}><span>STEP 0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <StoshiMark size={72} />
        <h2>Take Your Keys <span>Anywhere</span></h2>
        <p className="sub">Stoshi Wallet is in final testing. The Google Play listing will be linked here at launch.</p>
        {playUrl ? <a className="btn btn-light" href={playUrl}>▶ Get it on Google Play</a> : <span className="btn btn-light btn-disabled">▶ Google Play — coming soon</span>}
      </section>

      <footer>
        <Logo />
        <p>Self-custody means you hold your keys — and your responsibility. Never share your recovery phrase with anyone.</p>
        <nav><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="#features">Features</a><a href="#offline">Offline</a></nav>
        <small>This site sets no tracking cookies and runs no analytics.</small>
      </footer>
    </>
  );
}

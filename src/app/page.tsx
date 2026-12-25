import OfflineExplainer from "./OfflineExplainer";
import { fetchMarket, fmtPrice } from "@/lib/market";

const FEATURES = [
  ["🔐", "Keys stay on your phone", "BIP-39 recovery phrase stored in the device keychain with secure-hardware preference. PIN and biometric lock, screenshot protection on the phrase screen."],
  ["🌐", "dApp browser with real approvals", "EIP-1193 provider injected before page load. Every connect, message and transaction shows a native approval screen with decoded details and estimated fee. Blind signing is refused."],
  ["📴", "Offline signed transactions", "Sign with no connection, share the packet by QR chunks or Bluetooth, and let a relay broadcast it. Expiry, nonce tracking and duplicate protection built in."],
  ["🪙", "Everyday wallet, complete", "Send and receive native coins and ERC-20 tokens, portfolio and market views, transaction history, across Ethereum, Sepolia, BSC and Polygon."],
];
const STEPS = [
  ["Create or restore", "Generate a new wallet or restore from your recovery phrase."],
  ["Set your PIN", "Add a 6-digit PIN and biometric unlock before anything else."],
  ["Fund and explore", "Receive coins, track your portfolio, open dApps with approval screens."],
  ["Go offline when needed", "Sign offline and relay by QR or Bluetooth — no connection required."],
];

export default async function Home() {
  const coins = await fetchMarket();
  const playUrl = process.env.NEXT_PUBLIC_PLAY_STORE_URL;
  return (
    <>
      <header className="nav">
        <a className="logo" href="/"><span className="logo-mark">S</span> STOSHI <small>WALLET</small></a>
        <nav><a href="#features">Features</a><a href="#offline">Offline</a><a href="#market">Market</a><a href="#how">How it works</a></nav>
        {playUrl ? <a className="btn btn-sm" href={playUrl}>Get the app</a> : <span className="btn btn-sm btn-disabled">Coming soon</span>}
      </header>

      <section className="hero">
        <p className="eyebrow">● Self-custody Web3 wallet</p>
        <h1>Your Keys.<br /><span>Even Offline.</span></h1>
        <p className="lead">Stoshi Wallet keeps your recovery phrase on your device, asks before every dApp signature, and lets you sign transactions with no internet at all — relayed later by QR or Bluetooth.</p>
        <div className="cta-row">
          {playUrl
            ? <a className="btn" href={playUrl}>▶ Get it on Google Play</a>
            : <span className="btn btn-disabled">▶ Google Play — coming soon</span>}
          <a className="btn btn-ghost" href="#offline">See how offline works</a>
        </div>
        <div className="stats">
          <div><strong>4</strong><span>Networks supported</span></div>
          <div><strong>7 days</strong><span>Offline packet expiry</span></div>
          <div><strong>0</strong><span>Trackers or analytics</span></div>
          <div><strong>100%</strong><span>Self-custody keys</span></div>
        </div>
      </section>

      <section id="features" className="section">
        <p className="eyebrow">Our Features</p>
        <h2>A Complete Wallet <span>Ecosystem</span></h2>
        <p className="sub">From secure key storage to dApp signing to offline relay — everything a self-custody wallet needs, nothing it doesn&apos;t.</p>
        <div className="cards">
          {FEATURES.map(([icon, t, d]) => (
            <article className="card" key={t}><div className="card-icon">{icon}</div><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>

      <section id="offline" className="section section-tint">
        <p className="eyebrow">Offline Mode</p>
        <h2>No Signal? <span>Still Send.</span></h2>
        <p className="sub">Tap each step to see how an offline transaction travels from your phone to the blockchain.</p>
        <OfflineExplainer />
      </section>

      <section id="market" className="section">
        <p className="eyebrow">Live Market</p>
        <h2>Market <span>At a Glance</span></h2>
        {coins.length ? (
          <div className="market-grid">
            {coins.map((c) => (
              <div className="coin" key={c.symbol}><strong>{c.symbol}</strong><span>{c.name}</span>
                <b>{fmtPrice(c.price)}</b>
                <em className={(c.change24h ?? 0) >= 0 ? "up" : "down"}>{c.change24h === null ? "—" : `${c.change24h >= 0 ? "+" : ""}${c.change24h.toFixed(2)}%`}</em>
              </div>
            ))}
          </div>
        ) : <p className="sub">Live prices appear here once the wallet backend is connected. No placeholder numbers — ever.</p>}
      </section>

      <section id="how" className="section section-tint">
        <p className="eyebrow">How It Works</p>
        <h2>Set Up in <span>Minutes</span></h2>
        <div className="steps">
          {STEPS.map(([t, d], i) => (
            <article className="step" key={t}><span>STEP 0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <h2>Take Your Keys <span>Anywhere</span></h2>
        <p className="sub">Stoshi Wallet is in final testing. The Google Play listing will be linked here at launch.</p>
        {playUrl ? <a className="btn" href={playUrl}>▶ Get it on Google Play</a> : <span className="btn btn-disabled">▶ Google Play — coming soon</span>}
      </section>

      <footer>
        <a className="logo" href="/"><span className="logo-mark">S</span> STOSHI <small>WALLET</small></a>
        <p>Self-custody means you hold your keys — and your responsibility. Never share your recovery phrase with anyone.</p>
        <nav><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="#features">Features</a><a href="#offline">Offline</a></nav>
        <small>This site sets no tracking cookies and runs no analytics.</small>
      </footer>
    </>
  );
}

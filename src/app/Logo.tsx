// Stoshi Pay logo (artwork provided by Jacob 2026-12-31).
// Full lockup for header/footer/hero, PAY pill mark for small sizes.
export function StoshiMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  const large = size > 96;
  return (
    <span
      className={`stoshi-orb-wrap${className ? ` ${className}` : ""}`}
      style={large ? { width: size } : { width: size, height: size }}
      aria-hidden={size < 64 ? undefined : true}
    >
      <img
        src={large ? "/stoshi-pay-logo.svg" : "/stoshi-pay-icon.svg"}
        alt="Stoshi Pay logo"
        width={size}
        height={large ? Math.round(size * 0.282) : size}
        className="stoshi-orb-img"
        decoding="async"
      />
    </span>
  );
}

export default function Logo() {
  return (
    <a className="logo" href="/" aria-label="Stoshi Pay home">
      <img
        src="/stoshi-pay-logo.svg"
        alt="Stoshi Pay"
        width={190}
        height={54}
        className="stoshi-pay-logo-img"
        decoding="async"
      />
    </a>
  );
}

// Previous hero coin (Jacob 2026-12-31: hero keeps the old coin,
// header/footer keep the new Stoshi Pay logo).
export function HeroCoin() {
  return (
    <span
      aria-hidden="true"
      style={{
        width: "100%",
        height: "100%",
        display: "grid",
        placeItems: "center",
        borderRadius: "50%",
        background:
          "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.95), rgba(255,246,220,0.72) 42%, rgba(214,240,200,0.55) 72%, rgba(255,214,150,0.5))",
        boxShadow:
          "inset 0 0 0 1px rgba(255,255,255,0.85), inset 0 -18px 34px rgba(234,88,12,0.12), 0 0 42px rgba(255,198,108,0.34)",
      }}
    >
      <svg viewBox="0 0 100 100" style={{ width: "62%", height: "62%" }}>
        <defs>
          <linearGradient id="hero-coin-s" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="42%" stopColor="#16a34a" />
            <stop offset="58%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <path
          d="M72 30c-4-10-15-16-26-14C34 18 26 27 28 38c2 10 11 13 20 16 10 3 18 6 18 15 0 10-9 17-21 16-9-1-16-6-18-14"
          fill="none"
          stroke="url(#hero-coin-s)"
          strokeWidth="13.5"
          strokeLinecap="round"
        />
        <path d="M74 8c6-4 13-4 18-3-1 6-4 12-10 15-5 2-11 1-14-2 1-4 3-8 6-10z" fill="#16a34a" />
        <path d="M76 17c4-4 8-7 13-9" fill="none" stroke="#dcfce7" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}

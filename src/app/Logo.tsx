// Stoshi mark: a two-tone green/orange "S" with a leaf accent,
// matching the reference artwork Jacob supplied (2026-12-28).
export function StoshiMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Stoshi logo">
      <defs>
        <linearGradient id="stoshi-s" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="42%" stopColor="#16a34a" />
          <stop offset="58%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>
      <path
        d="M72 30c-4-10-15-16-26-14C34 18 26 27 28 38c2 10 11 13 20 16 10 3 18 6 18 15 0 10-9 17-21 16-9-1-16-6-18-14"
        fill="none"
        stroke="url(#stoshi-s)"
        strokeWidth="13.5"
        strokeLinecap="round"
      />
      <path d="M74 8c6-4 13-4 18-3-1 6-4 12-10 15-5 2-11 1-14-2 1-4 3-8 6-10z" fill="#16a34a" />
      <path d="M76 17c4-4 8-7 13-9" fill="none" stroke="#dcfce7" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <a className="logo" href="/" aria-label="Stoshi Wallet home">
      <StoshiMark size={42} />
      <span className="logo-word">STOSHI</span>
      <span className="logo-pill">WALLET</span>
    </a>
  );
}

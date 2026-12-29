// Stoshi mark & wordmark: uses the exact glossy 3D glass-orb "S" emblem
// with metallic forest-green STOSHI lettering, leaf accent on "I", and orange pill badge.
export function StoshiMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  const src = size > 96 ? "/stoshi-orb.png" : "/stoshi-orb-sm.png";
  return (
    <span
      className={`stoshi-orb-wrap${className ? ` ${className}` : ""}`}
      style={{ width: size, height: size }}
      aria-hidden={size < 64 ? undefined : true}
    >
      <img
        src={src}
        alt="Stoshi logo"
        width={size}
        height={size}
        className="stoshi-orb-img"
        decoding="async"
      />
    </span>
  );
}

export default function Logo() {
  return (
    <a className="logo" href="/" aria-label="Stoshi Wallet home">
      <StoshiMark size={40} />
      <span className="logo-word">
        STOSH
        <span className="logo-i">
          I
          <svg className="logo-leaf" viewBox="0 0 28 22" aria-hidden="true">
            <defs>
              <linearGradient id="stoshi-leaf-g" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#126e05" />
                <stop offset="52%" stopColor="#35a90e" />
                <stop offset="100%" stopColor="#8ce627" />
              </linearGradient>
            </defs>
            <path
              d="M3 19C3 10 10 3 25 2c-1 11-7 17-16 17-2 0-4-.4-6-0z"
              fill="url(#stoshi-leaf-g)"
            />
            <path
              d="M5 17C10 12 16 7 22 4"
              fill="none"
              stroke="rgba(255,255,255,0.72)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </span>
      <span className="logo-pill">WALLET</span>
    </a>
  );
}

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


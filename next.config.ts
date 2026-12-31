import type { NextConfig } from "next";

// Zero analytics, zero tracking cookies. Strict CSP: only self plus the
// configured wallet backend API (for live market metrics) may be contacted.
// Allow 'unsafe-eval' only in local dev so Next.js HMR / React hydration works.
const isDev = process.env.NODE_ENV !== "production";
const apiUrl = process.env.NEXT_PUBLIC_WALLET_API_URL ?? "";
let apiOrigin = "";
try { apiOrigin = apiUrl ? new URL(apiUrl).origin : ""; } catch { apiOrigin = ""; }
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}${apiOrigin ? " " + apiOrigin : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    ]}];
  },
};
export default nextConfig;

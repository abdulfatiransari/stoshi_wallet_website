import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stoshi Pay — Decentralized Wallet",
  description:
    "A self-custody Web3 wallet with PIN and biometric lock, dApp browser signing, and offline signed transactions relayed by QR or Bluetooth. No tracking, no analytics.",
  icons: {
    icon: [
      { url: "/stoshi-pay-icon.svg", type: "image/svg+xml" },
    ],
    apple: "/stoshi-pay-icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f6f2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Stoshi Wallet — Your Keys, Even Offline",
  description: "A self-custody Web3 wallet with PIN and biometric lock, dApp browser signing, and offline signed transactions relayed by QR or Bluetooth. No tracking, no analytics.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}

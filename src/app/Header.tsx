"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

export type NavActive = "home" | "privacy" | "terms" | "none";

const NAV_LINKS = [
  { key: "home", label: "Home", href: "/" },
  { key: "features", label: "Features", hash: "#features" },
  { key: "offline", label: "Offline", hash: "#offline" },
  { key: "market", label: "Market", hash: "#market" },
  { key: "how", label: "How it works", hash: "#how" },
  { key: "privacy", label: "Privacy", href: "/privacy" },
] as const;

function WalletIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M3 7a2 2 0 0 1 2-2h13v3M3 7v10a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-1zm13 6.5h.01"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header({ active = "none" }: { active?: NavActive }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const playUrl = process.env.NEXT_PUBLIC_PLAY_STORE_URL;
  const isHome = active === "home";

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onPointerDown(e: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onResize() {
      if (window.innerWidth > 900) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const linkHref = (item: (typeof NAV_LINKS)[number]) =>
    "hash" in item ? (isHome ? item.hash : `/${item.hash}`) : item.href;

  return (
    <>
      <header ref={headerRef} className={`nav${open ? " nav-open" : ""}`}>
        <Logo />

        <nav className="nav-desktop" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isCurrent = item.key === active;
            return (
              <a
                key={item.key}
                href={linkHref(item)}
                className={isCurrent ? "active" : undefined}
                aria-current={isCurrent ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-right">
          {playUrl ? (
            <a className="btn btn-sm nav-cta" href={playUrl}>
              <WalletIcon /> <span>Get the App</span>
            </a>
          ) : (
            <span className="btn btn-sm btn-disabled nav-cta">
              <WalletIcon /> <span>Coming Soon</span>
            </span>
          )}

          <button
            type="button"
            className={`menu-toggle${open ? " is-open" : ""}`}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {open && (
          <nav
            id="mobile-nav-drawer"
            className="mobile-drawer"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => {
              const isCurrent = item.key === active;
              return (
                <a
                  key={item.key}
                  href={linkHref(item)}
                  className={isCurrent ? "active" : undefined}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/terms"
              className={active === "terms" ? "active" : undefined}
              aria-current={active === "terms" ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              Terms
            </a>
            <div className="mobile-drawer-cta">
              {playUrl ? (
                <a className="btn btn-sm mobile-cta" href={playUrl} onClick={() => setOpen(false)}>
                  <WalletIcon /> Get the App
                </a>
              ) : (
                <span className="btn btn-sm btn-disabled mobile-cta">
                  <WalletIcon /> Coming Soon
                </span>
              )}
            </div>
          </nav>
        )}
      </header>

      {open && (
        <button
          type="button"
          className="mobile-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}

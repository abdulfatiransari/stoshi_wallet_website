"use client";
import { useState } from "react";

const STEPS = [
  {
    t: "Sign offline",
    badge: "No Internet",
    d: "No internet? Create and sign the transaction on your phone. Your private key never leaves the device, and the signed packet expires within 7 days.",
    foot: "Signed · expires in 7 days",
  },
  {
    t: "Share by QR or Bluetooth",
    badge: "Portable Packet",
    d: "The signed packet is split into checksummed QR chunks, or sent over Bluetooth LE. Anyone can carry it nobody can change it.",
    foot: "QR chunks · checksum OK",
  },
  {
    t: "Relay broadcasts",
    badge: "One-Time Relay",
    d: "A friend's phone or the relay service submits the packet to the network. Duplicates are detected, so it can only ever execute once.",
    foot: "Relay · duplicate check",
  },
  {
    t: "Confirmed on-chain",
    badge: "Final Settlement",
    d: "The transaction settles like any other. The relay could delay it, but could never steal or alter your funds.",
    foot: "Confirmed on-chain ✓",
  },
] as const;

function PhoneVisual({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="pv pv-sign">
        <div className="pv-ring">
          <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
            <rect
              x="5"
              y="11"
              width="14"
              height="10"
              rx="2.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M8 11V8a4 4 0 0 1 8 0v3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="16" r="1.4" fill="currentColor" />
          </svg>
        </div>
        <div className="pv-meta">
          <span>Key stays in keychain</span>
          <strong>Offline Signature Ready</strong>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pv pv-qr">
        <div className="qr-grid" aria-hidden="true">
          <span className="q-on" />
          <span className="q-on" />
          <span className="q-off" />
          <span className="q-on" />
          <span className="q-on" />
          <span className="q-off" />
          <span className="q-on" />
          <span className="q-on" />
          <span className="q-off" />
          <span className="q-on" />
          <span className="q-on" />
          <span className="q-off" />
          <span className="q-on" />
          <span className="q-on" />
          <span className="q-off" />
          <span className="q-on" />
        </div>
        <div className="pv-meta">
          <span>QR Chunks · Bluetooth LE</span>
          <strong>Checksum Verified</strong>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pv pv-relay">
        <div className="relay-nodes" aria-hidden="true">
          <span className="rn-dot rn-orange" />
          <span className="rn-line" />
          <span className="rn-dot rn-green" />
          <span className="rn-line" />
          <span className="rn-dot rn-dark" />
        </div>
        <div className="pv-meta">
          <span>Broadcasting Signed Packet</span>
          <strong>Duplicate Guard Active</strong>
        </div>
      </div>
    );
  }
  return (
    <div className="pv pv-done">
      <div className="pv-check">
        <svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true">
          <path
            d="M5 12.5l4.4 4.4L19 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="pv-meta">
        <span>Executed At Most Once</span>
        <strong>Settled On-Chain</strong>
      </div>
    </div>
  );
}

export default function OfflineExplainer() {
  const [step, setStep] = useState(0);
  const current = STEPS[step];

  return (
    <div className="explainer">
      <div className="phone" aria-hidden="true">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="phone-topbar">
            <span className="phone-brand">STOSHI</span>
            <span
              className={`phone-mode${step === 0 ? " mode-off" : " mode-on"}`}
            >
              {step === 0 ? "Offline" : step === 3 ? "Confirmed" : "Relaying"}
            </span>
          </div>
          <span className="phone-step">
            STEP 0{step + 1} · {current.badge}
          </span>
          <strong>{current.t}</strong>
          <PhoneVisual step={step} />
          <div className="phone-dots">
            {STEPS.map((_, i) => (
              <span key={i} className={i === step ? "pd active" : "pd"} />
            ))}
          </div>
          <small>{current.foot}</small>
        </div>
      </div>
      <div
        className="explainer-steps"
        role="list"
        aria-label="Offline transaction steps"
      >
        {STEPS.map((s, i) => (
          <button
            type="button"
            key={s.t}
            className={i === step ? "estep active" : "estep"}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            <span className="estep-num">0{i + 1}</span>
            <div>
              <strong>{s.t}</strong>
              <p>{s.d}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

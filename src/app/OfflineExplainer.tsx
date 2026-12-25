"use client";
import { useState } from "react";
const STEPS = [
  { t: "Sign offline", d: "No internet? Create and sign the transaction on your phone. Your private key never leaves the device, and the signed packet expires within 7 days." },
  { t: "Share by QR or Bluetooth", d: "The signed packet is split into checksummed QR chunks, or sent over Bluetooth LE. Anyone can carry it — nobody can change it." },
  { t: "Relay broadcasts", d: "A friend's phone or the relay service submits the packet to the network. Duplicates are detected, so it can only ever execute once." },
  { t: "Confirmed on-chain", d: "The transaction settles like any other. The relay could delay it, but could never steal or alter your funds." },
];
export default function OfflineExplainer() {
  const [step, setStep] = useState(0);
  return (
    <div className="explainer">
      <div className="phone" aria-hidden="true">
        <div className="phone-notch" />
        <div className="phone-screen">
          <span className="phone-step">STEP 0{step + 1}</span>
          <strong>{STEPS[step].t}</strong>
          <div className={`phone-art art-${step}`}><span /><span /><span /></div>
          <small>{step === 0 ? "Signed · expires in 7 days" : step === 1 ? "QR chunks · checksum OK" : step === 2 ? "Relay · duplicate check" : "Confirmed ✓"}</small>
        </div>
      </div>
      <div className="explainer-steps">
        {STEPS.map((s, i) => (
          <button key={s.t} className={i === step ? "estep active" : "estep"} onClick={() => setStep(i)}>
            <span>0{i + 1}</span><div><strong>{s.t}</strong><p>{s.d}</p></div>
          </button>
        ))}
      </div>
    </div>
  );
}

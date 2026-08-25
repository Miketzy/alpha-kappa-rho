import { useState } from "react";

// Renders the official AKRHO — Davao Grand Council crest from /public/logo.png.
// Falls back to a gold shield monogram if that image isn't present yet.
export default function Logo({ size = 40, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src="/logo.png"
        alt="AKRHO — Davao Grand Council"
        width={size}
        height={size}
        onError={() => setFailed(true)}
        className={`object-contain ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  // Fallback: gold shield monogram (shown only if /logo.png is missing).
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      role="img"
      aria-label="Alpha Kappa Rho"
    >
      <defs>
        <linearGradient id="akrGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4df95" />
          <stop offset="55%" stopColor="#d4a017" />
          <stop offset="100%" stopColor="#936010" />
        </linearGradient>
      </defs>
      <path
        d="M24 2 44 9v13c0 12.4-8.2 21.3-20 24.9C12.2 43.3 4 34.4 4 22V9L24 2Z"
        fill="#141416"
        stroke="url(#akrGold)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text x="24" y="28" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15" fontWeight="700" fill="url(#akrGold)" letterSpacing="0.5">
        ΑΚΡ
      </text>
      <text x="24" y="39" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="6" fontWeight="600" fill="#d4a017" letterSpacing="1">
        DAVAO
      </text>
    </svg>
  );
}

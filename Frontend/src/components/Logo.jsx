// Alpha Kappa Rho monogram — a gold shield with the Greek letters ΑΚΡ.
export default function Logo({ size = 40, className = "" }) {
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
      <text
        x="24"
        y="28"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="15"
        fontWeight="700"
        fill="url(#akrGold)"
        letterSpacing="0.5"
      >
        ΑΚΡ
      </text>
      <text
        x="24"
        y="39"
        textAnchor="middle"
        fontFamily="system-ui, sans-serif"
        fontSize="6"
        fontWeight="600"
        fill="#d4a017"
        letterSpacing="1"
      >
        DAVAO
      </text>
    </svg>
  );
}

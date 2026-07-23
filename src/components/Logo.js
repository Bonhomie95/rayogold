// Brand mark (gold gem) + wordmark. The wordmark uses the loaded Playfair
// font via CSS so it stays crisp at any size.

export function Mark({ size = 32, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="markGold"
          x1="4"
          y1="4"
          x2="28"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#F7E7A6" />
          <stop offset="0.45" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#A9791C" />
        </linearGradient>
      </defs>
      <path d="M4 13 L8 9 H24 L28 13 L16 27 Z" fill="url(#markGold)" />
      <g
        stroke="#7A5A12"
        strokeOpacity="0.5"
        strokeWidth="0.7"
        fill="none"
        strokeLinejoin="round"
      >
        <path d="M4 13 H28" />
        <path d="M8 9 L11 13 L16 27" />
        <path d="M24 9 L21 13 L16 27" />
        <path d="M11 13 H21" />
      </g>
      <path d="M8 9 H24 L21 13 H11 Z" fill="#ffffff" fillOpacity="0.20" />
    </svg>
  );
}

export default function Logo({ size = 34, className = "", dark = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark size={size} />
      <span className="flex flex-col leading-none">
        <span
          className="font-serif font-semibold tracking-wide"
          style={{
            fontSize: size * 0.62,
            color: dark ? "#FAF7F2" : "var(--foreground)",
          }}
        >
          Rayogold
        </span>
        <span
          className="font-sans font-medium"
          style={{
            fontSize: size * 0.24,
            letterSpacing: "0.28em",
            color: "#A9791C",
            marginTop: 2,
          }}
        >
          ACCESSORIES
        </span>
      </span>
    </span>
  );
}

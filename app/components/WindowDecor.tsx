const CLOUD = "M18 50a12 12 0 0 1-2-23.8A16 16 0 0 1 46 22a13 13 0 0 1 2 28z";

// A seagull standing on the top edge of the window.
export function PerchedGull({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      className={`pointer-events-none absolute z-10 h-11 w-11 ${className ?? ""}`}
    >
      <g className="gull-head">
        <path d="M14 40L3 44l11 4z" fill="#fff" stroke="#bfdbfe" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="32" cy="42" rx="18" ry="13" fill="#fff" stroke="#bfdbfe" strokeWidth="2" />
        <path d="M16 40Q30 31 45 42Q30 51 16 40z" fill="#93c5fd" />
        <circle cx="46" cy="24" r="9" fill="#fff" stroke="#bfdbfe" strokeWidth="2" />
        <path d="M54 23l9 4-9 3z" fill="#fbbf24" />
        <circle cx="48" cy="22" r="1.7" fill="#1e3a8a" />
      </g>
      <path d="M28 54v6M37 54v6" stroke="#fb923c" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

// A cloud tucked against a window corner.
export function CloudPeek({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      className={`pointer-events-none absolute z-10 drop-shadow-[0_6px_10px_rgba(37,99,235,0.15)] ${className ?? ""}`}
    >
      <path d={CLOUD} fill="#fff" />
    </svg>
  );
}

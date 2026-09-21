"use client";

import { useEffect, useState } from "react";

const CLOUD = "M18 50a12 12 0 0 1-2-23.8A16 16 0 0 1 46 22a13 13 0 0 1 2 28z";

const GULL_LINES = ["Caw!", "Hi there ~", "Fish?", "Nice day for flying", "Caw caw!"];

// A seagull standing on the top edge of the window. Click it for a hop and a line.
export function PerchedGull({ className }: { className?: string }) {
  const [tick, setTick] = useState(0);
  const [line, setLine] = useState<string | null>(null);

  useEffect(() => {
    if (!line) return;
    const id = setTimeout(() => setLine(null), 1800);
    return () => clearTimeout(id);
  }, [line, tick]);

  return (
    <button
      type="button"
      aria-label="Seagull"
      onClick={() => {
        setTick((t) => t + 1);
        setLine(GULL_LINES[tick % GULL_LINES.length]);
      }}
      className={`absolute z-10 cursor-pointer ${className ?? ""}`}
    >
      {line && (
        <span key={tick} className="gull-say pointer-events-none absolute right-full top-0 mr-1 whitespace-nowrap rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-semibold text-sea shadow-[0_4px_10px_rgba(37,99,235,0.15)]">
          {line}
        </span>
      )}
      <svg
        key={tick}
        aria-hidden
        viewBox="0 0 64 64"
        className={`h-11 w-11 ${tick ? "gull-hop" : ""}`}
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
    </button>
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

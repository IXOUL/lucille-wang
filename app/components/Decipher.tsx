"use client";

import { Fragment, useEffect, useRef } from "react";

const RADIUS = 68;

type Shape =
  | { type: "path"; d: string; fill?: boolean }
  | { type: "circle"; cx: number; cy: number; r: number; fill?: boolean };

const path = (d: string, fill?: boolean): Shape => ({ type: "path", d, fill });
const circle = (cx: number, cy: number, r: number, fill?: boolean): Shape => ({
  type: "circle",
  cx,
  cy,
  r,
  fill,
});

// Glyph shapes adapted from the Hunter x Hunter alphabet (a kana cipher created
// by Yoshiro Togashi for the manga), redrawn as simple line art and mapped onto A-Z.
const GLYPHS: Record<string, Shape[]> = {
  A: [path("M6,6 H18 L12,18 Z", true)],
  B: [circle(12, 12, 4, true)],
  C: [path("M6,16 Q6,6 12,6 Q18,6 18,16")],
  D: [path("M12,5 L19,18 L5,18 Z")],
  E: [circle(12, 12, 7)],
  F: [path("M5,11 L10,17 L19,6")],
  G: [circle(7, 7, 2, true), path("M10,7 H18")],
  H: [path("M15,6 H8 V18 H15")],
  I: [path("M18,5 L18,19 L6,12 Z")],
  J: [path("M8,7 H14 M8,7 V10 M8,17 H14 M8,17 V14")],
  K: [path("M7,6 V18 M7,7 H14 M7,13 H12")],
  L: [path("M6,7 H18 M6,12 H18 M6,17 H18")],
  M: [path("M16,6 Q6,6 6,11 Q6,16 16,16")],
  N: [path("M7,6 H17 L7,18 H17")],
  O: [circle(12, 8, 3.3), circle(12, 16, 3.3)],
  P: [path("M6,7 H18 M12,7 V18")],
  Q: [path("M12,5 V19 M5,12 H19")],
  R: [path("M6,6 V14 Q6,18 12,18 Q18,18 18,14 V6")],
  S: [path("M5,6 H19 L12,18 Z")],
  T: [circle(12, 12, 6), path("M12,6 V18")],
  U: [path("M6,6 L12,18 L18,6")],
  V: [path("M6,15 L12,6 L18,15")],
  W: [path("M5,17 L5,7 L12,14 L19,7 L19,17")],
  X: [path("M6,6 L18,18 M18,6 L6,18")],
  Y: [path("M6,6 L12,12 L18,6 M12,12 V18")],
  Z: [path("M6,6 L18,6 L6,18 L18,18 Z")],
};

function Glyph({ letter }: { letter: string }) {
  const shapes = GLYPHS[letter.toUpperCase()];
  if (!shapes) return null;
  return (
    <svg viewBox="0 0 24 24" className="h-[0.85em] w-[0.85em]" aria-hidden="true">
      {shapes.map((shape, i) =>
        shape.type === "circle" ? (
          <circle
            key={i}
            cx={shape.cx}
            cy={shape.cy}
            r={shape.r}
            fill={shape.fill ? "currentColor" : "none"}
            stroke={shape.fill ? "none" : "currentColor"}
            strokeWidth="2"
          />
        ) : (
          <path
            key={i}
            d={shape.d}
            fill={shape.fill ? "currentColor" : "none"}
            stroke={shape.fill ? "none" : "currentColor"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )
      )}
    </svg>
  );
}

export function Decipher({ text, className }: { text: string; className?: string }) {
  const glyphRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    function handlePointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      glyphRefs.current.forEach((glyphEl, i) => {
        const letterEl = letterRefs.current[i];
        if (!glyphEl || !letterEl) return;
        const rect = glyphEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        const t = Math.max(0, 1 - dist / RADIUS);
        const eased = t * t * (3 - 2 * t);
        glyphEl.style.opacity = `${1 - eased}`;
        glyphEl.style.transform = `scale(${0.75 + 0.25 * (1 - eased)}) rotate(${(1 - eased) * -8}deg)`;
        letterEl.style.opacity = `${eased}`;
        letterEl.style.transform = `scale(${0.85 + 0.15 * eased})`;
      });
    }
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const words = text.split(" ");
  const wordStarts = words.map((_, wi) =>
    words.slice(0, wi).reduce((sum, w) => sum + w.length + 1, 0)
  );

  return (
    <span className={className}>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap align-middle">
            {word.split("").map((ch, ci) => {
              const i = wordStarts[wi] + ci;
              if (!/[a-z]/i.test(ch)) return <span key={i}>{ch}</span>;
              return (
                <span key={i} className="relative inline-grid align-middle">
                  <span
                    ref={(el) => {
                      glyphRefs.current[i] = el;
                    }}
                    className="col-start-1 row-start-1 grid place-items-center text-stone-400 transition-transform duration-150 ease-out"
                    style={{ transitionProperty: "opacity, transform" }}
                  >
                    <Glyph letter={ch} />
                  </span>
                  <span
                    ref={(el) => {
                      letterRefs.current[i] = el;
                    }}
                    className="col-start-1 row-start-1 grid place-items-center text-rose-500 opacity-0 transition-transform duration-150 ease-out"
                    style={{ transitionProperty: "opacity, transform" }}
                  >
                    {ch}
                  </span>
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

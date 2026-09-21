"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const CLOUD = "M18 50a12 12 0 0 1-2-23.8A16 16 0 0 1 46 22a13 13 0 0 1 2 28z";
const GULL =
  "M6 36C14 14 28 14 32 34C36 14 50 14 58 36C48 26 38 28 32 42C26 28 16 26 6 36z";

type Drifter = {
  kind: "cloud" | "gull";
  top: string;
  size: number;
  dur: number;
  delay: number;
  opacity: number;
};

// Everything drifts slowly across the sky; negative delays spread them out
// so the scene is already populated on load.
const drifters: Drifter[] = [
  { kind: "cloud", top: "7%", size: 150, dur: 130, delay: -30, opacity: 0.9 },
  { kind: "cloud", top: "24%", size: 110, dur: 170, delay: -110, opacity: 0.8 },
  { kind: "cloud", top: "40%", size: 90, dur: 150, delay: -70, opacity: 0.65 },
  { kind: "gull", top: "16%", size: 46, dur: 90, delay: -20, opacity: 0.85 },
  { kind: "gull", top: "30%", size: 30, dur: 110, delay: -75, opacity: 0.7 },
];

const WAVE = (() => {
  // Period-600 wave; two tiles wide so translating by -50% loops seamlessly.
  const segs = Array.from({ length: 4 }, (_, i) => `T${(i + 2) * 300} 50`).join(" ");
  return `M0 50 Q150 10 300 50 ${segs} V120 H0z`;
})();

function Wave({
  fill,
  height,
  dur,
  reverse,
  style,
}: {
  fill: string;
  height: number;
  dur: number;
  reverse?: boolean;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className="scene-wave absolute bottom-0 left-0 w-[200%]"
      style={{
        height,
        animationDuration: `${dur}s`,
        animationDirection: reverse ? "reverse" : "normal",
        ...style,
      }}
    >
      <path d={WAVE} fill={fill} />
    </svg>
  );
}

const DODGE_RADIUS = 170;
const DODGE_DISTANCE = 45;

export function Stickers() {
  const wrappers = useRef<(HTMLDivElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);

  // Clouds and gulls ease away from the cursor when it gets close.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    function onMove(e: MouseEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        wrappers.current.forEach((wrap, i) => {
          const inner = inners.current[i];
          if (!wrap || !inner) return;
          const r = wrap.getBoundingClientRect();
          const dx = r.left + r.width / 2 - e.clientX;
          const dy = r.top + r.height / 2 - e.clientY;
          const dist = Math.hypot(dx, dy) || 1;
          const push =
            dist < DODGE_RADIUS ? (1 - dist / DODGE_RADIUS) * DODGE_DISTANCE : 0;
          inner.style.transform = `translate(${(dx / dist) * push}px, ${(dy / dist) * push}px)`;
        });
      });
    }
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {drifters.map((d, i) => (
        <div
          key={i}
          ref={(el) => {
            wrappers.current[i] = el;
          }}
          className="scene-drift absolute left-0"
          style={{
            top: d.top,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
            opacity: d.opacity,
          }}
        >
          <div
            ref={(el) => {
              inners.current[i] = el;
            }}
            style={{ transition: "transform 0.5s ease-out" }}
          >
            <svg
              viewBox="0 0 64 64"
              width={d.size}
              height={d.size}
              className={d.kind === "gull" ? "scene-bob" : ""}
            >
              {d.kind === "cloud" ? (
                <path d={CLOUD} fill="#fff" />
              ) : (
                <path d={GULL} fill="#60a5fa" />
              )}
            </svg>
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-0 h-40">
        <Wave fill="#bfdbfe" height={110} dur={48} style={{ opacity: 0.7 }} />

        <svg
          viewBox="0 0 64 64"
          width={78}
          height={78}
          className="scene-boat absolute bottom-[54px] left-[9%]"
        >
          <path d="M32 8v34H12z" fill="#fff" />
          <path d="M36 16c8 6 12 14 14 26H36z" fill="#93c5fd" />
          <path d="M8 46h48c-3 9-8 12-14 12H22c-6 0-11-3-14-12z" fill="#60a5fa" />
        </svg>

        <Wave fill="#93c5fd" height={80} dur={34} reverse style={{ opacity: 0.6 }} />
        <Wave fill="#60a5fa" height={52} dur={24} style={{ opacity: 0.5 }} />
      </div>
    </div>
  );
}

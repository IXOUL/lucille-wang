"use client";

import { Children, cloneElement, isValidElement, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";

export function DockRow({ children }: { children: ReactNode }) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const items = Children.toArray(children);
  const [scales, setScales] = useState<number[]>(() => items.map(() => 1));

  function handleMouseMove(e: React.MouseEvent) {
    const next = refs.current.map((el) => {
      if (!el) return 1;
      const rect = el.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(e.clientX - center);
      const maxDist = 70;
      const t = Math.max(0, 1 - dist / maxDist);
      return 1 + t * 0.4;
    });
    setScales(next);
  }

  function handleMouseLeave() {
    setScales(items.map(() => 1));
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex items-end gap-6"
    >
      {items.map((child, i) => {
        if (!isValidElement(child)) return child;
        const element = child as ReactElement<{ style?: React.CSSProperties }>;
        return cloneElement(element, {
          key: i,
          ref: (el: HTMLElement | null) => {
            refs.current[i] = el;
          },
          style: {
            ...(element.props.style || {}),
            display: "inline-block",
            transform: `scale(${scales[i]})`,
            transformOrigin: "bottom center",
            transition: "transform 150ms ease-out, color 150ms ease-out",
          },
        } as Partial<unknown>);
      })}
    </div>
  );
}

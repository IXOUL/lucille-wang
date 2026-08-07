"use client";

import { useEffect, useState } from "react";

export function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        })
      );
    }
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span className="hidden font-medium tabular-nums text-stone-400 sm:inline">
      {time}
    </span>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "lucille-doodle-v1";

export function DoodlePad() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [empty, setEmpty] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const img = new window.Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0);
        setEmpty(false);
      };
      img.src = saved;
    }
  }, []);

  function getPos(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    last.current = getPos(e);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !last.current) return;
    const pos = getPos(e);
    ctx.strokeStyle = "#f43f5e";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    last.current = pos;
    setEmpty(false);
  }

  function handlePointerUp() {
    drawing.current = false;
    last.current = null;
    const canvas = canvasRef.current;
    if (canvas) {
      window.localStorage.setItem(STORAGE_KEY, canvas.toDataURL());
    }
  }

  function handleClear() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    window.localStorage.removeItem(STORAGE_KEY);
    setEmpty(true);
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-base text-stone-500">Leave a little doodle</p>
      <div
        className="relative overflow-hidden rounded-[18px] border border-stone-200 shadow-[0_18px_30px_rgba(64,52,44,0.10)]"
        style={{
          backgroundColor: "#fffdfa",
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent, transparent 27px, #f0e2c9 28px)",
        }}
      >
        <canvas
          ref={canvasRef}
          width={480}
          height={196}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="block h-[196px] w-[480px] max-w-full cursor-crosshair touch-none"
        />
        {empty && (
          <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-stone-300">
            draw something ✏️
          </p>
        )}
      </div>
      {!empty && (
        <button
          onClick={handleClear}
          className="text-sm font-semibold text-rose-500 transition hover:text-rose-600"
        >
          clear ✕
        </button>
      )}
    </div>
  );
}

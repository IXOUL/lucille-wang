export function TrafficLights() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="flex h-3 w-3 items-center justify-center rounded-full bg-rose-300">
        <svg
          viewBox="0 0 8 8"
          className="h-1.5 w-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
        >
          <path
            d="M1.5 1.5l5 5M6.5 1.5l-5 5"
            stroke="rgba(120,20,20,0.65)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex h-3 w-3 items-center justify-center rounded-full bg-amber-300">
        <svg
          viewBox="0 0 8 8"
          className="h-1.5 w-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
        >
          <path
            d="M1.3 4h5.4"
            stroke="rgba(120,85,10,0.65)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-300">
        <svg
          viewBox="0 0 8 8"
          className="h-1.5 w-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
        >
          <rect
            x="1.5"
            y="1.5"
            width="5"
            height="5"
            rx="0.6"
            stroke="rgba(10,90,50,0.65)"
            strokeWidth="1.1"
            fill="none"
          />
        </svg>
      </span>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { TiltCard } from "../components/TiltCard";
import { TrafficLights } from "../components/TrafficLights";

type Item = {
  title: string;
  description: string;
  href?: string;
  image?: string;
};

// Period-100 wave, two tiles wide so the CSS translate loops seamlessly.
const CARD_WAVE = `M0 8 Q25 0 50 8 ${Array.from({ length: 15 }, (_, i) => `T${(i + 2) * 50} 8`).join(" ")} V16 H0z`;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`h-3 w-3 shrink-0 text-stone-400 transition-transform duration-200 ${
        open ? "rotate-90" : ""
      }`}
    >
      <path d="M6.5 4l8 6-8 6V4z" />
    </svg>
  );
}

function FolderSection({
  name,
  items,
  defaultOpen = false,
  emptyLabel,
}: {
  name: string;
  items: Item[];
  defaultOpen?: boolean;
  emptyLabel?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-stone-200 first:border-t-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2.5 px-4 py-4 text-left transition hover:bg-stone-50 sm:px-6"
      >
        <Chevron open={open} />
        <span className="text-xl">📁</span>
        <span className="text-lg font-semibold text-ink">{name}</span>
      </button>

      {open && (
        <div
          className={`px-4 pb-4 pl-11 pr-4 sm:px-6 sm:pl-14 ${
            items.some((i) => i.image)
              ? "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
              : "flex flex-col gap-1"
          }`}
        >
          {items.length === 0 ? (
            <p className="py-2 text-sm italic text-stone-400">{emptyLabel}</p>
          ) : (
            items.map((item, idx) => {
              const hasImage = !!item.image;
              const row = hasImage ? (
                <>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-50">
                    <Image
                      src={item.image!}
                      alt={item.title}
                      fill
                      className="object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                      sizes="(min-width: 640px) 280px, 100vw"
                    />
                    <svg
                      viewBox="0 0 800 16"
                      preserveAspectRatio="none"
                      className="scene-wave absolute -bottom-px left-0 h-4 w-[200%]"
                      style={{ animationDuration: "14s" }}
                    >
                      <path d={CARD_WAVE} fill="#fff" />
                    </svg>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 px-4 pb-4 pt-1">
                    <p
                      className="text-xl font-bold leading-snug text-ink transition group-hover:text-sea"
                      style={{ fontFamily: '"Unkempt", cursive' }}
                    >
                      {item.title}
                    </p>
                    <p className="text-sm leading-relaxed text-stone-600">
                      {item.description}
                    </p>
                    {item.href && (
                      <span className="mt-auto inline-flex w-fit items-center gap-1 pt-2 text-xs font-semibold text-sea">
                        Visit
                        <span className="transition-transform duration-200 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sea/60" />
                  <div className="flex-1 py-3">
                    <p
                      className={`font-semibold text-ink transition ${
                        item.href ? "group-hover:text-sea" : ""
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-stone-600">
                      {item.description}
                    </p>
                  </div>
                  {item.href && (
                    <span className="mt-3 shrink-0 text-sea opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100">
                      →
                    </span>
                  )}
                </>
              );

              const layout = hasImage
                ? "flex h-full flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white text-left shadow-[0_10px_24px_rgba(37,99,235,0.10)] transition duration-300 hover:shadow-[0_20px_40px_rgba(37,99,235,0.18)]"
                : "-mx-2 flex items-start gap-3 border-t border-stone-100 px-2 text-left first:border-t-0";

              const card = item.href ? (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`group ${layout}`}
                >
                  {row}
                </a>
              ) : (
                <div key={item.title} className={`group ${layout}`}>
                  {row}
                </div>
              );

              return hasImage ? (
                <div
                  key={item.title}
                  className="card-bob sm:nth-[even]:mt-8"
                  style={{ animationDelay: `${-idx * 1.7}s` }}
                >
                  {card}
                </div>
              ) : (
                card
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  const projects: Item[] = [
    {
      title: "Food @ Princeton",
      description:
        "Data Story of 80 meals over 36 days during my first semester at Princeton",
      href: "https://food-princeton.vercel.app/",
      image: "/projects/food-princeton.png",
    },
    {
      title: "Currency Flow",
      description:
        "An interactive map for coins across 3000 years on the Silk Road",
      href: "https://currency-flow-iota.vercel.app/",
      image: "/projects/currency-flow.png",
    },
    {
      title: "In(Expressible)",
      description:
        "A linguistic game aims to engage players in decoding new languages to investigate the demise of a lost civilization",
      href: "https://in-expressible.vercel.app/",
      image: "/projects/in-expressible.png",
    },
    {
      title: "Stock Manager",
      description:
        "Automated inventory redistribution with proactive replenishment alerts",
      image: "/projects/stock-manager.png",
    },
  ];

  const experience: Item[] = [
    {
      title: "",
      description: "",
    },
  ];

  return (
    <main className="flex flex-1 flex-col items-center pb-24 pt-4 text-center">
      <TiltCard className="w-full overflow-hidden rounded-[20px] border border-white bg-white/85 text-left shadow-[0_20px_50px_rgba(37,99,235,0.14)] backdrop-blur-md">
        <div className="group flex items-center gap-3 border-b border-sky-100 bg-sky-50/80 px-4 py-3">
          <TrafficLights />
          <span className="ml-2 text-xs font-bold uppercase tracking-[0.22em] text-ink/70">
            work/
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 px-6 pb-2 pt-8 text-center sm:px-10">
          <h1
            className="text-4xl font-bold text-ink"
            style={{ fontFamily: '"Unkempt", cursive' }}
          >
            Experience
          </h1>
          <p className="text-lg text-stone-600">
            Projects I've built and roles I've held.
          </p>
        </div>

        <div className="mt-4">
          <FolderSection
            name="Experience"
            items={experience}
            defaultOpen
            emptyLabel="Nothing here yet — check back soon."
          />
          <FolderSection name="Projects" items={projects} defaultOpen />
        </div>
      </TiltCard>
    </main>
  );
}

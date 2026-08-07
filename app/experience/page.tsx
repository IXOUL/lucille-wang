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
        <span className="text-lg font-semibold text-stone-900">{name}</span>
      </button>

      {open && (
        <div className="flex flex-col gap-1 px-4 pb-4 pl-11 pr-4 sm:px-6 sm:pl-14">
          {items.length === 0 ? (
            <p className="py-2 text-sm italic text-stone-400">{emptyLabel}</p>
          ) : (
            items.map((item) => {
              const row = (
                <>
                  {item.image ? (
                    <div className="relative mt-3 h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-stone-100 ring-1 ring-stone-200">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="44px"
                      />
                    </div>
                  ) : (
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-300" />
                  )}
                  <div className="flex-1 py-3">
                    <p
                      className={`font-semibold text-stone-900 transition ${
                        item.href ? "group-hover:text-rose-500" : ""
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-stone-600">
                      {item.description}
                    </p>
                  </div>
                  {item.href && (
                    <span className="mt-3 shrink-0 text-rose-500 opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100">
                      →
                    </span>
                  )}
                </>
              );

              return item.href ? (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group -mx-2 flex items-start gap-3 rounded-lg border-t border-stone-100 px-2 text-left transition first:border-t-0 hover:bg-stone-50"
                >
                  {row}
                </a>
              ) : (
                <div
                  key={item.title}
                  className="-mx-2 flex items-start gap-3 border-t border-stone-100 px-2 text-left first:border-t-0"
                >
                  {row}
                </div>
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
      <TiltCard className="w-full overflow-hidden rounded-[20px] border border-stone-200 bg-white text-left shadow-[0_20px_40px_rgba(64,52,44,0.10)]">
        <div className="group flex items-center gap-3 border-b border-stone-200 bg-stone-50 px-4 py-3">
          <TrafficLights />
          <span className="ml-2 text-sm font-semibold text-stone-500">
            work/
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 px-6 pb-2 pt-8 text-center sm:px-10">
          <h1
            className="text-4xl font-bold text-stone-900"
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

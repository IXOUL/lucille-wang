import Image from "next/image";
import { TiltCard } from "../components/TiltCard";
import { TrafficLights } from "../components/TrafficLights";

export default function About() {
  const hobbyCards = [
    {
      title: "Photography",
      image: "/about/photography.jpeg",
    },
    {
      title: "Theater",
      image: "/about/theater.jpg",
    },
    {
      title: "Doggie",
      image: "/about/dog.jpg",
    },
    {
      title: "Anime + Blog",
      image: "/about/acgn.png",
    },
  ];

  const otherHobbies = [
    "Chinese calligraphy",
    "equestrian",
    "gym",
    "dancing",
    "traveling",
    "eating & exploring",
    "human observation",
  ];

  return (
    <main className="w-full flex-1 pb-24 pt-4">
      <div className="grid gap-14 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:items-start sm:gap-10">
        <div className="sm:sticky sm:top-20">
          <TiltCard className="w-full overflow-hidden rounded-[20px] border border-white bg-white/85 text-left shadow-[0_20px_50px_rgba(37,99,235,0.14)] backdrop-blur-md">
            <div className="group flex items-center gap-3 border-b border-sky-100 bg-sky-50/80 px-4 py-3">
              <TrafficLights />
              <span className="ml-2 text-xs font-bold uppercase tracking-[0.22em] text-ink/70">
                about.md
              </span>
            </div>
            <div className="flex flex-col items-center gap-5 px-6 py-8 text-center sm:items-start sm:text-left">
              <h1
                className="text-4xl font-bold text-ink"
                style={{ fontFamily: '"Unkempt", cursive' }}
              >
                About
              </h1>
              <p
                className="text-3xl text-sea"
                style={{ fontFamily: '"Unkempt", cursive' }}
              >
                full of curiosity.
              </p>
              <div className="mt-2 flex flex-col items-center gap-3 sm:items-start">
                <p className="text-base font-semibold text-stone-800">
                  + a few more things I love
                </p>
                <div className="flex max-w-sm flex-wrap items-center justify-center gap-3 sm:justify-start">
                  {otherHobbies.map((hobby, index) => (
                    <span
                      key={hobby}
                      className={`rounded-full border px-4 py-1.5 text-sm font-medium shadow-sm ${
                        [
                          "border-sky-200 bg-sky-50 text-sky-700",
                          "border-blue-200 bg-blue-50 text-blue-700",
                          "border-cyan-200 bg-cyan-50 text-cyan-700",
                        ][index % 3]
                      }`}
                      style={{ transform: `rotate(${[-3, 2, -2, 3, -1][index % 5]}deg)` }}
                    >
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>
        </div>

        <TiltCard className="w-full overflow-hidden rounded-[20px] border border-white bg-white/85 text-left shadow-[0_20px_50px_rgba(37,99,235,0.14)] backdrop-blur-md">
          <div className="group flex items-center gap-3 border-b border-sky-100 bg-sky-50/80 px-4 py-3">
            <TrafficLights />
            <span className="ml-2 text-xs font-bold uppercase tracking-[0.22em] text-ink/70">
              Photos
            </span>
          </div>
          <div className="px-5 py-6 sm:px-6 sm:py-7">
            <p className="mb-5 text-base text-stone-500">I like...</p>
            <div className="grid grid-cols-[1.4fr_1fr] gap-3 sm:gap-4">
              <div className="group relative row-span-3 overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200">
                <Image
                  src={hobbyCards[0].image}
                  alt={`${hobbyCards[0].title} snapshot`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 640px) 240px, 55vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-8">
                  <p className="text-base font-semibold text-white">
                    {hobbyCards[0].title}
                  </p>
                </div>
              </div>
              {hobbyCards.slice(1).map((card) => (
                <div
                  key={card.title}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200"
                >
                  <Image
                    src={card.image}
                    alt={`${card.title} snapshot`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 640px) 160px, 40vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2.5 pb-2 pt-6">
                    <p className="text-xs font-semibold text-white">
                      {card.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TiltCard>
      </div>
    </main>
  );
}

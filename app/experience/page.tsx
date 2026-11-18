import Image from "next/image";
import { TiltCard } from "../components/TiltCard";
import { TrafficLights } from "../components/TrafficLights";

type Item = {
  title: string;
  label?: string;
  description: string;
  period?: string;
  href?: string;
  image?: string;
};

// Period-100 wave, two tiles wide so the CSS translate loops seamlessly.
const CARD_WAVE = `M0 8 Q25 0 50 8 ${Array.from({ length: 15 }, (_, i) => `T${(i + 2) * 50} 8`).join(" ")} V16 H0z`;

const WINDOW =
  "w-full overflow-hidden rounded-[20px] border border-white bg-white/85 text-left shadow-[0_20px_50px_rgba(37,99,235,0.14)] backdrop-blur-md";

const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function SectionLabel({ name, count }: { name: string; count: number }) {
  return (
    <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-ink/60">
      <span>{name}/</span>
      <span className="h-px flex-1 bg-ink/15" />
      <span>{String(count).padStart(2, "0")}</span>
    </div>
  );
}

function TitleBar({ label, linked }: { label: string; linked?: boolean }) {
  return (
    <div className="flex items-center gap-3 border-b border-sky-100 bg-sky-50/80 px-4 py-3">
      <TrafficLights />
      <span className="ml-2 truncate text-xs font-bold uppercase tracking-[0.22em] text-ink/70">
        {label}
      </span>
      {linked && (
        <span className="ml-auto text-sm leading-none text-ink/40 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sea">
          ↗
        </span>
      )}
    </div>
  );
}

function ProjectWindow({ item }: { item: Item }) {
  const body = (
    <TiltCard className={`flex h-full flex-col ${WINDOW}`}>
      <TitleBar label={item.label ?? slug(item.title)} linked={!!item.href} />
      {item.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-50">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover object-top transition duration-500 group-hover:scale-[1.04]"
            sizes="(min-width: 640px) 320px, 100vw"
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
      )}
      <div className="flex flex-1 flex-col gap-1.5 bg-white px-5 pb-5 pt-2">
        <h3
          className="text-2xl font-bold leading-snug text-ink transition group-hover:text-sea"
          style={{ fontFamily: '"Unkempt", cursive' }}
        >
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-stone-600">
          {item.description}
        </p>
      </div>
    </TiltCard>
  );

  return item.href ? (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className="group block h-full"
    >
      {body}
    </a>
  ) : (
    <div className="group h-full">{body}</div>
  );
}

function RolesWindow({ items }: { items: Item[] }) {
  return (
    <div className={`group ${WINDOW}`}>
      <TitleBar label="roles.md" />
      <ol className="px-6 py-6 sm:px-8">
        {items.map((item) => (
          <li
            key={item.title}
            className="relative border-l-2 border-sky-100 pb-7 pl-6 last:pb-0"
          >
            <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-sea" />
            {item.period && (
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sea">
                {item.period}
              </p>
            )}
            <h3 className="text-lg font-semibold leading-snug text-ink">
              {item.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  const projects: Item[] = [
    {
      title: "HackPrinceton",
      description: "An application portal for Princeton’s hackathon.",
      href: "https://my.hackprinceton.com/",
      image: "/projects/hackprinceton-registration.webp",
    },
    {
      title: "Princeton Chinese Theater",
      label: "PCT",
      description: "The website for Princeton Chinese Theater.",
      href: "https://princetonchinesetheater-git-main-ixouls-projects.vercel.app/",
      image: "/projects/princeton-chinese-theater-homepage.webp",
    },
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

  // Entries without a title are skipped; the section hides itself while empty.
  const experience: Item[] = [
    {
      title: "",
      period: "",
      description: "",
    },
  ];
  const roles = experience.filter((item) => item.title);

  return (
    <main className="flex flex-1 flex-col gap-10 pb-24 pt-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1
          className="text-5xl font-bold text-ink"
          style={{ fontFamily: '"Unkempt", cursive' }}
        >
          Projects
        </h1>
      </div>

      {roles.length > 0 && (
        <section className="flex flex-col gap-5">
          <SectionLabel name="roles" count={roles.length} />
          <RolesWindow items={roles} />
        </section>
      )}

      <section className="flex flex-col gap-5">
        <SectionLabel name="projects" count={projects.length} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((item, idx) => (
            <div
              key={item.title}
              className="card-bob"
              style={{ animationDelay: `${-idx * 1.7}s` }}
            >
              <ProjectWindow item={item} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

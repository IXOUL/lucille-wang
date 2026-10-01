import Link from "next/link";
import { TiltCard } from "./components/TiltCard";
import { TrafficLights } from "./components/TrafficLights";
import { DockRow } from "./components/DockRow";
import { Decipher } from "./components/Decipher";
import { CloudPeek, PerchedGull } from "./components/WindowDecor";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center gap-10 pb-24 pt-10 text-center">
      <TiltCard className="relative w-full rounded-[20px] border border-white bg-white/85 text-left shadow-[0_20px_50px_rgba(37,99,235,0.14)] backdrop-blur-md">
        <PerchedGull className="-top-[42px] right-10 sm:right-16" />
        <CloudPeek className="-bottom-7 -left-6 h-24 w-24 sm:-left-10 sm:h-28 sm:w-28" />
        <CloudPeek className="-right-5 bottom-24 hidden h-16 w-16 opacity-90 sm:block" />
        <div className="group flex items-center gap-3 rounded-t-[20px] border-b border-sky-100 bg-sky-50/80 px-4 py-3">
          <TrafficLights />
          <span className="ml-2 text-xs font-bold uppercase tracking-[0.22em] text-ink/70">
            intro/
          </span>
        </div>
        <div className="flex flex-col items-center gap-4 rounded-b-[20px] px-6 py-12 text-center sm:px-12">
          <h1
            className="text-[3.5rem] font-bold leading-none text-ink sm:text-[4.75rem]"
            style={{ fontFamily: '"Unkempt", cursive' }}
          >
            Lucille Wang
          </h1>
          <Decipher
            text="hunter x hunter is resuming serialization"
            className="text-lg font-medium"
          />
          <p className="max-w-xl text-lg leading-loose text-stone-600">
            Hi! I'm Luoxi (Lucille), a sophomore at Princeton University studying Computer Science. I enjoy turning ideas and thoughts into fun products.
            I am broadly interested in multimodal generation.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/experience"
              className="rounded-full bg-sea px-6 py-3 text-base font-semibold text-white shadow-[0_6px_16px_rgba(79,141,176,0.35)] transition hover:-translate-y-0.5 hover:bg-[#3f7a9f]"
            >
              See my work →
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-sky-200 bg-white/70 px-6 py-3 text-base font-semibold text-ink transition hover:-translate-y-0.5 hover:border-sea hover:text-sea"
            >
              More about me →
            </Link>
          </div>
        </div>
      </TiltCard>

      <div className="flex flex-col items-center gap-3">
        <p className="text-base text-stone-500">Say hi :-)</p>
        <div className="rounded-2xl border border-white bg-white/70 px-7 pb-3 pt-4 shadow-[0_10px_30px_rgba(37,99,235,0.10)] backdrop-blur-md">
        <DockRow>
          <a
            className="text-ink/70 transition-colors hover:text-sea"
            href="mailto:luoxi.wang@princeton.edu"
            aria-label="Email"
          >
            <svg
              aria-hidden="true"
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="m4 8 8 5 8-5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            className="text-ink/70 transition-colors hover:text-sea"
            href="https://github.com/IXOUL"
            aria-label="GitHub"
          >
            <svg
              aria-hidden="true"
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.477 2 2 6.486 2 12.02c0 4.432 2.865 8.19 6.839 9.518.5.094.682-.217.682-.483 0-.237-.008-.866-.013-1.7-2.782.605-3.369-1.342-3.369-1.342-.455-1.16-1.11-1.468-1.11-1.468-.907-.62.069-.608.069-.608 1.003.07 1.53 1.036 1.53 1.036.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.03-2.688-.103-.253-.446-1.271.098-2.65 0 0 .84-.27 2.75 1.026A9.53 9.53 0 0 1 12 6.844c.85.004 1.705.115 2.504.338 1.909-1.296 2.748-1.026 2.748-1.026.545 1.379.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.337-.012 2.415-.012 2.743 0 .268.18.58.688.482C19.138 20.207 22 16.452 22 12.02 22 6.486 17.523 2 12 2Z" />
            </svg>
          </a>
          <a
            className="text-ink/70 transition-colors hover:text-sea"
            href="https://www.linkedin.com/in/lucille-wang-766657345"
            aria-label="LinkedIn"
          >
            <svg
              aria-hidden="true"
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 8.98h3.96V21H3V8.98ZM9.75 8.98h3.8v1.64h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.66 4.78 6.12V21h-3.96v-5.42c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9.75V8.98Z" />
            </svg>
          </a>
        </DockRow>
        </div>
      </div>
    </main>
  );
}

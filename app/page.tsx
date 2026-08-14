import Link from "next/link";
import { TiltCard } from "./components/TiltCard";
import { TrafficLights } from "./components/TrafficLights";
import { DockRow } from "./components/DockRow";
import { Decipher } from "./components/Decipher";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center gap-10 pb-24 pt-4 text-center">
      <TiltCard className="w-full overflow-hidden rounded-[20px] border border-stone-200 bg-white text-left shadow-[0_20px_40px_rgba(64,52,44,0.10)]">
        <div className="group flex items-center gap-3 border-b border-stone-200 bg-stone-50 px-4 py-3">
          <TrafficLights />
          <span className="ml-2 text-sm font-semibold text-stone-500">
            intro/
          </span>
        </div>
        <div className="flex flex-col items-center gap-4 px-6 py-12 text-center sm:px-12">
          <h1
            className="text-[3.5rem] font-bold leading-none text-stone-900 sm:text-[4.75rem]"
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
              className="rounded-full bg-rose-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-600"
            >
              See my work →
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-stone-300 px-6 py-3 text-base font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-rose-300 hover:text-rose-600"
            >
              More about me →
            </Link>
          </div>
        </div>
      </TiltCard>

      <div className="flex flex-col items-center gap-3">
        <p className="text-base text-stone-500">Say hi :-)</p>
        <DockRow>
          <a
            className="text-stone-500 transition-colors hover:text-rose-500"
            href="mailto:lw8858@princeton.edu"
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
            className="text-stone-500 transition-colors hover:text-rose-500"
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
            className="text-stone-500 transition-colors hover:text-rose-500"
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
    </main>
  );
}

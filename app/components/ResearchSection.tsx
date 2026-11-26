import { TrafficLights } from "./TrafficLights";

export function ResearchSection({ onHomePage = false }: { onHomePage?: boolean }) {
  const Heading = onHomePage ? "h2" : "h1";
  const ProjectHeading = onHomePage ? "h3" : "h2";

  return (
    <section aria-labelledby="research-heading" className="flex w-full flex-col gap-5">
      <Heading
        id="research-heading"
        className="text-center text-5xl font-bold text-ink"
        style={{ fontFamily: '"Unkempt", cursive' }}
      >
        Research
      </Heading>
      <div className="overflow-hidden rounded-[20px] border border-white bg-white/85 text-left shadow-[0_20px_50px_rgba(37,99,235,0.14)] backdrop-blur-md">
        <div className="group flex items-center gap-3 border-b border-sky-100 bg-sky-50/80 px-4 py-3">
          <TrafficLights />
          <span className="ml-2 text-xs font-bold uppercase tracking-[0.22em] text-ink/70">research/</span>
        </div>
        <ul className="divide-y divide-sky-100 px-6 sm:px-8">
          <li className="py-6">
            <ProjectHeading
              className="text-2xl font-bold leading-snug text-ink"
              style={{ fontFamily: '"Unkempt", cursive' }}
            >
              SciFusion: Physics-Guided Compositional Diffusion for Multimodal 3D Scientific Image Generation
            </ProjectHeading>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              <span className="font-semibold text-ink">Luoxi Wang</span>, Alessio Quercia, Hanno Scharr, Arya Bangun
            </p>
            <p className="mt-1 text-sm italic text-stone-500">WACV 2027</p>
            <a
              href="https://ixoul.github.io/SciFusion-Demo/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SciFusion project website"
              className="mt-3 inline-block text-sm font-medium text-sea underline decoration-sky-200 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea"
            >
              Project <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li className="py-6">
            <ProjectHeading
              className="text-2xl font-bold leading-snug text-ink"
              style={{ fontFamily: '"Unkempt", cursive' }}
            >
              An Intelligent System for Chinese Dance Creation Using Generative Artificial Intelligence
            </ProjectHeading>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              <span className="font-semibold text-ink">Luoxi Wang</span>, Shuaijing Xu, Yu Lu
            </p>
            <p className="mt-1 text-sm italic text-stone-500">AIED 2024</p>
            <a
              href="https://link.springer.com/chapter/10.1007/978-3-031-64315-6_43"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chinese dance creation paper on Springer"
              className="mt-3 inline-block text-sm font-medium text-sea underline decoration-sky-200 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea"
            >
              Paper <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

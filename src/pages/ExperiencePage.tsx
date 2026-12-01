import { EXPERIENCES } from '../data/portfolioData';

export function ExperiencePage() {
  return (
    <section
      className="mx-auto min-h-[70vh] max-w-5xl px-6 py-20 md:px-10"
      aria-labelledby="experience-heading"
    >
      <h1 id="experience-heading" className="text-4xl font-semibold md:text-5xl">
        Experience
      </h1>

      <div className="mt-12 space-y-8">
        {EXPERIENCES.map((experience) => (
          <article
            key={experience.id}
            className="border-t border-white/15 pt-6"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-xl font-medium">{experience.role}</h2>
                <p className="mt-1 text-sm text-neutral-400">
                  {experience.organization}
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  {experience.location}
                </p>
              </div>
              {experience.period && (
                <p className="shrink-0 font-mono text-xs text-neutral-500 sm:pt-1 sm:text-right">
                  {experience.period}
                </p>
              )}
            </div>

            <details className="group mt-4 max-w-3xl">
              <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-current [&::-webkit-details-marker]:hidden">
                <span className="select-none text-xs transition-transform group-open:rotate-90" aria-hidden="true">
                  ▶
                </span>
                <span className="underline decoration-neutral-500/50 underline-offset-4">
                  <span className="group-open:hidden">Show description</span>
                  <span className="hidden group-open:inline">Hide description</span>
                </span>
              </summary>

              <div className="pt-4">
                <p className="leading-7 text-neutral-300">
                  {experience.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-neutral-400">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span aria-hidden="true" className="text-neutral-500">—</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}

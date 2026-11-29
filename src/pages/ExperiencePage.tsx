import { EXPERIENCES } from '../data/portfolioData';

export function ExperiencePage() {
  return (
    <section
      className="mx-auto min-h-[70vh] max-w-5xl px-6 py-20 md:px-10"
      aria-labelledby="experience-heading"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        Leadership
      </p>
      <h1 id="experience-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        Experience
      </h1>
      <p className="mt-6 max-w-2xl leading-7 text-neutral-400">
        School club leadership focused on organizing events, supporting teams, and
        bringing students together.
      </p>

      <div className="mt-12 space-y-8">
        {EXPERIENCES.map((experience) => (
          <article
            key={experience.id}
            className="border-t border-white/15 pt-6"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h2 className="text-xl font-medium">{experience.role}</h2>
                <p className="mt-1 text-sm text-neutral-400">
                  {experience.organization}
                </p>
              </div>
              <p className="font-mono text-xs text-neutral-500">
                {experience.period ?? experience.location}
              </p>
            </div>
            <p className="mt-4 max-w-3xl leading-7 text-neutral-300">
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
          </article>
        ))}
      </div>
    </section>
  );
}

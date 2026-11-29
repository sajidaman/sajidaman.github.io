import { AWARDS } from '../data/portfolioData';

export function AwardsPage() {
  return (
    <section
      className="mx-auto max-w-5xl px-6 py-20 md:px-10"
      aria-labelledby="awards-heading"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        Recognition & competitions
      </p>
      <h1 id="awards-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        Awards & competitions
      </h1>
      <p className="mt-6 max-w-2xl leading-7 text-neutral-400">
        Selected academic, astronomy, writing, debate, and science achievements
        listed on my resume.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {AWARDS.map((award) => (
          <article
            key={award.id}
            className="rounded-2xl border border-white/15 bg-white/[0.03] p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-mono text-[11px] uppercase tracking-wide text-neutral-500">
                {award.year ?? award.tier}
              </p>
              <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 text-[10px] text-neutral-400">
                {award.recognition}
              </span>
            </div>
            <h2 className="mt-4 text-lg font-medium leading-snug">{award.title}</h2>
            <p className="mt-2 text-sm text-neutral-400">{award.organization}</p>
            <p className="mt-4 text-sm leading-6 text-neutral-400">
              {award.details}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

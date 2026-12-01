import { AWARDS } from '../data/portfolioData';

const CHRONOLOGICAL_AWARDS = [...AWARDS].sort((a, b) => {
  const yearA = a.year ? Number(a.year) : Number.NEGATIVE_INFINITY;
  const yearB = b.year ? Number(b.year) : Number.NEGATIVE_INFINITY;
  return yearB - yearA;
});

export function AwardsPage() {
  return (
    <section
      className="mx-auto max-w-5xl px-6 py-20 md:px-10"
      aria-labelledby="awards-heading"
    >
      <h1 id="awards-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        Achievements
      </h1>

      <ul className="mt-12">
        {CHRONOLOGICAL_AWARDS.map((award) => (
          <li
            key={award.id}
            className="border-b border-white/15 py-6 first:border-t"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wide text-neutral-500">
                {award.year ?? award.tier}
              </p>
              <span className="font-mono text-[10px] uppercase tracking-wide text-neutral-500">
                {award.recognition}
              </span>
            </div>
            <h2 className="mt-3 text-lg font-medium leading-snug">{award.title}</h2>
            <p className="mt-1 text-sm text-neutral-400">{award.organization}</p>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              {award.details}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

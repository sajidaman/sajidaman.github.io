import type { ArchiveItem } from '../types/portfolio';

interface ArchivePageProps {
  onSelectArchive: (item: ArchiveItem) => void;
}

const archiveSections = [
  'Quantum Physics and Computing',
  'Relativistic Physics',
  'Astronomy and Astrophysics Olympiad',
  'Physics Olympiad',
  'Artificial intelligence Olympiad',
  'Economics Olympiad',
  'Academics',
];

export function ArchivePage(_props: ArchivePageProps) {
  return (
    <section
      className="archive-page mx-auto min-h-[70vh] max-w-6xl px-6 py-20 md:px-10"
      aria-labelledby="archive-heading"
    >
      <h1 id="archive-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        Archive
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {archiveSections.map((section) => (
          <article
            key={section}
            className="archive-page__card flex min-h-44 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:p-7"
          >
            <h2 className="text-lg font-medium leading-snug">{section}</h2>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              Coming Soon
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

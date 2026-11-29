import type { PublicationItem } from '../types/portfolio';

interface PublicationPageProps {
  onSelectPublication: (publication: PublicationItem) => void;
}

export function PublicationPage(_props: PublicationPageProps) {
  return (
    <section
      className="mx-auto min-h-[70vh] max-w-5xl px-6 py-20 md:px-10"
      aria-labelledby="writing-heading"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        Writing & communication
      </p>
      <h1 id="writing-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        Writing & presentations
      </h1>
      <p className="mt-6 max-w-2xl leading-7 text-neutral-400">
        These resume-listed competition results recognize writing and science
        communication; they are not presented as formal publications.
      </p>

      <div className="mt-12 space-y-6">
        <article className="border-t border-white/15 pt-6">
          <p className="font-mono text-xs text-neutral-500">2025 · MATH WAVE</p>
          <h2 className="mt-3 text-xl font-medium">Article submission</h2>
          <p className="mt-3 text-sm leading-6 text-neutral-400">
            First place in the MATH WAVE 2025 article submission.
          </p>
        </article>
        <article className="border-t border-white/15 pt-6">
          <p className="font-mono text-xs text-neutral-500">
            2023 · SHKSC Intra Science Festival & Quiz League
          </p>
          <h2 className="mt-3 text-xl font-medium">Scientific presentation</h2>
          <p className="mt-3 text-sm leading-6 text-neutral-400">
            First place in the scientific presentation event.
          </p>
        </article>
      </div>
    </section>
  );
}

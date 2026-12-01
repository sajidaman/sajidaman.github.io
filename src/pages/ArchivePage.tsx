export function ArchivePage() {
  return (
    <section
      className="archive-page mx-auto flex min-h-[70vh] w-full max-w-5xl flex-col items-start px-6 py-20 text-left md:px-10"
      aria-labelledby="archive-heading"
    >
      <h1
        id="archive-heading"
        className="mt-4 self-start text-left text-4xl font-semibold md:text-5xl"
      >
        Archive
      </h1>

      <p className="mt-4 self-start text-left font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
        Coming Soon
      </p>
    </section>
  );
}

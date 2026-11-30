import type { ProjectItem } from '../types/portfolio';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsPage(_props: ProjectsPageProps) {
  return (
    <section
      className="mx-auto min-h-[70vh] max-w-6xl px-6 py-20 md:px-10"
      aria-labelledby="projects-heading"
    >
      <h1 id="projects-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        Projects
      </h1>

      <article className="mt-12 rounded-2xl border border-white/15 bg-white/[0.03] p-6 md:p-8">
        <p className="font-mono text-xs text-neutral-500">
          2026 <span className="ml-4">Observational Astronomy</span>
        </p>
        <h2 className="mt-5 text-2xl font-medium">Sferavis</h2>
        <p className="mt-4 max-w-3xl leading-7 text-neutral-400">
          An interactive astronomy platform that visualizes and analyzes NASA
          SPHEREx mission data, combining AI-driven analysis, object detection,
          and a sky atlas to explore the universe in infrared.
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a
            href="https://sferavis.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-neutral-300 transition-colors hover:text-white"
          >
            Live website
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M9 2h5v5M14 2 7 9M12 9v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="https://github.com/sajidaman/sferavis"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-neutral-300 transition-colors hover:text-white"
          >
            GitHub repository
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M9 2h5v5M14 2 7 9M12 9v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </article>
    </section>
  );
}

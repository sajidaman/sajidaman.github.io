import type { ProjectItem } from '../types/portfolio';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsPage(_props: ProjectsPageProps) {
  return (
    <section
      className="projects-page mx-auto min-h-[70vh] max-w-6xl px-6 py-20 md:px-10"
      aria-labelledby="projects-heading"
    >
      <h1 id="projects-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        Projects
      </h1>

      <article className="projects-page__card mt-12 rounded-2xl border p-6 md:p-8">
        <p className="projects-page__meta font-mono text-xs">
          2026 <span className="ml-4">Observational Astronomy</span>
        </p>
        <h2 className="projects-page__title mt-5 text-2xl font-medium">Sferavis</h2>
        <p className="projects-page__description mt-4 max-w-3xl leading-7">
          An interactive astronomy platform that visualizes and analyzes NASA
          SPHEREx mission data, combining AI-driven analysis, object detection,
          and a sky atlas to explore the universe in infrared.
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a
            href="https://sferavis.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="projects-page__link inline-flex items-center gap-2 transition-colors"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            Live website
          </a>
          <a
            href="https://github.com/sajidaman/sferavis"
            target="_blank"
            rel="noreferrer"
            className="projects-page__link inline-flex items-center gap-2 transition-colors"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            GitHub repository
          </a>
        </div>
      </article>
    </section>
  );
}

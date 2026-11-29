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
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        Space science
      </p>
      <h1 id="projects-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        Projects & participation
      </h1>
      <p className="mt-6 max-w-2xl leading-7 text-neutral-400">
        A resume-based selection of project and challenge participation. Details
        are limited to what is listed on my resume.
      </p>

      <article className="mt-12 rounded-2xl border border-white/15 bg-white/[0.03] p-6 md:p-8">
        <p className="font-mono text-xs text-neutral-500">
          2026 · NASA Space Apps Challenge
        </p>
        <h2 className="mt-5 text-2xl font-medium">PlanetX & SPHEREx</h2>
        <p className="mt-4 max-w-3xl leading-7 text-neutral-400">
          Participant in the 2026 NASA Space Apps Challenge. My resume lists
          PlanetX and SPHEREx in connection with this participation.
        </p>
      </article>
    </section>
  );
}

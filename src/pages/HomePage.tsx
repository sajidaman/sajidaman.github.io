import type { PageId, ProjectItem, PublicationItem } from '../types/portfolio';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectPublication: (publication: PublicationItem) => void;
}

const highlights: { title: string; tag: string; text: string; page: PageId }[] = [
  {
    title: 'Astronomy & astrophysics',
    tag: 'International competitions',
    text: 'Gold Honour at IAAC 2025 and participant in the 2026 International Olympiad on Astronomy and Astrophysics.',
    page: 'awards',
  },
  {
    title: 'Student leadership',
    tag: 'Nutrition & debate clubs',
    text: 'Led 35 executives as Nutrition Club President and organized a school summit attended by more than 200 participants.',
    page: 'experience',
  },
  {
    title: 'Research & writing',
    tag: 'Academic competitions',
    text: 'Placed 48th in IARCO 2025 and first in the MATH WAVE 2025 article submission.',
    page: 'awards',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section
      className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28"
      aria-label="Homepage"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-400">
          Dhaka, Bangladesh · Notre Dame College
        </p>
        <h1 className="mt-5 text-5xl font-semibold tracking-tight md:text-7xl">
          Sajid Aman
        </h1>
        <p className="mt-7 max-w-2xl text-xl leading-relaxed text-neutral-300">
          Science student exploring physics, astronomy, and the engineering of
          space.
        </p>
        <p className="mt-5 max-w-2xl leading-7 text-neutral-400">
          My resume reflects a mix of academic competitions, school leadership,
          debate, writing, and a growing interest in astronautics and aerospace
          engineering.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('awards')}
            className="border border-white bg-white px-5 py-3 text-sm font-medium text-black hover:bg-neutral-200"
          >
            View achievements
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="border border-neutral-700 px-5 py-3 text-sm hover:border-white"
          >
            About me
          </button>
          <a
            href="/resume.pdf"
            className="border border-neutral-700 px-5 py-3 text-sm hover:border-white"
          >
            Resume ↗
          </a>
        </div>
      </div>

      <div className="mt-24 border-t border-neutral-800 pt-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-medium">Selected highlights</h2>
          <button
            type="button"
            onClick={() => onNavigate('awards')}
            className="text-sm text-neutral-400 hover:text-white"
          >
            All achievements ↗
          </button>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className="border border-neutral-800 p-6 transition hover:border-neutral-500"
            >
              <p className="font-mono text-xs text-neutral-500">
                0{index + 1} / {item.tag}
              </p>
              <h3 className="mt-5 text-xl font-medium">{item.title}</h3>
              <p className="mt-4 text-sm leading-6 text-neutral-400">{item.text}</p>
              <button
                type="button"
                onClick={() => onNavigate(item.page)}
                className="mt-6 text-sm underline underline-offset-4"
              >
                View details
              </button>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-8 border-t border-neutral-800 pt-8 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-medium">Areas of curiosity</h2>
          <p className="mt-4 text-sm leading-7 text-neutral-400">
            Physics · Astronomy & Astrophysics · Astronautics · Aerospace
            Engineering · Data Analytics · Machine Learning · Basic Quantum
            Computing
          </p>
        </div>
        <div>
          <h2 className="text-lg font-medium">Elsewhere</h2>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-neutral-400">
            <a
              href="https://github.com/sajidaman"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/sajidaman01/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://orcid.org/0009-0003-2656-5827"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              ORCID ↗
            </a>
            <a href="mailto:sajidaman01@outlook.com" className="hover:text-white">
              Email ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

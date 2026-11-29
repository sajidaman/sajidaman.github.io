import type { PageId } from '../types/portfolio';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const skills = [
  'Operations management',
  'Team leadership',
  'Public speaking',
  'Presentation skills',
  'Article writing',
  'Data analytics',
  'Machine learning',
  'Basic quantum computing',
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <section
      className="mx-auto max-w-5xl px-6 py-20 md:px-10"
      aria-labelledby="about-heading"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        Profile
      </p>
      <h1 id="about-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
        About
      </h1>

      <div className="mt-12 grid gap-12 md:grid-cols-[2fr_1fr]">
        <div className="space-y-6 leading-8 text-neutral-300">
          <p>
            I am a science student at Notre Dame College in Dhaka, Bangladesh.
            My interests include physics, astronomy, astronautics, and the
            engineering of space.
          </p>
          <p>
            My resume reflects involvement in astronomy and academic
            competitions, school club leadership, debate, writing, and
            scientific presentations. I am interested in continuing to explore
            aerospace engineering, spacecraft systems, and the scientific ideas
            behind them.
          </p>
        </div>

        <aside className="border-l border-neutral-800 pl-6">
          <h2 className="text-lg font-medium">Education</h2>
          <div className="mt-5 space-y-5 text-sm leading-6">
            <div>
              <h3 className="font-medium">Notre Dame College</h3>
              <p className="mt-1 text-neutral-400">
                Higher Secondary · Science
                <br />
                August 2025–present
              </p>
            </div>
            <div>
              <h3 className="font-medium">
                Shamsul Hoque Khan School and College
              </h3>
              <p className="mt-1 text-neutral-400">
                Secondary School Diploma · Science
                <br />
                2020–2025
                <br />
                GPA 5.0/5.0 · 93.2%
              </p>
            </div>
          </div>

          <h2 className="mt-10 text-lg font-medium">Skills</h2>
          <ul className="mt-5 space-y-3 text-sm text-neutral-400">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </aside>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('projects')}
        className="mt-12 border border-neutral-700 px-5 py-3 text-sm hover:border-white"
      >
        Explore projects ↗
      </button>
    </section>
  );
}

import type { PageId } from '../types/portfolio';

interface AboutPageProps { onNavigate: (page: PageId) => void; }

export function AboutPage({ onNavigate }: AboutPageProps) {
  return <section className="mx-auto max-w-5xl px-6 py-20 md:px-10" aria-label="About">
    <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">Profile</p><h1 className="mt-4 text-4xl font-semibold md:text-5xl">About</h1>
    <div className="mt-12 grid gap-12 md:grid-cols-[2fr_1fr]"><div className="space-y-6 text-neutral-300 leading-8">
      <p>I am a high school student at Notre Dame College in Dhaka, Bangladesh, with a growing interest in physics, astronomy, astronautics, and computational science.</p>
      <p>I enjoy exploring scientific questions through analytical problem-solving, programming, experimental ideas, and collaborative projects. My interests range from astrophysical data and machine learning to materials, instrumentation, and space systems.</p>
      <p>Beyond independent study, I take part in science and astronomy initiatives, team-based competitions, and student projects that connect classroom concepts with research and engineering practice.</p>
      <p>My long-term interests lie in aerospace engineering and spacecraft systems, especially dynamics, control, and propulsion, alongside the mathematical and physical foundations behind them.</p>
    </div><aside className="border-l border-neutral-800 pl-6"><h2 className="text-lg font-medium">Interests</h2><ul className="mt-5 space-y-3 text-sm text-neutral-400">{['Physics & mathematical methods','Astronomy and astrophysics','Astronautics & aerospace systems','Computational science and ML','Materials and instrumentation'].map(x=><li key={x}>{x}</li>)}</ul><h2 className="mt-10 text-lg font-medium">Education</h2><p className="mt-4 text-sm leading-6 text-neutral-400">Notre Dame College<br/>Dhaka, Bangladesh<br/>Higher secondary · Science</p></aside></div>
    <button onClick={() => onNavigate('projects')} className="mt-12 border border-neutral-700 px-5 py-3 text-sm hover:border-white">Browse projects ↗</button>
  </section>;
}

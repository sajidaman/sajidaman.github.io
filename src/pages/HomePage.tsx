import type { PageId } from '../types/portfolio';
import { NEWS_ITEMS } from '../data/news';
import { RocheLobeIllustration } from '../components/RocheLobeIllustration';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section
      className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16"
      aria-label="Homepage"
    >
      <RocheLobeIllustration />

      <div className="mt-16 border-t border-neutral-800 pt-8" aria-labelledby="recent-news-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="recent-news-heading" className="text-2xl font-medium">Recent news</h2>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="shrink-0 text-sm text-neutral-400 hover:text-white"
          >
            All news ↗
          </button>
        </div>
        <ul className="mt-6 divide-y divide-neutral-800 border-y border-neutral-800">
          {NEWS_ITEMS.slice(0, 3).map((item) => (
            <li
              key={`${item.date}-${item.category}-${item.title}`}
              className="grid gap-2 py-4 md:grid-cols-[5.5rem_minmax(0,1fr)_8rem] md:items-baseline"
            >
              <time className="font-mono text-sm text-neutral-500">{item.date}</time>
              <p className="text-sm leading-6 text-neutral-200">{item.title}</p>
              <span className="font-mono text-[10px] tracking-[0.12em] text-neutral-500 md:text-right">
                {item.category}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

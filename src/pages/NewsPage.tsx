import { NEWS_ITEMS } from '../data/news';

export function NewsPage() {
  return (
    <section
      className="mx-auto min-h-[70vh] max-w-6xl px-6 py-16 md:px-10 md:py-24"
      aria-labelledby="news-heading"
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500">
        Updates
      </p>
      <h1 id="news-heading" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
        All news
      </h1>
      <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-400">
        Selected academic milestones and competition results.
      </p>
      <ul className="mt-10 divide-y divide-neutral-800 border-y border-neutral-800">
        {NEWS_ITEMS.map((item) => (
          <li
            key={`${item.date}-${item.category}-${item.title}`}
            className="grid gap-3 py-5 md:grid-cols-[5.5rem_minmax(0,1fr)_8rem] md:items-baseline"
          >
            <time className="font-mono text-sm text-neutral-500">{item.date}</time>
            <p className="text-sm leading-6 text-neutral-200">{item.title}</p>
            <span className="font-mono text-[10px] tracking-[0.12em] text-neutral-500 md:text-right">
              {item.category}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

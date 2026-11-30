import { useRef } from 'react';

interface FunPageProps {
  onOpenLocalFile: (file: File, type: 'image' | 'video') => void;
}

export function FunPage({ onOpenLocalFile }: FunPageProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  return (
    <section
      className="projects-page mx-auto min-h-[70vh] max-w-6xl px-6 py-12 md:px-10 md:py-20"
      aria-labelledby="fun-heading"
    >
      <header className="mb-10">
        <h1 id="fun-heading" className="mt-4 text-4xl font-semibold md:text-5xl">
          Fun
        </h1>
      </header>

      <article className="projects-page__card rounded-2xl border p-6 md:p-8">
        <p className="projects-page__meta font-mono text-xs">Films</p>
        <h2 className="projects-page__title mt-5 text-2xl font-medium">Cinephilia</h2>
        <p className="projects-page__description mt-4 max-w-3xl leading-7">
          Personal motion pictures bucketlist.
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a
            href="https://checkered-lunaria-449.notion.site/24ec34b2051e8076a3dfcc895dea5d43?v=3ddc34b2051e80328717000c130c6d56"
            target="_blank"
            rel="noreferrer"
            className="projects-page__link inline-flex items-center gap-2 transition-colors"
            aria-label="Open Cinephilia Notion page"
          >
            <img
              src="https://www.notion.so/images/favicon.ico"
              alt=""
              aria-hidden="true"
              className="h-5 w-5 object-contain"
            />
            Notion Page
          </a>
        </div>
      </article>

      <div className="mt-10 flex flex-wrap gap-3">
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) onOpenLocalFile(file, 'image');
            event.currentTarget.value = '';
          }}
        />
        <input
          ref={videoInputRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) onOpenLocalFile(file, 'video');
            event.currentTarget.value = '';
          }}
        />
        <button
          type="button"
          onClick={() => imageInputRef.current?.click()}
          className="rounded-xl border border-neutral-700 px-5 py-3 text-sm font-medium transition hover:border-neutral-400"
        >
          Open local image
        </button>
        <button
          type="button"
          onClick={() => videoInputRef.current?.click()}
          className="rounded-xl border border-neutral-700 px-5 py-3 text-sm font-medium transition hover:border-neutral-400"
        >
          Open local video
        </button>
      </div>
    </section>
  );
}

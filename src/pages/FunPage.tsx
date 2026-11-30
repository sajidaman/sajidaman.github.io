import { Play } from 'lucide-react';
import type { PhotoFrame } from '../types/portfolio';
import { PHOTO_FRAMES } from '../data/portfolioData';
import { MonochromeImage } from '../components/MonochromeImage';

interface FunPageProps {
  onSelectPhoto: (photo: PhotoFrame) => void;
  onSelectVideo: () => void;
}

export function FunPage({ onSelectPhoto, onSelectVideo }: FunPageProps) {
  return (
    <section
      className="mx-auto min-h-[70vh] max-w-6xl px-6 py-12 md:px-10 md:py-20"
      aria-labelledby="fun-heading"
    >
      <header className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500">
          Personal collection
        </p>
        <h1 id="fun-heading" className="mt-4 text-4xl font-semibold tracking-tight">
          Fun
        </h1>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTO_FRAMES.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => onSelectPhoto(photo)}
            className="group overflow-hidden rounded-2xl border border-neutral-800 text-left transition hover:border-neutral-500"
          >
            <div className="aspect-[4/3] overflow-hidden bg-neutral-900">
              <MonochromeImage
                src={photo.image}
                alt={photo.alt}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <span className="block p-4">
              <span className="block text-sm font-medium">{photo.title}</span>
              <span className="mt-1 block text-xs text-neutral-500">
                {photo.location} · {photo.year}
              </span>
            </span>
          </button>
        ))}

        <button
          type="button"
          onClick={onSelectVideo}
          className="group overflow-hidden rounded-2xl border border-neutral-800 text-left transition hover:border-neutral-500"
          aria-label="Open space video viewer"
        >
          <span className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-950 to-black">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition group-hover:bg-white group-hover:text-black">
              <Play className="h-6 w-6 fill-current" aria-hidden="true" />
            </span>
          </span>
          <span className="block p-4">
            <span className="block text-sm font-medium">Space video</span>
            <span className="mt-1 block text-xs text-neutral-500">
              Open in the video viewer
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}

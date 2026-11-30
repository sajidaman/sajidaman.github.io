import { useRef } from 'react';

interface FunPageProps {
  onOpenLocalFile: (file: File, type: 'image' | 'video') => void;
}

export function FunPage({ onOpenLocalFile }: FunPageProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  return (
    <section
      className="mx-auto min-h-[70vh] max-w-6xl px-6 py-12 md:px-10 md:py-20"
      aria-labelledby="fun-heading"
    >
      <header className="mb-10">
        <h1 id="fun-heading" className="text-4xl font-semibold tracking-tight">
          Fun
        </h1>
      </header>

      <div className="flex flex-wrap gap-3">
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

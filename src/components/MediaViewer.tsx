import { useEffect, useRef, useState } from 'react';
import {
  Download,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import './MediaViewer.css';

export interface MediaDocument {
  type: 'image' | 'video';
  title: string;
  url: string;
  alt?: string;
  description?: string;
}

interface MediaViewerProps {
  media: MediaDocument | null;
  theme: 'dark' | 'light';
  onSetTheme: (theme: 'dark' | 'light') => void;
  onClose: () => void;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remaining}`;
}

export function MediaViewer({ media, theme, onSetTheme, onClose }: MediaViewerProps) {
  const viewerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setError('');
  }, [media?.url]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (window.document.fullscreenElement) void window.document.exitFullscreen();
        else onClose();
      }
    };
    const handleFullscreen = () => setFullscreen(Boolean(window.document.fullscreenElement));
    window.addEventListener('keydown', handleKeyDown);
    window.document.addEventListener('fullscreenchange', handleFullscreen);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.document.removeEventListener('fullscreenchange', handleFullscreen);
    };
  }, [onClose]);

  if (!media) return null;

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setError('')).catch(() => {
        setError('Video playback could not start. Try opening the original file.');
      });
    } else {
      video.pause();
    }
  };

  const toggleFullscreen = async () => {
    if (!viewerRef.current) return;
    if (!window.document.fullscreenElement) {
      await viewerRef.current.requestFullscreen?.();
    } else {
      await window.document.exitFullscreen?.();
    }
  };

  const toolButton =
    'inline-flex h-9 min-w-9 items-center justify-center gap-2 rounded-lg px-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <section
      ref={viewerRef}
      className="media-viewer fixed inset-0 z-[10000] flex flex-col"
      data-theme={theme}
      role="dialog"
      aria-modal="true"
      aria-label={`${media.title} ${media.type} viewer`}
    >
      <header className="media-viewer__header flex min-h-14 shrink-0 items-center justify-between gap-3 border-b px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold">{media.title}</h2>
            <p className="media-viewer__muted text-[10px] uppercase tracking-[0.14em]">
              {media.type} viewer
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            className={toolButton}
            onClick={() => onSetTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch viewer to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a href={media.url} download className={toolButton} aria-label={`Download ${media.type}`} title="Download">
            <Download className="h-4 w-4" />
          </a>
          <button
            type="button"
            className={toolButton}
            onClick={() => void toggleFullscreen()}
            aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <button type="button" className={toolButton} onClick={onClose} aria-label="Close viewer" title="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main className="media-viewer__stage flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-8">
        {media.type === 'image' ? (
          <img
            key={media.url}
            src={media.url}
            alt={media.alt || media.title}
            className="max-h-full max-w-full object-contain"
            onError={() => setError('This image could not be loaded. Try opening the original file.')}
          />
        ) : (
          <video
            ref={videoRef}
            src={media.url}
            playsInline
            preload="metadata"
            className="max-h-full max-w-full"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
            onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
            onError={() => setError('This video could not be loaded. Try opening the original file.')}
          />
        )}
        {error && (
          <div className="media-viewer__error" role="status">
            <p>{error}</p>
            <a href={media.url} target="_blank" rel="noreferrer" className="mt-2 inline-block underline underline-offset-4">
              Open original file
            </a>
          </div>
        )}
      </main>

      {media.type === 'video' && (
        <div className="media-viewer__controls flex shrink-0 items-center gap-2 border-t px-3 py-2 sm:px-5">
          <button
            type="button"
            className={toolButton}
            onClick={togglePlayback}
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <span className="media-viewer__muted min-w-20 font-mono text-[11px] tabular-nums">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(duration, 0.1)}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            aria-label="Video position"
            className="media-viewer__seek min-w-0 flex-1"
            onChange={(event) => {
              const nextTime = Number(event.target.value);
              if (videoRef.current) videoRef.current.currentTime = nextTime;
              setCurrentTime(nextTime);
            }}
          />
          <button
            type="button"
            className={toolButton}
            onClick={() => {
              const nextMuted = !muted;
              setMuted(nextMuted);
              if (videoRef.current) videoRef.current.muted = nextMuted;
            }}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      )}

      <footer className="media-viewer__footer flex min-h-9 shrink-0 items-center justify-between gap-4 border-t px-4 text-[11px]">
        <span className="truncate">{media.title}</span>
        {media.description && <span className="media-viewer__muted hidden truncate sm:block">{media.description}</span>}
      </footer>
    </section>
  );
}

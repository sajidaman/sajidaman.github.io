import { useEffect, useRef, useState } from 'react';
import { Accessibility, Moon, RotateCcw, Sun, Type, X } from 'lucide-react';

type RangeSettingProps = {
  id: string; label: string; value: number; min: number; max: number;
  step?: number; output: string; minLabel: string; maxLabel: string;
  onChange: (value: number) => void;
};

function readA11ySetting(key: string, fallback: number) {
  try {
    const stored = localStorage.getItem('sajid-a11y-' + key);
    return stored === null ? fallback : Number(stored);
  } catch {
    return fallback;
  }
}

function RangeSetting({ id, label, value, min, max, step = 1, output, minLabel, maxLabel, onChange }: RangeSettingProps) {
  return (
    <div className="rounded-xl border border-neutral-200 px-3 py-2.5 dark:border-neutral-700">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-[13px] font-medium">{label}</label>
        <output htmlFor={id} className="portfolio-a11y-value text-[11px] font-semibold">{output}</output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value}
        onChange={(event) => onChange(Number(event.target.value))} className="portfolio-a11y-range w-full" />
      <div className="mt-1 flex justify-between text-[9px] text-neutral-500 dark:text-neutral-400"><span>{minLabel}</span><span>{maxLabel}</span></div>
    </div>
  );
}

type Props = { theme: 'dark' | 'light'; onSetTheme: (theme: 'dark' | 'light') => void };

export function AccessibilityControls({ theme, onSetTheme }: Props) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null);
  const [textScale, setTextScale] = useState(() => readA11ySetting('text-scale', 100));
  const [lineSpacing, setLineSpacing] = useState(() => readA11ySetting('line-spacing', 150));
  const [contrast, setContrast] = useState(() => readA11ySetting('contrast', 0));
  const [linkStyle, setLinkStyle] = useState(() => readA11ySetting('link-style', 0));
  const [motion, setMotion] = useState(() => readA11ySetting('motion', 0));
  const [focusStrength, setFocusStrength] = useState(() => readA11ySetting('focus-strength', 3));
  const [cursorSize, setCursorSize] = useState(() => readA11ySetting('cursor-size', 20));
  const [brightness, setBrightness] = useState(() => readA11ySetting('brightness', 100));
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    left: number;
    top: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const clampPosition = (left: number, top: number) => {
    const panelHeight = Math.min(480, Math.max(160, window.innerHeight - 112));
    const panelWidth = Math.min(336, window.innerWidth - 40);
    const wrapperWidth = open ? panelWidth : 48;
    const maxLeft = Math.max(16, window.innerWidth - wrapperWidth - 16);
    const maxTop = Math.max(16, window.innerHeight - (open ? panelHeight + 58 : 64) - 16);
    return {
      left: Math.min(maxLeft, Math.max(16, left)),
      top: Math.min(maxTop, Math.max(16, top)),
    };
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('sajid-a11y-position');
      if (saved) {
        const parsed = JSON.parse(saved) as { left?: unknown; top?: unknown };
        if (typeof parsed.left === 'number' && typeof parsed.top === 'number') {
          setPosition(clampPosition(parsed.left, parsed.top));
        }
      }
    } catch {
      // Use the default bottom-right position when saved coordinates are unavailable.
    }
  }, []);

  useEffect(() => {
    if (!position) return;
    const next = clampPosition(position.left, position.top);
    if (next.left !== position.left || next.top !== position.top) setPosition(next);
  }, [open]);

  useEffect(() => {
    const keepOnScreen = () => {
      setPosition((current) => current && clampPosition(current.left, current.top));
    };
    window.addEventListener('resize', keepOnScreen);
    return () => window.removeEventListener('resize', keepOnScreen);
  }, [open]);

  useEffect(() => {
    if (!position) return;
    try {
      localStorage.setItem('sajid-a11y-position', JSON.stringify(position));
    } catch {
      // The control remains movable for the current session when storage is unavailable.
    }
  }, [position]);

  const startDrag = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !wrapperRef.current) return;
    const targetButton = event.target instanceof Element ? event.target.closest('button') : null;
    if (targetButton && targetButton !== event.currentTarget) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const left = position?.left ?? rect.left;
    const top = position?.top ?? rect.top;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left,
      top,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true;
    setPosition(clampPosition(drag.left + dx, drag.top + dy));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (drag.moved) suppressClickRef.current = true;
    dragRef.current = null;
  };

  const moveWithKeyboard = (event: React.KeyboardEvent<HTMLElement>) => {
    const directions: Record<string, [number, number]> = {
      ArrowLeft: [-10, 0],
      ArrowRight: [10, 0],
      ArrowUp: [0, -10],
      ArrowDown: [0, 10],
    };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    const rect = wrapperRef.current?.getBoundingClientRect();
    const current = position ?? (rect ? { left: rect.left, top: rect.top } : null);
    if (current) setPosition(clampPosition(current.left + direction[0], current.top + direction[1]));
  };

  useEffect(() => {
    const settings = { textScale, lineSpacing, contrast, linkStyle, motion, focusStrength, cursorSize, brightness };
    try {
      Object.entries(settings).forEach(([key, value]) => localStorage.setItem('sajid-a11y-' + ({
        textScale: 'text-scale', lineSpacing: 'line-spacing', focusStrength: 'focus-strength',
        cursorSize: 'cursor-size', linkStyle: 'link-style'
      } as Record<string, string>)[key] || key, String(value)));
      localStorage.setItem('sajid-a11y-settings', JSON.stringify(settings));
    } catch {
      // Accessibility controls remain usable when browser storage is unavailable.
    }
  }, [textScale, lineSpacing, contrast, linkStyle, motion, focusStrength, cursorSize, brightness]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--a11y-font-scale', String(textScale / 100));
    root.style.setProperty('--a11y-line-height', String(lineSpacing / 100));
    root.style.setProperty('--a11y-focus-width', focusStrength + 'px');
    root.style.setProperty('--a11y-brightness', String(brightness / 100));
    root.style.setProperty('--a11y-contrast', String(contrast === 1 ? 1.12 : contrast === 2 ? 1.35 : 1));
    const cursor = (pointer: boolean) => {
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${cursorSize}px' height='${cursorSize}px' viewBox='0 0 24 24'><g transform='rotate(45 12 12)'><path d='M12 2.5c-2.6 2.7-3.5 6.3-3.5 10v5.2l3.5-2 3.5 2v-5.2c0-3.7-.9-7.3-3.5-10Z' fill='#fff' stroke='#111827' stroke-linejoin='round' stroke-width='1.5'/><circle cx='12' cy='9' r='1.5' fill='#111827' stroke='#fff' stroke-width='1.2'/><path d='M8.5 15.5 5 19v2l4.8-1.6M15.5 15.5 19 19v2l-4.8-1.6M10.5 20.5 12 23l1.5-2.5' fill='#111827' stroke='#111827' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.4'/></g></svg>`;
      const hotspotX = cursorSize * (19 / 24);
      const hotspotY = cursorSize * (4 / 24);
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspotX} ${hotspotY}, ${pointer ? 'pointer' : 'auto'}`;
    };
    root.style.setProperty('--a11y-cursor-default', cursor(false));
    root.style.setProperty('--a11y-cursor-pointer', cursor(true));

    root.classList.toggle('a11y-link-style-1', linkStyle === 1);
    root.classList.toggle('a11y-link-style-2', linkStyle === 2);
    root.classList.toggle('a11y-motion-1', motion === 1);
    root.classList.toggle('a11y-motion-2', motion === 2);

  }, [textScale, lineSpacing, contrast, linkStyle, motion, focusStrength, cursorSize, brightness]);

  const reset = () => {
    setTextScale(100); setLineSpacing(150); setContrast(0); setLinkStyle(0);
    setMotion(0); setFocusStrength(3); setCursorSize(20); setBrightness(100);
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={`fixed z-[9999] isolate flex flex-col items-end ${position ? '' : 'bottom-5 right-5'}`}
      style={position ? { left: position.left, top: position.top } : undefined}
    >
      {open && (
        <section id="portfolio-accessibility-panel" aria-label="Accessibility and display settings"
          data-theme={theme} className="portfolio-a11y-panel mb-2.5 h-[min(30rem,calc(100dvh-7rem))] w-[min(21rem,calc(100vw-2.5rem))] overflow-y-auto rounded-2xl border p-3 shadow-2xl bg-black/95 backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2
              className="portfolio-a11y-drag-handle flex-1 touch-none text-sm font-bold tracking-wide"
              onPointerDown={startDrag}
              onKeyDown={moveWithKeyboard}
              tabIndex={0}
              aria-label="Accessibility panel. Drag or use arrow keys to move."
            >
              Accessibility
            </h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close accessibility settings"
              className="portfolio-a11y-close rounded-lg p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><X size={17} aria-hidden="true" /></button>
          </div>
          <div className="space-y-3">
            <section aria-labelledby="portfolio-a11y-display" className="space-y-1.5">
              <h3 id="portfolio-a11y-display" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-neutral-500"><Sun size={12} aria-hidden="true" /> Display</h3>
              <div className="rounded-xl border border-neutral-200 px-3 py-3 dark:border-neutral-700">
                <span className="mb-1.5 block text-[13px] font-medium">Colour theme</span>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Colour theme">
                  <button type="button" aria-pressed={theme === 'light'} onClick={() => onSetTheme('light')} className="portfolio-a11y-theme-choice inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><Sun size={14} /> Light</button>
                  <button type="button" aria-pressed={theme === 'dark'} onClick={() => onSetTheme('dark')} className="portfolio-a11y-theme-choice inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><Moon size={14} /> Dark</button>
                </div>
              </div>
              <RangeSetting id="portfolio-a11y-brightness" label="Brightness" value={brightness} min={50} max={150} output={brightness + '%'} minLabel="Dim" maxLabel="Bright" onChange={setBrightness} />
              <RangeSetting id="portfolio-a11y-text" label="Text size" value={textScale} min={100} max={150} output={textScale + '%'} minLabel="Default" maxLabel="Larger" onChange={setTextScale} />
              <RangeSetting id="portfolio-a11y-spacing" label="Line spacing" value={lineSpacing} min={130} max={220} output={(lineSpacing / 100).toFixed(2) + '×'} minLabel="Compact" maxLabel="Spacious" onChange={setLineSpacing} />
            </section>
            <section aria-labelledby="portfolio-a11y-reading" className="space-y-2">
              <h3 id="portfolio-a11y-reading" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500"><Type size={12} aria-hidden="true" /> Reading support</h3>
              <RangeSetting id="portfolio-a11y-contrast" label="Contrast" value={contrast} min={0} max={2} output={['Standard', 'High', 'Maximum'][contrast]} minLabel="Standard" maxLabel="Maximum" onChange={setContrast} />
              <RangeSetting id="portfolio-a11y-links" label="Link emphasis" value={linkStyle} min={0} max={2} output={['Standard', 'Underline', 'Underline + bold'][linkStyle]} minLabel="Standard" maxLabel="Strong" onChange={setLinkStyle} />
            </section>
            <section aria-labelledby="portfolio-a11y-navigation" className="space-y-2">
              <h3 id="portfolio-a11y-navigation" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500"><Accessibility size={12} aria-hidden="true" /> Navigation</h3>
              <RangeSetting id="portfolio-a11y-motion" label="Motion" value={motion} min={0} max={2} output={['Full', 'Reduced', 'Minimal'][motion]} minLabel="Full" maxLabel="Minimal" onChange={setMotion} />
              <RangeSetting id="portfolio-a11y-focus" label="Keyboard focus indicator" value={focusStrength} min={1} max={6} step={0.25} output={focusStrength + 'px'} minLabel="Subtle" maxLabel="Strong" onChange={setFocusStrength} />
              <RangeSetting id="portfolio-a11y-cursor" label="Cursor size" value={cursorSize} min={16} max={48} output={cursorSize + 'px'} minLabel="Small" maxLabel="Large" onChange={setCursorSize} />
            </section>
          </div>
          <button type="button" onClick={reset} className="portfolio-a11y-reset mt-3 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><RotateCcw size={12} /> Reset accessibility settings</button>
        </section>
      )}
      <button type="button" aria-label="Open accessibility settings" aria-expanded={open} aria-controls="portfolio-accessibility-panel"
        onPointerDown={startDrag}
        onKeyDown={moveWithKeyboard}
        onClick={(event) => {
          if (suppressClickRef.current) {
            suppressClickRef.current = false;
            event.preventDefault();
            return;
          }
          setOpen((value) => !value);
        }}
        className={`portfolio-a11y-trigger portfolio-a11y-drag-handle flex h-12 w-12 touch-none items-center justify-center rounded-full shadow-xl transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${theme === "dark" ? "bg-black text-white border border-white" : "bg-white text-black border border-black"}`}>
        <Accessibility size={23} aria-hidden="true" />
      </button>
    </div>
  );
}

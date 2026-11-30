import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/20 bg-[#0b0d10] text-[#a1a1aa] shadow-[0_-10px_30px_rgba(0,0,0,0.16)]">
      <div className="mx-auto max-w-[1200px] px-6 py-10">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-display text-sm font-semibold text-white">
            {PROFILE.name}
          </div>

          <div>
            <h2 className="text-xs font-semibold text-white">Connect</h2>
            <ul className="mt-3 flex flex-wrap items-center gap-3">
              <li>
                <a
                  href="https://www.linkedin.com/in/sajidaman01/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#a1a1aa] transition-colors hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
                >
                  <Linkedin size={22} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/seyfe4t/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#a1a1aa] transition-colors hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
                >
                  <Instagram size={22} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/sajidaman"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#a1a1aa] transition-colors hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
                >
                  <Github size={22} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:sajidaman01@outlook.com"
                  aria-label="Email"
                  title="Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#a1a1aa] transition-colors hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
                >
                  <Mail size={22} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/seyfe4t"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  title="X"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#a1a1aa] transition-colors hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[22px] w-[22px]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z" />
                  </svg>
                </a>
              </li>
            </ul>
            <a
              href="/news"
              className="mt-4 inline-block text-xs text-[#a1a1aa] transition-colors hover:text-white"
            >
              All news ↗
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] text-[#86868B] sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.name}.</p>
          <p className="tabular-nums">{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}

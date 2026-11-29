import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { PageId } from '../types/portfolio';
import { PAGE_DEFINITIONS } from '../utils/portfolioLogic';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  const portfolioPages: PageId[] = ['home', 'about', 'experience', 'projects'];
  const academicPages: PageId[] = ['awards', 'archive', 'fun', 'contact'];

  const renderLinks = (pageIds: PageId[]) =>
    pageIds.map((id) => {
      const item = PAGE_DEFINITIONS.find((page) => page.id === id);
      if (!item) return null;

      const active = currentPage === id;

      return (
        <li key={id}>
          <a
            href={item.path}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(id);
            }}
            aria-current={active ? 'page' : undefined}
            className={`inline-block py-1 text-xs transition-colors ${
              active
                ? 'font-medium text-white underline underline-offset-4'
                : 'text-[#86868B] hover:text-white'
            }`}
          >
            {item.label}
          </a>
        </li>
      );
    });

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0B] text-[#86868B]">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 md:grid-cols-5">
          <div className="md:col-span-2">
            <div className="font-display text-sm font-semibold text-white">
              {PROFILE.name}
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#86868B]">
              {PROFILE.school} · {PROFILE.classYear} · {PROFILE.location}.{' '}
              {PROFILE.tagline}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-white">Portfolio</h2>
            <ul className="mt-3 space-y-1">{renderLinks(portfolioPages)}</ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-white">Academic Record</h2>
            <ul className="mt-3 space-y-1">{renderLinks(academicPages)}</ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-white">Connect</h2>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="https://www.linkedin.com/in/sajidaman01/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs transition-colors hover:text-white"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/seyfert/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs transition-colors hover:text-white"
                >
                  <Instagram size={14} /> Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/sajidaman"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs transition-colors hover:text-white"
                >
                  <Github size={14} /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="mailto:sajidaman01@outlook.com"
                  className="inline-flex items-center gap-2 text-xs transition-colors hover:text-white"
                >
                  <Mail size={14} /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] text-[#86868B] sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.name}.</p>
          <p className="tabular-nums">
            {PAGE_DEFINITIONS.length} Pages · {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import {
  Archive,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Camera,
  FolderKanban,
  House,
  Mail,
  Menu,
  Moon,
  Sun,
  Trophy,
  UserRound,
  X,
} from 'lucide-react';
import type { PageId } from '../types/portfolio';
import { PAGE_DEFINITIONS } from '../utils/portfolioLogic';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPdf: () => void;
}

const icons: Record<PageId, typeof House> = {
  home: House,
  about: UserRound,
  experience: BriefcaseBusiness,
  awards: Trophy,
  archive: Archive,
  projects: FolderKanban,
  publication: BookOpen,
  fun: Camera,
  contact: Mail,
};

export function Navbar({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenPdf,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const light = theme === 'light';

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const selectPage = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const renderPageLink = (page: (typeof PAGE_DEFINITIONS)[number]) => {
    const Icon = icons[page.id];
    const active = currentPage === page.id;

    return (
      <a
        key={page.id}
        href={page.path}
        onClick={(event) => {
          event.preventDefault();
          selectPage(page.id);
        }}
        aria-current={active ? 'page' : undefined}
        className={`site-navbar__link relative inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
          active ? 'site-navbar__link--active' : ''
        }`}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
        <span>{page.label}</span>
        {active && (
          <span
            aria-hidden="true"
            className="site-navbar__indicator absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full"
          />
        )}
      </a>
    );
  };

  return (
    <header
      className={`site-navbar sticky top-2 z-40 mx-auto w-[calc(100%-16px)] max-w-[1480px] rounded-2xl border shadow backdrop-blur-xl transition-colors sm:top-3 sm:w-[calc(100%-24px)] ${
        mobileOpen ? 'sm:rounded-2xl' : 'sm:rounded-full'
      }`}
    >
      <div className="mx-auto flex min-h-[58px] items-center justify-between gap-3 px-4 sm:px-5 lg:px-7">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            selectPage('home');
          }}
          className="site-navbar__brand shrink-0 whitespace-nowrap rounded-sm text-xl font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2"
          style={{ fontFamily: "'Oswald', sans-serif" }}
        >
          Sajid<span className="font-light"> Aman</span>
          <span aria-hidden="true" className="site-navbar__brand-mark ml-1">
            /
          </span>
        </a>

        <nav
          aria-label="Portfolio pages"
          className="site-navbar__links hidden min-w-0 flex-1 items-center justify-center gap-x-1 overflow-x-auto py-2 lg:flex xl:gap-x-2"
        >
          {PAGE_DEFINITIONS.map(renderPageLink)}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${light ? 'dark' : 'light'} theme`}
            title={`Switch to ${light ? 'dark' : 'light'} theme`}
            className="site-navbar__theme-toggle inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2"
          >
            {light ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPdf}
            className="site-navbar__resume hidden min-h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 lg:inline-flex"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-portfolio-navigation"
            className="site-navbar__menu inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-portfolio-navigation"
          aria-label="Mobile portfolio pages"
          className="site-navbar__mobile border-t px-4 py-3 sm:px-5 lg:hidden"
        >
          <div className="grid gap-1">
            {PAGE_DEFINITIONS.map((page) => {
              const Icon = icons[page.id];
              const active = currentPage === page.id;

              return (
                <a
                  key={page.id}
                  href={page.path}
                  onClick={(event) => {
                    event.preventDefault();
                    selectPage(page.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`site-navbar__mobile-link flex min-h-11 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    active ? 'site-navbar__mobile-link--active' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {page.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPdf();
              }}
              className="site-navbar__mobile-link flex min-h-11 w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              Resume
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

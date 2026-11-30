import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import {
  ArchiveDetailModal,
  ProjectDetailModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { AccessibilityControls } from './components/AccessibilityControls';
import { PdfViewer, type PdfDocument } from './components/PdfViewer';
import { MediaViewer, type MediaDocument } from './components/MediaViewer';
import { AboutPage } from './pages/AboutPage';
import { ArchivePage } from './pages/ArchivePage';
import { AwardsPage } from './pages/AwardsPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { FunPage } from './pages/FunPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PublicationPage } from './pages/PublicationPage';
import type {
  ArchiveItem,
  PageId,
  ProjectItem,
} from './types/portfolio';
import {
  getPathForPage,
  PAGE_DEFINITIONS,
  parsePageFromPath,
} from './utils/portfolioLogic';

type Theme = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem('sajid-portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parsePageFromPath(window.location.hash || window.location.pathname)
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArchive, setSelectedArchive] = useState<ArchiveItem | null>(null);
  const [activePdf, setActivePdf] = useState<PdfDocument | null>(null);
  const [activeMedia, setActiveMedia] = useState<MediaDocument | null>(null);

  useEffect(() => {
    // Initialize AOS for scroll animations
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,
        once: true,
        easing: 'ease-out',
      });
    }
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('sajid-portfolio-theme', theme);
    } catch {
      // Theme still works for the current session when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.hash || window.location.pathname;
      const page = parsePageFromPath(path);
      if (window.location.hash.startsWith('#/')) {
        window.history.replaceState(null, '', getPathForPage(page));
      }
      setCurrentPage(page);
    };
    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const pageMeta = PAGE_DEFINITIONS.find((p) => p.id === currentPage);
    document.title =
      currentPage === 'home'
        ? 'Sajid Aman — Academic Portfolio'
        : `${pageMeta?.label ?? (currentPage === 'news' ? 'News' : 'Portfolio')} · Sajid Aman`;
  }, [currentPage]);

  const navigateTo = (page: PageId) => {
    const targetPath = getPathForPage(page);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-black text-[#F5F5F7]">
      <div className="portfolio-a11y-content flex min-h-screen flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
        onOpenPdf={() => setActivePdf({ title: 'Resume', url: '/resume.pdf' })}
      />

      <main className="flex-1" data-page={currentPage} data-aos="fade-up">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
          />
        )}
        {currentPage === 'news' && <NewsPage />}
        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === 'experience' && <ExperiencePage />}
        {currentPage === 'awards' && <AwardsPage />}
        {currentPage === 'publication' && <PublicationPage />}
        {currentPage === 'archive' && (
          <ArchivePage onSelectArchive={setSelectedArchive} />
        )}
        {currentPage === 'projects' && (
          <ProjectsPage onSelectProject={setSelectedProject} />
        )}
        {currentPage === 'fun' && (
          <FunPage
            onSelectPhoto={(photo) =>
              setActiveMedia({
                type: 'image',
                title: photo.title,
                url: photo.image,
                alt: photo.alt,
                description: `${photo.location} · ${photo.year}`,
              })
            }
            onSelectVideo={() =>
              setActiveMedia({
                type: 'video',
                title: 'Space video',
                url: '/space.mp4',
                description: 'Portfolio video',
              })
            }
          />
        )}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ArchiveDetailModal
        item={selectedArchive}
        onClose={() => setSelectedArchive(null)}
      />
      </div>
      <AccessibilityControls theme={theme} onSetTheme={setTheme} />
      <PdfViewer
        document={activePdf}
        theme={theme}
        onSetTheme={setTheme}
        onClose={() => setActivePdf(null)}
      />
      <MediaViewer
        media={activeMedia}
        theme={theme}
        onSetTheme={setTheme}
        onClose={() => setActiveMedia(null)}
      />
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeOverviewSection } from './components/HomeOverviewSection';
import { CurriculumSection } from './components/CurriculumSection';
import { CertificationSection } from './components/CertificationSection';
import { TuitionSection } from './components/TuitionSection';
import { PoliciesSection } from './components/PoliciesSection';
import { GallerySection } from './components/GallerySection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { PageNavigation } from './components/PageNavigation';
import { Footer } from './components/Footer';
import { NAV_ITEMS } from './data/schoolData';

const VALID_PAGE_IDS = new Set(NAV_ITEMS.map((item) => item.id));

function getPageIdFromHash(): string {
  const rawHash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '').trim();
  if (!rawHash) {
    return 'home';
  }
  return VALID_PAGE_IDS.has(rawHash) ? rawHash : 'home';
}

function getHashForPage(pageId: string): string {
  return pageId === 'home' ? '#/' : `#/${pageId}`;
}

export default function App() {
  const [activePage, setActivePage] = useState<string>(() => getPageIdFromHash());
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  const navigateToPage = useCallback((pageId: string) => {
    const targetPage = VALID_PAGE_IDS.has(pageId) ? pageId : 'home';
    const targetHash = getHashForPage(targetPage);

    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActivePage(targetPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageIdFromHash();
      setActivePage(nextPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const currentItem = NAV_ITEMS.find((item) => item.id === activePage);
    if (activePage === 'home' || !currentItem) {
      document.title = 'Swaranjali Music School | Carnatic Vocal Lessons for Kids & Adults';
    } else {
      document.title = `${currentItem.label} | Swaranjali Music School`;
    }
  }, [activePage]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'curriculum':
        return <CurriculumSection />;
      case 'certification':
        return <CertificationSection />;
      case 'tuition':
        return <TuitionSection />;
      case 'policies':
        return <PoliciesSection />;
      case 'gallery':
        return <GallerySection />;
      case 'blog':
        return <BlogSection />;
      case 'contact':
        return <ContactSection onNavigate={navigateToPage} />;
      case 'home':
      default:
        return (
          <>
            <HeroSection onNavigate={navigateToPage} />
            <HomeOverviewSection onNavigate={navigateToPage} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBE8] text-[#333333] overflow-x-clip">
      <Header activePage={activePage} onNavigate={navigateToPage} />

      <main className="flex-1">
        {renderCurrentPage()}
        {activePage !== 'home' && (
          <PageNavigation currentPageId={activePage} onNavigate={navigateToPage} />
        )}
      </main>

      <Footer activePage={activePage} onNavigate={navigateToPage} />

      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-[#6D0863] text-white shadow-lg border border-[#FDD71A]/60 hover:bg-[#57064f] transition-transform duration-150 hover:-translate-y-0.5 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDD71A]"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

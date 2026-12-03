import React, { useCallback, useEffect, useState } from 'react';
import { LightboxImage } from './types/content';
import { useSettings } from './context/SettingsContext';
import { PRESENTATION_SLIDES } from './i18n/uiStrings';
import { SEARCH_INDEX } from './data/searchIndex';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Chapter1Section } from './components/Chapter1Section';
import { Chapter2Section } from './components/Chapter2Section';
import { Chapter3Section } from './components/Chapter3Section';
import { SimulatorSection } from './components/SimulatorSection';
import { GalleryAndCodeSection } from './components/GalleryAndCodeSection';
import { BibliographySection } from './components/BibliographySection';
import { SearchModal } from './components/SearchModal';
import { LightboxModal } from './components/LightboxModal';
import { PresentationBar } from './components/PresentationBar';
import { SettingsDrawer } from './components/SettingsDrawer';
import { Footer } from './components/Footer';

const OBSERVED_SECTION_IDS = [
  'overview',
  'chapter-1',
  'chapter-2',
  'chapter-3',
  'simulator',
  'gallery-code',
  'references',
] as const;

function resolveParentNavSection(sectionId: string): string {
  if (sectionId.startsWith('ch1-')) return 'chapter-1';
  if (sectionId.startsWith('ch2-')) return 'chapter-2';
  if (sectionId.startsWith('chapter-3')) return 'chapter-3';
  return sectionId;
}

export const App: React.FC = () => {
  const { settings } = useSettings();
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [isPresenting, setIsPresenting] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  // Scroll-spy observer for active Navbar highlight
  useEffect(() => {
    const elements = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -62% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for SearchModal
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSettingsOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Smooth scroll + highlight jump helper (respects Reduce Motion setting)
  const handleNavigate = useCallback(
    (sectionId: string, highlight = false) => {
      let target = document.getElementById(sectionId);
      if (!target) {
        const parentId = resolveParentNavSection(sectionId);
        target = document.getElementById(parentId);
      }
      if (!target) return;

      target.scrollIntoView({
        behavior: settings.reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      setActiveSection(resolveParentNavSection(sectionId));

      if (highlight && !settings.reduceMotion) {
        target.classList.remove('eco-jump-highlight');
        void target.offsetWidth;
        target.classList.add('eco-jump-highlight');
        window.setTimeout(() => {
          target?.classList.remove('eco-jump-highlight');
        }, 1700);
      }
    },
    [settings.reduceMotion]
  );

  const handleOpenLightbox = useCallback((image: LightboxImage) => {
    setLightboxImage(image);
  }, []);

  const handleChangeSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(nextIndex, PRESENTATION_SLIDES.length - 1));
      setSlideIndex(clamped);
      const slide = PRESENTATION_SLIDES[clamped];
      if (slide) {
        handleNavigate(slide.sectionId, true);
      }
    },
    [handleNavigate]
  );

  const handleTogglePresent = useCallback(() => {
    setIsPresenting((prev) => {
      const next = !prev;
      if (next) {
        const slide = PRESENTATION_SLIDES[slideIndex] ?? PRESENTATION_SLIDES[0];
        if (slide) {
          window.setTimeout(() => handleNavigate(slide.sectionId, false), 60);
        }
      }
      return next;
    });
  }, [slideIndex, handleNavigate]);

  const handleStartPresentation = useCallback(() => {
    setSlideIndex(0);
    setIsPresenting(true);
    handleNavigate(PRESENTATION_SLIDES[0].sectionId, false);
  }, [handleNavigate]);

  return (
    <div className="min-h-screen bg-[var(--color-eco-canvas)] text-[var(--color-eco-ink)] transition-colors duration-200">
      <Navbar
        activeSection={activeSection}
        onNavigate={(id) => handleNavigate(id, false)}
        onOpenSearch={() => {
          setSettingsOpen(false);
          setSearchOpen(true);
        }}
        onOpenSettings={() => {
          setSearchOpen(false);
          setSettingsOpen(true);
        }}
        isPresenting={isPresenting}
        onTogglePresent={handleTogglePresent}
      />

      <HeroSection
        onOpenLightbox={handleOpenLightbox}
        onNavigate={(id) => handleNavigate(id, false)}
        onStartPresentation={handleStartPresentation}
      />

      <main className="mx-auto max-w-7xl space-y-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <Chapter1Section onOpenLightbox={handleOpenLightbox} />
        <Chapter2Section onOpenLightbox={handleOpenLightbox} />
        <Chapter3Section onOpenLightbox={handleOpenLightbox} />
        <SimulatorSection />
        <GalleryAndCodeSection onOpenLightbox={handleOpenLightbox} />
        <BibliographySection />
      </main>

      <Footer onNavigate={(id) => handleNavigate(id, false)} />

      <PresentationBar
        isOpen={isPresenting}
        slides={PRESENTATION_SLIDES}
        currentIndex={slideIndex}
        onChangeSlide={handleChangeSlide}
        onClose={() => setIsPresenting(false)}
        keyboardDisabled={searchOpen || settingsOpen || lightboxImage !== null}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        items={SEARCH_INDEX}
        onSelectSection={(sectionId) => handleNavigate(sectionId, true)}
      />

      <SettingsDrawer
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />

      <LightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
};

export default App;

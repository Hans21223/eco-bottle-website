import React, { useEffect, useState } from 'react';
import {
  Menu,
  Moon,
  Presentation,
  Recycle,
  Search,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import { Lang } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { NAV_ITEMS, UI_STRINGS } from '../i18n/uiStrings';

export interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  isPresenting: boolean;
  onTogglePresent: () => void;
}

const LANG_OPTIONS: { code: Lang; label: string; aria: string }[] = [
  { code: 'th', label: 'ไทย', aria: 'ภาษาไทย' },
  { code: 'en', label: 'EN', aria: 'English' },
  { code: 'jp', label: '日本語', aria: '日本語' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenSettings,
  isPresenting,
  onTogglePresent,
}) => {
  const { lang, setLang, t } = useLanguage();
  const { settings, resolvedTheme, toggleTheme } = useSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;
      setScrollProgress(pct);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  const isDark = resolvedTheme === 'dark';

  return (
    <nav
      aria-label="Primary Navigation"
      className={`no-print sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 dark:bg-[#0B1714]/95 backdrop-blur-md border-b border-[#DDE9E3] dark:border-[#1F3B32] shadow-[0_4px_20px_-10px_rgba(11,79,58,0.16)] dark:shadow-[0_4px_24px_-10px_rgba(0,0,0,0.65)]'
          : 'bg-white/88 dark:bg-[#0B1714]/88 backdrop-blur-md border-b border-[#DDE9E3]/80 dark:border-[#1F3B32]/85'
      }`}
    >
      <div className="mx-auto max-w-7xl px-2.5 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-1.5 sm:gap-3">
          {/* Brand Mark — truncates gracefully on narrow mobile (< sm) to guarantee 0px overflow */}
          <button
            type="button"
            onClick={() => handleLinkClick('overview')}
            className="group flex min-w-0 flex-1 sm:flex-initial sm:shrink-0 items-center gap-2 sm:gap-2.5 text-left focus-visible:rounded-lg"
          >
            <span className="relative flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B4F3A] dark:bg-[#12382B] text-white shadow-sm ring-1 ring-transparent dark:ring-[#34D399]/30 transition-transform duration-200 group-hover:scale-105">
              <Recycle className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-[#10B981] dark:text-[#34D399]" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#0B1714] bg-[#EAB308] dark:bg-[#FBBF24]" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[13px] sm:text-sm font-extrabold tracking-tight text-[#0B4F3A] dark:text-[#ECFDF5] leading-tight">
                {t(UI_STRINGS.brand.name)}
              </span>
              <span className="truncate text-[10px] sm:text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8] leading-tight">
                {t(UI_STRINGS.brand.tagline)}
              </span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex shrink-0 items-center gap-0.5 rounded-full border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/90 dark:bg-[#11231D]/90 px-1.5 py-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeSection === item.sectionId ||
                (item.sectionId === 'chapter-3' && activeSection.startsWith('chapter-3'));

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.sectionId)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? 'eco-accent-btn shadow-xs'
                      : 'text-[#475569] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#183028] hover:text-[#0B4F3A] dark:hover:text-[#34D399]'
                  }`}
                >
                  <span className="hidden 2xl:inline">{t(item.label)}</span>
                  <span className="2xl:hidden">{t(item.shortLabel ?? item.label)}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action Controls — strictly single-line across TH / EN / JP on 1440px & 390px */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            {/* Search Trigger (sm+ on top bar; mobile drawer holds full-width search button) */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t(UI_STRINGS.navbar.searchAria)}
              title={t(UI_STRINGS.navbar.searchPlaceholder)}
              className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-2.5 py-1.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1] transition-colors hover:border-[#10B981] dark:hover:border-[#34D399] hover:bg-white dark:hover:bg-[#1A332B] hover:text-[#0B4F3A] dark:hover:text-[#ECFDF5]"
            >
              <Search className="h-4 w-4 shrink-0 text-[#0B4F3A] dark:text-[#34D399]" />
              <span className="hidden 2xl:inline max-w-[92px] truncate">
                {t(UI_STRINGS.navbar.searchPlaceholder)}
              </span>
              <kbd className="hidden xl:inline-flex shrink-0 whitespace-nowrap items-center rounded-md border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                Ctrl K
              </kbd>
            </button>

            {/* Presentation Mode Toggle (sm+, text on xl+) */}
            <button
              type="button"
              onClick={onTogglePresent}
              aria-pressed={isPresenting}
              title={
                isPresenting
                  ? t(UI_STRINGS.navbar.presentationActive)
                  : t(UI_STRINGS.navbar.presentationOn)
              }
              className={`hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border px-2 xl:px-2.5 py-1.5 text-xs font-semibold transition-all ${
                isPresenting
                  ? 'border-[#EAB308] dark:border-[#FBBF24] bg-[#FEF9C3] dark:bg-[#FBBF24]/20 text-[#854D0E] dark:text-[#FDE68A] shadow-xs'
                  : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] text-[#0B4F3A] dark:text-[#ECFDF5] hover:border-[#0B4F3A]/40 dark:hover:border-[#34D399]/60 hover:bg-[#EBF6F1] dark:hover:bg-[#1A332B]'
              }`}
            >
              <Presentation className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xl:inline whitespace-nowrap">
                {isPresenting
                  ? t(UI_STRINGS.navbar.presentationActive)
                  : t(UI_STRINGS.navbar.presentationOn)}
              </span>
            </button>

            {/* 1-Click Dark / Light Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? t(UI_STRINGS.navbar.switchToLight) : t(UI_STRINGS.navbar.switchToDark)
              }
              title={
                isDark ? t(UI_STRINGS.navbar.switchToLight) : t(UI_STRINGS.navbar.switchToDark)
              }
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] p-1.5 sm:p-2 text-[#0B4F3A] dark:text-[#FBBF24] transition-colors hover:border-[#10B981] dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#1A332B]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Settings Drawer Trigger */}
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={t(UI_STRINGS.navbar.openSettings)}
              title={t(UI_STRINGS.navbar.openSettings)}
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] p-1.5 sm:p-2 text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:border-[#10B981] dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#1A332B]"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>

            {/* TH / EN / JP Segmented Language Switcher */}
            <div
              role="group"
              aria-label={t(UI_STRINGS.navbar.languageLabel)}
              className="inline-flex shrink-0 items-center rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-0.5"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    aria-label={opt.aria}
                    aria-pressed={active}
                    className={`shrink-0 whitespace-nowrap rounded-lg px-1.5 sm:px-2 py-1 text-[10px] sm:text-[11px] font-bold transition-all ${
                      active
                        ? 'eco-accent-btn shadow-xs'
                        : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0B4F3A] dark:hover:text-[#ECFDF5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? t(UI_STRINGS.navbar.closeMenu) : t(UI_STRINGS.navbar.openMenu)
              }
              className="inline-flex shrink-0 lg:hidden items-center justify-center rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] p-1.5 sm:p-2 text-[#0B4F3A] dark:text-[#ECFDF5] hover:bg-[#EBF6F1] dark:hover:bg-[#1A332B]"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Top Reading Progress Hairline */}
      {settings.showReadingProgress && (
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-[#DDE9E3]/50 dark:bg-[#1F3B32]/60 overflow-hidden"
        >
          <div
            className="h-full transition-[width] duration-150 ease-out"
            style={{
              width: `${scrollProgress}%`,
              background: 'linear-gradient(90deg, var(--eco-progress-from), var(--eco-progress-to))',
            }}
          />
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-4 pb-5 pt-3 shadow-lg">
          <div className="grid grid-cols-1 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeSection === item.sectionId ||
                (item.sectionId === 'chapter-3' && activeSection.startsWith('chapter-3'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.sectionId)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'eco-accent-btn'
                      : 'text-[#0F172A] dark:text-[#ECFDF5] hover:bg-[#EBF6F1] dark:hover:bg-[#142721] hover:text-[#0B4F3A] dark:hover:text-[#34D399]'
                  }`}
                >
                  <span>{t(item.label)}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? 'bg-[#EAB308]' : 'bg-[#DDE9E3] dark:bg-[#1F3B32]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#DDE9E3] dark:border-[#1F3B32] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onTogglePresent();
              }}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold whitespace-nowrap ${
                isPresenting
                  ? 'border-[#EAB308] bg-[#FEF9C3] dark:bg-[#FBBF24]/20 text-[#854D0E] dark:text-[#FDE68A]'
                  : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#0B4F3A] dark:text-[#ECFDF5]'
              }`}
            >
              <Presentation className="h-4 w-4 shrink-0" />
              <span>
                {isPresenting
                  ? t(UI_STRINGS.navbar.presentationActive)
                  : t(UI_STRINGS.navbar.presentationOn)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSearch();
              }}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-3 py-2.5 text-xs font-bold text-[#0B4F3A] dark:text-[#ECFDF5] whitespace-nowrap"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span>{t(UI_STRINGS.navbar.searchPlaceholder)}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

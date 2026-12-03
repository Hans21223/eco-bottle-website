import React, { useEffect, useState } from 'react';
import { Menu, Presentation, Recycle, Search, X } from 'lucide-react';
import { Lang } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { NAV_ITEMS, UI_STRINGS } from '../i18n/uiStrings';

export interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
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
  isPresenting,
  onTogglePresent,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <nav
      aria-label="Primary Navigation"
      className={`no-print sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DDE9E3] shadow-[0_4px_20px_-10px_rgba(11,79,58,0.16)]'
          : 'bg-white/85 backdrop-blur-md border-b border-[#DDE9E3]/80'
      }`}
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-3">
          {/* Brand Mark — truncates gracefully on narrow mobile (< sm) to prevent horizontal overflow */}
          <button
            type="button"
            onClick={() => handleLinkClick('overview')}
            className="group flex min-w-0 flex-1 sm:flex-initial sm:shrink-0 items-center gap-2 sm:gap-2.5 text-left focus-visible:rounded-lg"
          >
            <span className="relative flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B4F3A] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Recycle className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-[#10B981]" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#EAB308]" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[13px] sm:text-sm font-extrabold tracking-tight text-[#0B4F3A] leading-tight">
                {t(UI_STRINGS.brand.name)}
              </span>
              <span className="truncate text-[10px] sm:text-[11px] font-medium text-[#64748B] leading-tight">
                {t(UI_STRINGS.brand.tagline)}
              </span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex shrink-0 items-center gap-0.5 rounded-full border border-[#DDE9E3] bg-[#F7FAF8]/90 px-1.5 py-1">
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
                      ? 'bg-[#0B4F3A] text-white shadow-xs'
                      : 'text-[#475569] hover:bg-white hover:text-[#0B4F3A]'
                  }`}
                >
                  <span className="hidden 2xl:inline">{t(item.label)}</span>
                  <span className="2xl:hidden">{t(item.shortLabel ?? item.label)}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action Controls — strictly single-line across all languages */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t(UI_STRINGS.navbar.searchAria)}
              title={t(UI_STRINGS.navbar.searchPlaceholder)}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] p-2 sm:px-2.5 sm:py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#10B981] hover:bg-white hover:text-[#0B4F3A]"
            >
              <Search className="h-4 w-4 shrink-0 text-[#0B4F3A]" />
              <span className="hidden 2xl:inline max-w-[100px] truncate">
                {t(UI_STRINGS.navbar.searchPlaceholder)}
              </span>
              <kbd className="hidden xl:inline-flex shrink-0 whitespace-nowrap items-center rounded-md border border-[#DDE9E3] bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#64748B]">
                Ctrl K
              </kbd>
            </button>

            {/* Presentation Mode Toggle */}
            <button
              type="button"
              onClick={onTogglePresent}
              aria-pressed={isPresenting}
              className={`hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border px-2.5 lg:px-3 py-1.5 text-xs font-semibold transition-all ${
                isPresenting
                  ? 'border-[#EAB308] bg-[#FEF9C3] text-[#854D0E] shadow-xs'
                  : 'border-[#DDE9E3] bg-white text-[#0B4F3A] hover:border-[#0B4F3A]/40 hover:bg-[#EBF6F1]'
              }`}
            >
              <Presentation className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap">
                {isPresenting
                  ? t(UI_STRINGS.navbar.presentationActive)
                  : t(UI_STRINGS.navbar.presentationOn)}
              </span>
            </button>

            {/* TH / EN / JP Segmented Language Switcher */}
            <div
              role="group"
              aria-label={t(UI_STRINGS.navbar.languageLabel)}
              className="inline-flex shrink-0 items-center rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] p-0.5"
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
                    className={`shrink-0 whitespace-nowrap rounded-lg px-1.5 sm:px-2 py-1 text-[11px] font-bold transition-all ${
                      active
                        ? 'bg-[#0B4F3A] text-white shadow-xs'
                        : 'text-[#475569] hover:text-[#0B4F3A]'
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
              className="inline-flex shrink-0 lg:hidden items-center justify-center rounded-xl border border-[#DDE9E3] bg-white p-1.5 sm:p-2 text-[#0B4F3A] hover:bg-[#EBF6F1]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DDE9E3] bg-white px-4 pb-5 pt-3 shadow-lg">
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
                      ? 'bg-[#0B4F3A] text-white'
                      : 'text-[#0F172A] hover:bg-[#EBF6F1] hover:text-[#0B4F3A]'
                  }`}
                >
                  <span>{t(item.label)}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? 'bg-[#EAB308]' : 'bg-[#DDE9E3]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-2 border-t border-[#DDE9E3] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onTogglePresent();
              }}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold whitespace-nowrap ${
                isPresenting
                  ? 'border-[#EAB308] bg-[#FEF9C3] text-[#854D0E]'
                  : 'border-[#DDE9E3] bg-[#F7FAF8] text-[#0B4F3A]'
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
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] px-3 py-2.5 text-xs font-bold text-[#0B4F3A] whitespace-nowrap"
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

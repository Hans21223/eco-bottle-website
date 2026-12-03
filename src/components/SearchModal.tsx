import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react';
import { SearchItem } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiStrings';

export interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: SearchItem[];
  onSelectSection: (sectionId: string, item?: SearchItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  items,
  onSelectSection,
}) => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Build stable list of unique categories keyed by English category label
  const categories = useMemo(() => {
    const map = new Map<string, SearchItem['category']>();
    for (const item of items) {
      const key = item.category.en;
      if (!map.has(key)) {
        map.set(key, item.category);
      }
    }
    return Array.from(map.entries()).map(([key, label]) => ({ key, label }));
  }, [items]);

  // Match TH, EN, JP text + keywords simultaneously
  const filteredItems = useMemo(() => {
    const tokens = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return items.filter((item) => {
      if (selectedCategory !== 'ALL' && item.category.en !== selectedCategory) {
        return false;
      }
      if (tokens.length === 0) return true;

      const haystack = [
        item.title.th,
        item.title.en,
        item.title.jp,
        item.snippet.th,
        item.snippet.en,
        item.snippet.jp,
        item.category.th,
        item.category.en,
        item.category.jp,
        item.sectionId,
        ...(item.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });
  }, [items, query, selectedCategory]);

  // Focus input & lock body scroll when open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Reset highlighted index whenever filter changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query, selectedCategory, isOpen]);

  // Keep active row scrolled into view during arrow navigation
  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const el = listRef.current.querySelector<HTMLElement>(`[data-result-index="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, isOpen]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length === 0 ? 0 : (prev + 1) % filteredItems.length
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length === 0
            ? 0
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
        return;
      }
      if (e.key === 'Enter' && filteredItems[activeIndex]) {
        e.preventDefault();
        const chosen = filteredItems[activeIndex];
        onClose();
        onSelectSection(chosen.sectionId, chosen);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, activeIndex, onClose, onSelectSection]);

  if (!isOpen) return null;

  return (
    <div
      data-modal-overlay
      role="dialog"
      aria-modal="true"
      aria-label={t(UI_STRINGS.search.title)}
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-[#071A14]/60 p-4 pt-[8vh] backdrop-blur-xs sm:p-6 sm:pt-[10vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#DDE9E3] bg-white shadow-[0_24px_60px_-15px_rgba(11,79,58,0.35)]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#DDE9E3] px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-[#0B4F3A]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_STRINGS.search.placeholder)}
            className="w-full bg-transparent text-sm sm:text-base font-medium text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-[#64748B] hover:bg-[#F7FAF8] hover:text-[#0F172A]"
            >
              {t(UI_STRINGS.search.clear)}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_STRINGS.lightbox.close)}
            className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F7FAF8] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Pills */}
        {categories.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#DDE9E3]/70 bg-[#F7FAF8] px-4 py-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                selectedCategory === 'ALL'
                  ? 'bg-[#0B4F3A] text-white'
                  : 'bg-white text-[#475569] border border-[#DDE9E3] hover:border-[#10B981]'
              }`}
            >
              {t(UI_STRINGS.search.allCategories)} ({items.length})
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    active
                      ? 'bg-[#0B4F3A] text-white'
                      : 'bg-white text-[#475569] border border-[#DDE9E3] hover:border-[#10B981]'
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>
        )}

        {/* Results Feed */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-2.5">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF6F1] text-[#0B4F3A]">
                <Search className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-[#0F172A]">
                {t(UI_STRINGS.search.noResultsTitle)}
              </p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-[#64748B]">
                {t(UI_STRINGS.search.noResultsSub)}
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-result-index={idx}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      onClose();
                      onSelectSection(item.sectionId, item);
                    }}
                    className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                      isActive
                        ? 'border-[#10B981] bg-[#EBF6F1]/80 shadow-2xs'
                        : 'border-transparent bg-white hover:bg-[#F7FAF8]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-[#0B4F3A]/10 px-2 py-0.5 text-[10px] font-bold text-[#0B4F3A]">
                          {t(item.category)}
                        </span>
                        <span className="font-mono text-[10px] text-[#64748B]">
                          #{item.sectionId}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#0F172A] leading-snug">
                        {t(item.title)}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                        {t(item.snippet)}
                      </p>
                    </div>
                    <ArrowRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                        isActive ? 'translate-x-0.5 text-[#0B4F3A]' : 'text-[#94A3B8]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE9E3] bg-[#F7FAF8] px-4 py-2.5 text-[11px] font-medium text-[#64748B]">
          <span>
            {t(UI_STRINGS.search.resultsLabel)}:{' '}
            <strong className="font-mono text-[#0B4F3A]">{filteredItems.length}</strong>
          </span>
          <div className="hidden sm:flex items-center gap-3">
            <span>{t(UI_STRINGS.search.navHint)}</span>
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" />
              {t(UI_STRINGS.search.jumpHint)}
            </span>
            <span>{t(UI_STRINGS.search.escHint)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

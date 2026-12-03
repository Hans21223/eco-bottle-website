import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Presentation,
  Sparkles,
  X,
} from 'lucide-react';
import { PresentationSlide } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiStrings';

export interface PresentationBarProps {
  isOpen: boolean;
  slides: PresentationSlide[];
  currentIndex: number;
  onChangeSlide: (nextIndex: number) => void;
  onClose: () => void;
  keyboardDisabled?: boolean;
}

export const PresentationBar: React.FC<PresentationBarProps> = ({
  isOpen,
  slides,
  currentIndex,
  onChangeSlide,
  onClose,
  keyboardDisabled = false,
}) => {
  const { t } = useLanguage();
  const [notesExpanded, setNotesExpanded] = useState(true);

  const safeIndex = Math.max(0, Math.min(currentIndex, slides.length - 1));
  const activeSlide = slides[safeIndex];
  const progressPct = slides.length > 0 ? ((safeIndex + 1) / slides.length) * 100 : 0;

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('presentation-active');
    } else {
      document.body.classList.remove('presentation-active');
    }
    return () => document.body.classList.remove('presentation-active');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || keyboardDisabled || slides.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (safeIndex < slides.length - 1) {
          onChangeSlide(safeIndex + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (safeIndex > 0) {
          onChangeSlide(safeIndex - 1);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, keyboardDisabled, safeIndex, slides.length, onChangeSlide, onClose]);

  if (!isOpen || !activeSlide) return null;

  return (
    <aside
      data-presentation-bar
      aria-label={t(UI_STRINGS.presentation.modeTitle)}
      className="no-print fixed inset-x-0 bottom-3 z-40 mx-auto w-[calc(100%-1.5rem)] max-w-4xl"
    >
      {/* Collapsible Presenter Talking Points Panel */}
      {notesExpanded && (
        <div className="mb-2 rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-white/96 dark:bg-[#0E1C18]/96 p-4 shadow-[0_14px_38px_-12px_rgba(11,79,58,0.28)] dark:shadow-[0_16px_42px_-12px_rgba(0,0,0,0.75)] backdrop-blur-md">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
              <Sparkles className="h-3.5 w-3.5 text-[#EAB308] dark:text-[#FBBF24]" />
              <span>{t(UI_STRINGS.presentation.showNotes)}</span>
            </div>
            <span className="hidden sm:inline text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              {t(UI_STRINGS.presentation.keyHint)}
            </span>
          </div>

          <ul className="space-y-1.5">
            {activeSlide.talkingPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-[#0F172A] dark:text-[#ECFDF5]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981] dark:bg-[#34D399]" />
                <span>{t(point)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Main Docked Presentation Control HUD */}
      <div className="overflow-hidden rounded-2xl border border-[#10B981]/35 dark:border-[#34D399]/40 bg-[#0B4F3A] dark:bg-[#0D2A21] text-white shadow-[0_20px_50px_-12px_rgba(11,79,58,0.45)] dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.85)]">
        {/* Top Progress Hairline */}
        <div className="h-1 w-full bg-white/15">
          <div
            className="h-full bg-[#EAB308] dark:bg-[#FBBF24] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          {/* Slide Identity */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#EAB308] dark:text-[#FBBF24]">
              <Presentation className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-200">
                <span className="font-mono">
                  {t(UI_STRINGS.presentation.slideLabel)} {safeIndex + 1} / {slides.length}
                </span>
                <span className="hidden md:inline text-white/40">•</span>
                <span className="hidden md:inline font-mono text-white/75">
                  #{activeSlide.sectionId}
                </span>
              </div>
              <div className="truncate text-xs sm:text-sm font-bold text-white">
                {t(activeSlide.title)}
              </div>
            </div>
          </div>

          {/* Slide Stepper Dots (Desktop) */}
          <div className="hidden md:flex items-center gap-1.5">
            {slides.map((slide, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => onChangeSlide(idx)}
                  title={t(slide.title)}
                  aria-label={`${t(UI_STRINGS.presentation.slideLabel)} ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    active ? 'w-6 bg-[#EAB308]' : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setNotesExpanded((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              {notesExpanded ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {notesExpanded
                  ? t(UI_STRINGS.presentation.hideNotes)
                  : t(UI_STRINGS.presentation.showNotes)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangeSlide(Math.max(0, safeIndex - 1))}
              disabled={safeIndex === 0}
              aria-label={t(UI_STRINGS.presentation.prev)}
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onChangeSlide(Math.min(slides.length - 1, safeIndex + 1))}
              disabled={safeIndex === slides.length - 1}
              aria-label={t(UI_STRINGS.presentation.next)}
              className="inline-flex items-center gap-1 rounded-xl bg-[#10B981] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="hidden sm:inline">{t(UI_STRINGS.presentation.next)}</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={t(UI_STRINGS.presentation.exit)}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-500/80"
            >
              <X className="h-4 w-4" />
              <span className="hidden sm:inline">{t(UI_STRINGS.presentation.exit)}</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

import React, { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { LocalizedText } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiStrings';

export interface SectionHeaderProps {
  id: string;
  chapterLabel: LocalizedText;
  numberBadge?: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  accent?: 'emerald' | 'amber' | 'line' | 'slate';
  className?: string;
}

const ACCENT_STYLES: Record<
  NonNullable<SectionHeaderProps['accent']>,
  { pillClass: string; badgeClass: string; barClass: string }
> = {
  emerald: {
    pillClass: 'eco-accent-pill',
    badgeClass: 'eco-accent-btn',
    barClass: 'eco-accent-bar',
  },
  amber: {
    pillClass:
      'bg-[#FEF9C3] dark:bg-[#FBBF24]/15 text-[#854D0E] dark:text-[#FDE68A] border-[#FDE047] dark:border-[#FBBF24]/40',
    badgeClass: 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]',
    barClass: 'bg-gradient-to-r from-[#EAB308] via-[#10B981] to-transparent',
  },
  line: {
    pillClass:
      'bg-[#E8FAEE] dark:bg-[#06C755]/15 text-[#057A34] dark:text-[#4ADE80] border-[#9AE6B4] dark:border-[#06C755]/40',
    badgeClass: 'bg-[#06C755] text-white',
    barClass: 'bg-gradient-to-r from-[#06C755] via-[#10B981] to-transparent',
  },
  slate: {
    pillClass:
      'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
    badgeClass: 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900',
    barClass: 'bg-gradient-to-r from-slate-700 dark:from-slate-300 via-slate-400 to-transparent',
  },
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  id,
  chapterLabel,
  numberBadge,
  title,
  subtitle,
  accent = 'emerald',
  className = '',
}) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const style = ACCENT_STYLES[accent];

  const handleCopyAnchor = async () => {
    try {
      const url = new URL(window.location.href);
      url.hash = id;
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.hash = id;
    }
  };

  return (
    <header className={`mb-8 sm:mb-10 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${style.pillClass}`}
        >
          {numberBadge && (
            <span
              className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${style.badgeClass}`}
            >
              {numberBadge}
            </span>
          )}
          <span>{t(chapterLabel)}</span>
        </div>

        <button
          type="button"
          onClick={handleCopyAnchor}
          className="no-print inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8] transition-colors hover:border-[#DDE9E3] dark:hover:border-[#1F3B32] hover:bg-white dark:hover:bg-[#142721] hover:text-[#0B4F3A] dark:hover:text-[#34D399]"
          title={t(UI_STRINGS.sectionHeader.copyLink)}
          aria-label={t(UI_STRINGS.sectionHeader.copyLink)}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
              <span className="text-[#0B4F3A] dark:text-[#34D399]">
                {t(UI_STRINGS.sectionHeader.copied)}
              </span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline font-mono">#{id}</span>
            </>
          )}
        </button>
      </div>

      <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5] leading-tight">
        {t(title)}
      </h2>

      {subtitle && (
        <p className="mt-3 max-w-3xl text-base sm:text-[1.0625rem] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
          {t(subtitle)}
        </p>
      )}

      <div className={`mt-5 h-[2px] w-full max-w-md rounded-full ${style.barClass} opacity-80`} />
    </header>
  );
};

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
  { pillBg: string; pillText: string; pillBorder: string; badgeBg: string; bar: string }
> = {
  emerald: {
    pillBg: 'bg-[#EBF6F1]',
    pillText: 'text-[#0B4F3A]',
    pillBorder: 'border-[#C2D9CE]',
    badgeBg: 'bg-[#0B4F3A] text-white',
    bar: 'from-[#0B4F3A] via-[#10B981] to-transparent',
  },
  amber: {
    pillBg: 'bg-[#FEF9C3]',
    pillText: 'text-[#854D0E]',
    pillBorder: 'border-[#FDE047]',
    badgeBg: 'bg-[#EAB308] text-[#0F172A]',
    bar: 'from-[#EAB308] via-[#10B981] to-transparent',
  },
  line: {
    pillBg: 'bg-[#E8FAEE]',
    pillText: 'text-[#057A34]',
    pillBorder: 'border-[#9AE6B4]',
    badgeBg: 'bg-[#06C755] text-white',
    bar: 'from-[#06C755] via-[#10B981] to-transparent',
  },
  slate: {
    pillBg: 'bg-slate-100',
    pillText: 'text-slate-700',
    pillBorder: 'border-slate-200',
    badgeBg: 'bg-slate-800 text-white',
    bar: 'from-slate-700 via-slate-400 to-transparent',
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
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${style.pillBg} ${style.pillText} ${style.pillBorder}`}
        >
          {numberBadge && (
            <span
              className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${style.badgeBg}`}
            >
              {numberBadge}
            </span>
          )}
          <span>{t(chapterLabel)}</span>
        </div>

        <button
          type="button"
          onClick={handleCopyAnchor}
          className="no-print inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1 text-xs font-medium text-[#64748B] transition-colors hover:border-[#DDE9E3] hover:bg-white hover:text-[#0B4F3A]"
          title={t(UI_STRINGS.sectionHeader.copyLink)}
          aria-label={t(UI_STRINGS.sectionHeader.copyLink)}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#10B981]" />
              <span className="text-[#0B4F3A]">{t(UI_STRINGS.sectionHeader.copied)}</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline font-mono">#{id}</span>
            </>
          )}
        </button>
      </div>

      <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold tracking-tight text-[#0F172A] leading-tight">
        {t(title)}
      </h2>

      {subtitle && (
        <p className="mt-3 max-w-3xl text-base sm:text-[1.0625rem] leading-relaxed text-[#475569]">
          {t(subtitle)}
        </p>
      )}

      <div className={`mt-5 h-[2px] w-full max-w-md rounded-full bg-gradient-to-r ${style.bar} opacity-75`} />
    </header>
  );
};

import React, { useEffect, useState } from 'react';
import { ImageOff, Maximize2 } from 'lucide-react';
import { LightboxImage, LocalizedText } from '../../types/content';
import { useLanguage } from '../../i18n/LanguageContext';
import { getFigurePath } from './figurePaths';

const ZOOM_HINT: LocalizedText = {
  th: 'คลิกเพื่อขยาย',
  en: 'Click to zoom',
  jp: 'クリックで拡大',
};

const IMAGE_UNAVAILABLE: LocalizedText = {
  th: 'ไม่พบภาพประกอบ',
  en: 'Figure preview unavailable',
  jp: '図表を読み込めません',
};

export interface FigureCardProps {
  figureKey: string;
  figureNo: LocalizedText;
  caption: LocalizedText;
  onOpenLightbox: (img: LightboxImage) => void;
  maxHeightClass?: string;
  bgClass?: string;
  compact?: boolean;
  className?: string;
}

export const FigureCard: React.FC<FigureCardProps> = ({
  figureKey,
  figureNo,
  caption,
  onOpenLightbox,
  maxHeightClass = 'max-h-[420px]',
  bgClass = 'bg-[#F8FBFA] dark:bg-[#0A1612]',
  compact = false,
  className = '',
}) => {
  const { t } = useLanguage();
  const [hasError, setHasError] = useState(false);
  const src = getFigurePath(figureKey);
  const figLabel = t(figureNo);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const handleOpen = () => {
    onOpenLightbox({
      src,
      figureNo: figLabel,
      caption,
    });
  };

  return (
    <figure
      className={`group overflow-hidden rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] shadow-2xs transition-all hover:border-[#10B981]/60 dark:hover:border-[#34D399]/60 hover:shadow-md ${className}`}
    >
      <button
        type="button"
        onClick={handleOpen}
        aria-label={`${figLabel}: ${t(caption)} — ${t(ZOOM_HINT)}`}
        className={`relative block w-full cursor-zoom-in overflow-hidden ${bgClass} ${
          compact ? 'p-2.5' : 'p-3 sm:p-4'
        } text-left focus-visible:outline-none`}
      >
        {/* Crisp white figure canvas ensures black-line academic diagrams remain 100% legible in Dark Mode */}
        <div className="flex items-center justify-center rounded-xl bg-white p-2 shadow-2xs ring-1 ring-black/5 dark:ring-white/10">
          {!hasError ? (
            <img
              src={src}
              alt={`${figLabel} — ${t(caption)}`}
              loading="lazy"
              onError={() => setHasError(true)}
              className={`${maxHeightClass} w-auto max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.015]`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center text-[#64748B]">
              <ImageOff className="mb-2 h-8 w-8 text-[#94A3B8]" />
              <span className="text-xs font-semibold">{t(IMAGE_UNAVAILABLE)}</span>
              <span className="mt-1 font-mono text-[11px]">{src}</span>
            </div>
          )}
        </div>

        {/* Top-left Figure Number Badge */}
        <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-white/95 dark:bg-[#0E1C18]/95 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399] shadow-2xs backdrop-blur-xs">
          {figLabel}
        </span>

        {/* Bottom-right Zoom Hint */}
        <span className="no-print absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A]/85 dark:bg-[#07120F]/90 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 shadow-sm backdrop-blur-xs transition-all group-hover:bg-[#0B4F3A] dark:group-hover:bg-[#10B981] dark:group-hover:text-[#052219] group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
          <span>{t(ZOOM_HINT)}</span>
        </span>
      </button>

      <figcaption
        className={`border-t border-[#DDE9E3]/80 dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] ${
          compact ? 'px-3 py-2' : 'px-4 py-2.5'
        } text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]`}
      >
        <span className="font-bold text-[#0B4F3A] dark:text-[#34D399]">{figLabel}:</span>{' '}
        {t(caption)}
      </figcaption>
    </figure>
  );
};

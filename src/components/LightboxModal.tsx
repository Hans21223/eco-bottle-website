import React, { useEffect, useState } from 'react';
import { ImageOff, X, ZoomIn, ZoomOut } from 'lucide-react';
import { LightboxImage } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_STRINGS } from '../i18n/uiStrings';

export interface LightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ image, onClose }) => {
  const { t } = useLanguage();
  const [zoomed, setZoomed] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Reset zoom & error whenever a new image opens
  useEffect(() => {
    setZoomed(false);
    setImgError(false);
  }, [image?.src]);

  // Lock body scroll & listen for Escape / +/- keys
  useEffect(() => {
    if (!image) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === '+' || e.key === '=' || e.key === 'z') {
        setZoomed((z) => !z);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      data-modal-overlay
      role="dialog"
      aria-modal="true"
      aria-label={t(image.caption)}
      className="no-print fixed inset-0 z-50 flex flex-col bg-[#071A14]/90 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Toolbar */}
      <div className="mx-auto mb-3 flex w-full max-w-6xl items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {image.figureNo && (
            <span className="rounded-full border border-[#10B981]/50 bg-[#0B4F3A] px-3 py-1 font-mono text-xs font-bold text-white">
              {image.figureNo}
            </span>
          )}
          <span className="hidden sm:inline text-xs font-medium text-emerald-100/80">
            {t(UI_STRINGS.lightbox.hint)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!imgError && (
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              <span>
                {zoomed ? t(UI_STRINGS.lightbox.zoomOut) : t(UI_STRINGS.lightbox.zoomIn)}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_STRINGS.lightbox.close)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-500/80 hover:border-red-400"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">{t(UI_STRINGS.lightbox.close)}</span>
          </button>
        </div>
      </div>

      {/* Main Zoomable Canvas */}
      <div
        className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center overflow-auto rounded-2xl border border-white/15 bg-white/98 p-3 shadow-2xl sm:p-5"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget && !zoomed) onClose();
        }}
      >
        {!imgError ? (
          <img
            src={image.src}
            alt={t(image.caption)}
            onClick={() => setZoomed((z) => !z)}
            onError={() => setImgError(true)}
            className={`rounded-lg transition-all duration-200 select-none ${
              zoomed
                ? 'w-[155%] max-w-none cursor-zoom-out sm:w-[135%]'
                : 'max-h-[70vh] w-auto max-w-full cursor-zoom-in object-contain'
            }`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center text-[#475569]">
            <ImageOff className="mb-3 h-10 w-10 text-[#94A3B8]" />
            <p className="text-sm font-semibold text-[#0F172A]">{image.src}</p>
          </div>
        )}
      </div>

      {/* Caption Bar */}
      <div className="mx-auto mt-3 w-full max-w-4xl rounded-xl border border-white/15 bg-[#0B4F3A]/90 px-4 py-3 text-center">
        <p className="text-xs sm:text-sm font-medium leading-relaxed text-white">
          {t(image.caption)}
        </p>
      </div>
    </div>
  );
};

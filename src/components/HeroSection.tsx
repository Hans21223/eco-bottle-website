import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BellRing,
  Cpu,
  GraduationCap,
  Maximize2,
  Play,
  Presentation,
  QrCode,
  Recycle,
  Users,
} from 'lucide-react';
import { LightboxImage } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { TEAM_MEMBERS, UI_STRINGS } from '../i18n/uiStrings';

export interface HeroSectionProps {
  onOpenLightbox: (image: LightboxImage) => void;
  onNavigate: (sectionId: string) => void;
  onStartPresentation: () => void;
}

const STAT_VISUALS = [
  {
    icon: Recycle,
    iconBg: 'bg-[#EBF6F1] text-[#0B4F3A]',
    ring: 'border-[#C2D9CE]',
    valueColor: 'text-[#0B4F3A]',
  },
  {
    icon: QrCode,
    iconBg: 'bg-[#E8FAEE] text-[#06C755]',
    ring: 'border-[#B5F0C8]',
    valueColor: 'text-[#057A34]',
  },
  {
    icon: BellRing,
    iconBg: 'bg-[#FEF9C3] text-[#854D0E]',
    ring: 'border-[#FDE047]',
    valueColor: 'text-[#A16207]',
  },
  {
    icon: Users,
    iconBg: 'bg-emerald-50 text-[#059669]',
    ring: 'border-emerald-200',
    valueColor: 'text-[#0B4F3A]',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenLightbox,
  onNavigate,
  onStartPresentation,
}) => {
  const { t } = useLanguage();
  const [photoError, setPhotoError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const exhibitionLightboxImage: LightboxImage = {
    src: 'assets/photos/exhibition-vru.jpg',
    figureNo: 'VRU 2569',
    caption: UI_STRINGS.hero.exhibitionCaption,
  };

  return (
    <section
      id="overview"
      className="bg-eco-hero relative overflow-hidden border-b border-[#DDE9E3]"
    >
      {/* Subtle Botanical Dot Grid */}
      <div
        aria-hidden="true"
        className="bg-eco-grid pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-55 [mask-image:linear-gradient(to_left,black,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Top Academic Institution Banner */}
        <div className="mb-7 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#C2D9CE] bg-white/95 py-1.5 pl-2 pr-4 shadow-2xs">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F7FAF8] ring-1 ring-[#DDE9E3]">
              {!logoError ? (
                <img
                  src="assets/pdf/vru-logo.png"
                  alt="Valaya Alongkorn Rajabhat University Crest"
                  onError={() => setLogoError(true)}
                  className="h-7 w-7 object-contain"
                />
              ) : (
                <GraduationCap className="h-4.5 w-4.5 text-[#0B4F3A]" />
              )}
            </span>
            <span className="text-xs font-bold tracking-wide text-[#0B4F3A]">
              {t(UI_STRINGS.hero.academicPill)}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE047] bg-[#FEF9C3]/80 px-3 py-1.5 text-xs font-semibold text-[#854D0E]">
            <Award className="h-3.5 w-3.5" />
            <span>ESP32-S3 IoT × LINE OA × Circular Economy</span>
          </span>
        </div>

        {/* Main 2-Column Editorial Hero */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Title, Narrative, Team, CTAs */}
          <div className="lg:col-span-7 animate-eco-fade-up">
            <p className="mb-3 text-xs sm:text-sm font-semibold text-[#475569] leading-relaxed">
              {t(UI_STRINGS.hero.university)}
            </p>

            <h1 className="text-balance text-2xl sm:text-4xl lg:text-[2.3rem] xl:text-[2.45rem] font-extrabold tracking-tight leading-[1.22] text-[#0F172A]">
              <span className="block text-[#0B4F3A]">{t(UI_STRINGS.hero.titleLine1)}</span>
              <span className="mt-1.5 block text-[#0F172A]">{t(UI_STRINGS.hero.titleLine2)}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-[1.0625rem] leading-relaxed text-[#475569]">
              {t(UI_STRINGS.hero.subtitle)}
            </p>

            {/* Primary CTA Buttons */}
            <div className="no-print mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('chapter-1')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4F3A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#083D2D] hover:shadow-md active:scale-[0.99]"
              >
                <span>{t(UI_STRINGS.hero.ctaExplore)}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('simulator')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#10B981] bg-[#EBF6F1] px-5 py-3 text-sm font-bold text-[#0B4F3A] transition-all hover:bg-[#10B981] hover:text-white active:scale-[0.99]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{t(UI_STRINGS.hero.ctaSimulator)}</span>
              </button>

              <button
                type="button"
                onClick={onStartPresentation}
                className="inline-flex items-center gap-2 rounded-xl border border-[#DDE9E3] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-all hover:border-[#EAB308] hover:bg-[#FEF9C3]/60 hover:text-[#854D0E]"
              >
                <Presentation className="h-4 w-4 text-[#EAB308]" />
                <span>{t(UI_STRINGS.hero.ctaPresent)}</span>
              </button>
            </div>

            {/* 3 Team Member Academic Badges */}
            <div className="mt-8">
              <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#64748B]">
                {t(UI_STRINGS.hero.teamHeading)}
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {TEAM_MEMBERS.map((member, idx) => (
                  <div
                    key={member.studentId}
                    className="flex items-center gap-2.5 rounded-xl border border-[#DDE9E3] bg-white/95 px-3 py-2.5 shadow-2xs"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF6F1] font-mono text-xs font-bold text-[#0B4F3A]">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#0F172A]">
                        {t(member.name)}
                      </div>
                      <div className="font-mono text-[11px] font-medium text-[#64748B]">
                        {member.studentId}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Featured Exhibition Photo Card */}
          <div className="lg:col-span-5">
            <div className="eco-card group relative overflow-hidden p-2.5">
              <div className="relative overflow-hidden rounded-xl bg-[#0B4F3A]">
                {!photoError ? (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(exhibitionLightboxImage)}
                    className="block w-full text-left focus-visible:outline-none"
                    aria-label={t(UI_STRINGS.hero.exhibitionTapHint)}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBF6F1]">
                      <img
                        src="assets/photos/exhibition-vru.jpg"
                        alt={t(UI_STRINGS.hero.exhibitionCaption)}
                        onError={() => setPhotoError(true)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B4F3A]/75 via-transparent to-black/15" />

                      {/* Top Exhibition Badge */}
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0B4F3A] shadow-sm backdrop-blur-xs">
                        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                        {t(UI_STRINGS.hero.exhibitionBadge)}
                      </span>

                      {/* Bottom Zoom Hint */}
                      <span className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A]/80 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs transition-colors group-hover:bg-[#0B4F3A]">
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>{t(UI_STRINGS.hero.exhibitionTapHint)}</span>
                      </span>
                    </div>
                  </button>
                ) : (
                  /* Graceful Editorial Hardware Fallback if image is unavailable */
                  <div className="flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-[#0B4F3A] via-[#0E5E46] to-[#083D2D] p-6 text-center text-white">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#10B981]/40 bg-white/10">
                      <Cpu className="h-8 w-8 text-[#EAB308]" />
                    </div>
                    <div className="text-base font-bold">
                      {t(UI_STRINGS.hero.exhibitionFallbackTitle)}
                    </div>
                    <div className="mt-1.5 font-mono text-xs text-emerald-200">
                      {t(UI_STRINGS.hero.exhibitionFallbackSub)}
                    </div>
                  </div>
                )}
              </div>

              {/* Photo Editorial Caption */}
              <div className="px-2 pt-3 pb-1">
                <p className="text-xs leading-relaxed text-[#475569]">
                  {t(UI_STRINGS.hero.exhibitionCaption)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Key Impact Stat Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UI_STRINGS.hero.stats.map((stat, index) => {
            const visual = STAT_VISUALS[index] ?? STAT_VISUALS[0];
            const Icon = visual.icon;
            return (
              <div
                key={stat.value}
                className="eco-card eco-card-interactive flex flex-col justify-between p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div
                      className={`font-mono text-2xl sm:text-[1.7rem] font-extrabold tracking-tight ${visual.valueColor}`}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-[#0F172A]">
                      {t(stat.unit)}
                    </div>
                  </div>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${visual.iconBg} ${visual.ring}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-4 border-t border-[#DDE9E3]/70 pt-3">
                  <div className="text-xs font-semibold text-[#0F172A]">{t(stat.label)}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">
                    {t(stat.detail)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

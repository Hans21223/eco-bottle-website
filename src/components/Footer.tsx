import React from 'react';
import { ArrowUp, ExternalLink, Globe, Printer, Recycle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { NAV_ITEMS, TEAM_MEMBERS, UI_STRINGS } from '../i18n/uiStrings';

const GitHubMark: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

export interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { settings } = useSettings();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: settings.reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer
      className="mt-16 border-t-4 bg-white dark:bg-[#0A1612] text-[#0F172A] dark:text-[#ECFDF5] transition-colors"
      style={{ borderTopColor: 'var(--eco-brand)' }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Academic Credit & Team */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B4F3A] dark:bg-[#12382B] text-white ring-1 ring-transparent dark:ring-[#34D399]/30">
                <Recycle className="h-5 w-5 text-[#10B981] dark:text-[#34D399]" />
              </span>
              <div>
                <div className="text-base font-extrabold text-[#0B4F3A] dark:text-[#ECFDF5]">
                  {t(UI_STRINGS.brand.name)}
                </div>
                <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                  {t(UI_STRINGS.brand.tagline)}
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#0B4F3A] dark:text-[#34D399]">
              {t(UI_STRINGS.footer.academicHeading)}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {t(UI_STRINGS.footer.universityLine)}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {t(UI_STRINGS.footer.locationLine)}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {TEAM_MEMBERS.map((m) => (
                <span
                  key={m.studentId}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-2.5 py-1 text-xs text-[#0F172A] dark:text-[#ECFDF5]"
                >
                  <span className="font-semibold">{t(m.name)}</span>
                  <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {m.studentId}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Quick Chapter Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B4F3A] dark:text-[#34D399]">
              {t(UI_STRINGS.footer.quickLinksHeading)}
            </h3>
            <ul className="mt-3 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.sectionId)}
                    className="text-sm font-medium text-[#475569] dark:text-[#CBD5E1] transition-colors hover:text-[#0B4F3A] dark:hover:text-[#34D399] hover:underline underline-offset-4"
                  >
                    {t(item.label)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* External Links & Utilities */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B4F3A] dark:text-[#34D399]">
              {t(UI_STRINGS.footer.resourcesHeading)}
            </h3>

            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href="https://github.com/Hans21223"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#ECFDF5] transition-colors hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#1A332B] hover:text-[#0B4F3A] dark:hover:text-[#34D399]"
              >
                <span className="inline-flex items-center gap-2">
                  <GitHubMark className="h-4 w-4 text-[#0B4F3A] dark:text-[#34D399]" />
                  <span>{t(UI_STRINGS.footer.githubLabel)}</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#64748B] dark:text-[#94A3B8]" />
              </a>

              <a
                href="https://thanankrid-portfolio-fawn.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#ECFDF5] transition-colors hover:border-[#10B981] dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#1A332B] hover:text-[#0B4F3A] dark:hover:text-[#34D399]"
              >
                <span className="inline-flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
                  <span>{t(UI_STRINGS.footer.portfolioLabel)}</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#64748B] dark:text-[#94A3B8]" />
              </a>

              <div className="no-print mt-1 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-2 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] transition-colors hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:text-[#0B4F3A] dark:hover:text-[#34D399]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{t(UI_STRINGS.footer.printReport)}</span>
                </button>

                <button
                  type="button"
                  onClick={handleBackToTop}
                  className="eco-accent-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  <span>{t(UI_STRINGS.footer.backToTop)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Academic Line */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#DDE9E3] dark:border-[#1F3B32] pt-6 text-xs text-[#64748B] dark:text-[#94A3B8] sm:flex-row sm:items-center">
          <p>{t(UI_STRINGS.footer.copyright)}</p>
          <p className="font-mono text-[11px] text-[#0B4F3A] dark:text-[#34D399]">
            VRU • Computer Science • B.E. 2569 (2026)
          </p>
        </div>
      </div>
    </footer>
  );
};

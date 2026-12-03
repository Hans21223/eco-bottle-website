import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Globe,
  GraduationCap,
  Landmark,
  RotateCcw,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { LocalizedText } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import {
  bibliographyMeta,
  ReferenceCategory,
  ReferenceItem,
  referencesData,
} from '../data/references';
import { SectionHeader } from './SectionHeader';

type LangFilter = 'all' | 'th' | 'en';
type CategoryFilter = 'all' | ReferenceCategory;

const BIB_UI = {
  searchPlaceholder: {
    th: 'ค้นหาชื่อผู้แต่ง ปี ชื่อเรื่อง URL หรือคำสำคัญ เช่น Davis, ESP32, กรมควบคุมมลพิษ, LINE...',
    en: 'Search by author, year, title, URL, or keyword (e.g. Davis, ESP32, LINE, Circular)...',
    jp: '著者・年・タイトル・URL・キーワードで検索（例：Davis、ESP32、LINE、公害管理局）...',
  },
  langGroupLabel: {
    th: 'ภาษาเอกสาร',
    en: 'Language',
    jp: '言語区分',
  },
  langPills: {
    all: { th: 'ทุกภาษา', en: 'All Languages', jp: '全言語' },
    th: { th: 'ภาษาไทย', en: 'Thai', jp: 'タイ語文献' },
    en: { th: 'ภาษาอังกฤษ', en: 'English', jp: '英語文献' },
  },
  categoryGroupLabel: {
    th: 'หมวดหมู่วิชาการ',
    en: 'Category',
    jp: 'カテゴリ',
  },
  categoryAllShort: {
    th: 'ทั้งหมด',
    en: 'All',
    jp: 'すべて',
  },
  showingPrefix: {
    th: 'แสดง',
    en: 'Showing',
    jp: '表示中',
  },
  showingOf: {
    th: 'จากทั้งหมด',
    en: 'of',
    jp: '/',
  },
  citationsUnit: {
    th: 'รายการ (รูปแบบ APA)',
    en: 'APA citations',
    jp: '件（APA形式）',
  },
  copyAllFiltered: {
    th: 'คัดลอกรายการที่กรองทั้งหมด',
    en: 'Copy Filtered List',
    jp: '表示中をすべてコピー',
  },
  resetFilters: {
    th: 'ล้างตัวกรอง',
    en: 'Reset Filters',
    jp: 'フィルタ解除',
  },
  copyApa: {
    th: 'คัดลอก APA',
    en: 'Copy APA',
    jp: 'APAコピー',
  },
  copied: {
    th: 'คัดลอกแล้ว',
    en: 'Copied',
    jp: 'コピー済み',
  },
  openSource: {
    th: 'เปิดแหล่งอ้างอิง',
    en: 'Open Source',
    jp: '出典URLを開く',
  },
  langBadge: {
    th: { th: 'ไทย', en: 'TH', jp: 'タイ語' },
    en: { th: 'อังกฤษ', en: 'EN', jp: '英語' },
  },
  emptyTitle: {
    th: 'ไม่พบเอกสารอ้างอิงที่ตรงกับเงื่อนไขการค้นหา',
    en: 'No citations match your current filter',
    jp: '条件に一致する参考文献が見つかりませんでした',
  },
  emptySubtitle: {
    th: 'ลองปรับเปลี่ยนคำค้นหา หรือล้างตัวกรองภาษาและหมวดหมู่',
    en: 'Try adjusting your keyword search or resetting the language and category filters.',
    jp: 'キーワードを変更するか、言語・カテゴリフィルタを解除してお試しください。',
  },
  toastSingle: {
    th: 'คัดลอกบรรณานุกรม APA เรียบร้อยแล้ว',
    en: 'APA citation copied to clipboard',
    jp: 'APA形式の参考文献をコピーしました',
  },
  toastBulk: {
    th: 'คัดลอกรายการบรรณานุกรมที่กรองทั้งหมดแล้ว',
    en: 'Filtered APA bibliography copied to clipboard',
    jp: '絞り込んだ参考文献一覧をコピーしました',
  },
  clearSearch: {
    th: 'ล้างคำค้น',
    en: 'Clear search',
    jp: '検索クリア',
  },
  statTotal: { th: 'เอกสารอ้างอิงทั้งหมด', en: 'Total References', jp: '参考文献総数' },
  statThai: { th: 'เอกสารภาษาไทย', en: 'Thai Sources', jp: 'タイ語文献' },
  statEnglish: { th: 'เอกสารภาษาอังกฤษ', en: 'English Sources', jp: '英語文献' },
  statLinks: { th: 'มีลิงก์ตรวจสอบออนไลน์', en: 'Direct Web Links', jp: 'オンライン参照URL' },
};

const CATEGORY_STYLE: Record<
  ReferenceCategory,
  { badge: string; icon: React.ComponentType<{ className?: string }> }
> = {
  government: {
    badge:
      'border-[#C2D9CE] dark:border-[#34D399]/35 bg-[#EBF6F1] dark:bg-[#10B981]/15 text-[#0B4F3A] dark:text-[#34D399]',
    icon: Landmark,
  },
  journal: {
    badge:
      'border-sky-200 dark:border-sky-500/35 bg-sky-50 dark:bg-sky-500/15 text-sky-900 dark:text-sky-300',
    icon: GraduationCap,
  },
  theory: {
    badge:
      'border-[#FDE047] dark:border-[#FBBF24]/35 bg-[#FEF9C3] dark:bg-[#FBBF24]/15 text-[#854D0E] dark:text-[#FDE68A]',
    icon: BookOpen,
  },
  technical: {
    badge:
      'border-teal-200 dark:border-teal-500/35 bg-teal-50 dark:bg-teal-500/15 text-teal-900 dark:text-teal-300',
    icon: Wrench,
  },
};

function getDisplayHost(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
}

export const BibliographySection: React.FC = () => {
  const { t } = useLanguage();

  const [langFilter, setLangFilter] = useState<LangFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const counts = useMemo(() => {
    const thai = referencesData.filter((r) => r.langGroup === 'th').length;
    const english = referencesData.filter((r) => r.langGroup === 'en').length;
    const withUrl = referencesData.filter((r) => Boolean(r.url)).length;
    const byCategory: Record<ReferenceCategory, number> = {
      government: 0,
      journal: 0,
      theory: 0,
      technical: 0,
    };
    referencesData.forEach((r) => {
      byCategory[r.category] += 1;
    });
    return { total: referencesData.length, thai, english, withUrl, byCategory };
  }, []);

  const filteredReferences = useMemo(() => {
    const q = query.trim().toLowerCase();
    return referencesData.filter((item) => {
      if (langFilter !== 'all' && item.langGroup !== langFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (!q) return true;

      const haystack = [
        item.authors,
        item.year,
        item.citation,
        item.summary.th,
        item.summary.en,
        item.summary.jp,
        item.url ?? '',
        item.category,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [langFilter, categoryFilter, query]);

  const hasActiveFilter = langFilter !== 'all' || categoryFilter !== 'all' || query.trim() !== '';

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  };

  const handleCopySingle = async (item: ReferenceItem) => {
    try {
      await navigator.clipboard.writeText(item.citation);
      setCopiedId(item.id);
      showToast(`${t(BIB_UI.toastSingle)} (#${String(item.order).padStart(2, '0')})`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1800);
    } catch {
      showToast(t(BIB_UI.toastSingle));
    }
  };

  const handleCopyAllFiltered = async () => {
    if (filteredReferences.length === 0) return;
    const combined = filteredReferences.map((r) => r.citation).join('\n\n');
    try {
      await navigator.clipboard.writeText(combined);
      setCopiedId('__all__');
      showToast(`${t(BIB_UI.toastBulk)} (${filteredReferences.length})`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === '__all__' ? null : prev));
      }, 1800);
    } catch {
      showToast(t(BIB_UI.toastBulk));
    }
  };

  const handleResetFilters = () => {
    setLangFilter('all');
    setCategoryFilter('all');
    setQuery('');
  };

  const categoryButtons: { id: CategoryFilter; label: LocalizedText; count: number }[] = [
    { id: 'all', label: BIB_UI.categoryAllShort, count: counts.total },
    {
      id: 'government',
      label: bibliographyMeta.categoryLabels.government,
      count: counts.byCategory.government,
    },
    {
      id: 'journal',
      label: bibliographyMeta.categoryLabels.journal,
      count: counts.byCategory.journal,
    },
    {
      id: 'theory',
      label: bibliographyMeta.categoryLabels.theory,
      count: counts.byCategory.theory,
    },
    {
      id: 'technical',
      label: bibliographyMeta.categoryLabels.technical,
      count: counts.byCategory.technical,
    },
  ];

  return (
    <section id="references" data-section-anchor className="scroll-mt-24 space-y-6">
      <SectionHeader
        id="references"
        numberBadge="REF"
        chapterLabel={{ th: 'บรรณานุกรม', en: 'Bibliography', jp: '参考文献' }}
        title={bibliographyMeta.title}
        subtitle={bibliographyMeta.subtitle}
        accent="slate"
      />

      {/* Quick Academic Overview Counters */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="eco-card p-4">
          <div className="text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
            {t(BIB_UI.statTotal)}
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-[#0B4F3A] dark:text-[#34D399]">
            {counts.total}
          </div>
        </div>
        <div className="eco-card p-4">
          <div className="text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
            {t(BIB_UI.statThai)}
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-[#059669] dark:text-[#6EE7B7]">
            {counts.thai}
          </div>
        </div>
        <div className="eco-card p-4">
          <div className="text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
            {t(BIB_UI.statEnglish)}
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
            {counts.english}
          </div>
        </div>
        <div className="eco-card p-4">
          <div className="text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
            {t(BIB_UI.statLinks)}
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-[#854D0E] dark:text-[#FBBF24]">
            {counts.withUrl}
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="no-print eco-card p-5 space-y-4">
        {/* Search Input + Actions */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(BIB_UI.searchPlaceholder)}
              aria-label={t(BIB_UI.searchPlaceholder)}
              className="w-full rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] py-2.5 pl-10 pr-10 text-sm text-[#0F172A] dark:text-[#ECFDF5] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] transition-colors focus:border-[#0B4F3A] dark:focus:border-[#34D399] focus:bg-white dark:focus:bg-[#0A1612] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t(BIB_UI.clearSearch)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#64748B] dark:text-[#94A3B8] hover:bg-slate-200/70 dark:hover:bg-[#1F3B32] hover:text-[#0F172A] dark:hover:text-[#ECFDF5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAllFiltered}
              disabled={filteredReferences.length === 0}
              className="eco-accent-pill inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors hover:opacity-90 disabled:opacity-40 cursor-pointer"
            >
              {copiedId === '__all__' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{t(BIB_UI.copied)}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t(BIB_UI.copyAllFiltered)}</span>
                </>
              )}
            </button>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] px-3.5 py-2.5 text-xs font-bold text-[#475569] dark:text-[#CBD5E1] transition-colors hover:border-[#0F172A] dark:hover:border-[#34D399] hover:text-[#0F172A] dark:hover:text-[#ECFDF5] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t(BIB_UI.resetFilters)}</span>
              </button>
            )}
          </div>
        </div>

        {/* Language & Category Pill Rows */}
        <div className="flex flex-col gap-3 border-t border-[#DDE9E3]/80 dark:border-[#1F3B32] pt-3.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Language Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={t(BIB_UI.langGroupLabel)}
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mr-1">
              <Globe className="h-3.5 w-3.5" />
              {t(BIB_UI.langGroupLabel)}:
            </span>
            {(
              [
                { id: 'all' as LangFilter, label: BIB_UI.langPills.all, count: counts.total },
                { id: 'th' as LangFilter, label: BIB_UI.langPills.th, count: counts.thai },
                { id: 'en' as LangFilter, label: BIB_UI.langPills.en, count: counts.english },
              ] as const
            ).map((pill) => {
              const isSelected = langFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setLangFilter(pill.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'eco-accent-btn border-transparent shadow-2xs'
                      : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] text-[#475569] dark:text-[#CBD5E1] hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:text-[#0B4F3A] dark:hover:text-[#34D399]'
                  }`}
                >
                  <span>{t(pill.label)}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? 'bg-black/15 dark:bg-black/25 text-current'
                        : 'bg-[#F7FAF8] dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]'
                    }`}
                  >
                    {pill.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Category Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={t(BIB_UI.categoryGroupLabel)}
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mr-1">
              <BookMarked className="h-3.5 w-3.5" />
              {t(BIB_UI.categoryGroupLabel)}:
            </span>
            {categoryButtons.map((cat) => {
              const isSelected = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#0F172A] dark:border-[#ECFDF5] bg-[#0F172A] dark:bg-[#ECFDF5] text-white dark:text-[#07120F] shadow-2xs'
                      : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] text-[#475569] dark:text-[#CBD5E1] hover:border-[#0F172A] dark:hover:border-[#34D399] hover:text-[#0F172A] dark:hover:text-[#ECFDF5]'
                  }`}
                >
                  <span>{t(cat.label)}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? 'bg-white/20 dark:bg-black/15 text-current'
                        : 'bg-slate-100 dark:bg-[#0E1C18] text-slate-700 dark:text-[#CBD5E1]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Count Line */}
        <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span>
            {t(BIB_UI.showingPrefix)}{' '}
            <strong className="font-mono text-[#0B4F3A] dark:text-[#34D399]">
              {filteredReferences.length}
            </strong>{' '}
            {t(BIB_UI.showingOf)}{' '}
            <strong className="font-mono text-[#0F172A] dark:text-[#ECFDF5]">
              {counts.total}
            </strong>{' '}
            {t(BIB_UI.citationsUnit)}
          </span>
        </div>
      </div>

      {/* Filtered Citations List */}
      {filteredReferences.length === 0 ? (
        <div className="eco-card flex flex-col items-center justify-center p-12 text-center">
          <BookOpen className="h-9 w-9 text-[#94A3B8]" />
          <h3 className="mt-3 text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
            {t(BIB_UI.emptyTitle)}
          </h3>
          <p className="mt-1 max-w-md text-xs text-[#64748B] dark:text-[#94A3B8]">
            {t(BIB_UI.emptySubtitle)}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="eco-accent-btn mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t(BIB_UI.resetFilters)}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredReferences.map((item) => {
            const catMeta = CATEGORY_STYLE[item.category];
            const CatIcon = catMeta.icon;
            const isCopied = copiedId === item.id;

            return (
              <article
                key={item.id}
                className="eco-card eco-card-interactive p-5 transition-all"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  {/* Left: Index + Badges + APA Citation + Summary */}
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F7FAF8] dark:bg-[#142721] border border-[#DDE9E3] dark:border-[#1F3B32] font-mono text-xs font-extrabold text-[#0B4F3A] dark:text-[#34D399]">
                      {String(item.order).padStart(2, '0')}
                    </span>

                    <div className="min-w-0 flex-1">
                      {/* Metadata Pills */}
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                            item.langGroup === 'th'
                              ? 'eco-accent-btn'
                              : 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
                          }`}
                        >
                          {t(BIB_UI.langBadge[item.langGroup])}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${catMeta.badge}`}
                        >
                          <CatIcon className="h-3 w-3" />
                          <span>{t(bibliographyMeta.categoryLabels[item.category])}</span>
                        </span>

                        <span className="rounded-md bg-slate-100 dark:bg-[#142721] px-2 py-0.5 font-mono text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1]">
                          {item.year}
                        </span>
                      </div>

                      {/* Official APA Citation */}
                      <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#ECFDF5] break-words sm:pl-6 sm:-indent-6">
                        {item.citation}
                      </p>

                      {/* Trilingual 1-line relevance summary */}
                      <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {t(item.summary)}
                      </p>
                    </div>
                  </div>

                  {/* Right: Action Buttons (Copy APA + External URL) */}
                  <div className="no-print flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <button
                      type="button"
                      onClick={() => handleCopySingle(item)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        isCopied
                          ? 'border-[#10B981] dark:border-[#34D399] bg-[#E8FAEE] dark:bg-[#06C755]/20 text-[#057A34] dark:text-[#4ADE80]'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] text-[#334155] dark:text-[#CBD5E1] hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#19322A] hover:text-[#0B4F3A] dark:hover:text-[#34D399]'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#10B981] dark:text-[#4ADE80]" />
                          <span>{t(BIB_UI.copied)}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t(BIB_UI.copyApa)}</span>
                        </>
                      )}
                    </button>

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${t(BIB_UI.openSource)}: ${item.url}`}
                        aria-label={`${t(BIB_UI.openSource)} (${getDisplayHost(item.url)})`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#142721] px-3 py-1.5 text-xs font-semibold text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#19322A]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        <span className="max-w-[140px] truncate">{getDisplayHost(item.url)}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Toast Notification for Copy Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print animate-eco-fade-up fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-[#10B981] dark:border-[#34D399] bg-[#0F172A] dark:bg-[#142721] px-4 py-3 text-xs font-bold text-white shadow-xl"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981] dark:bg-[#34D399] text-[#0F172A] dark:text-[#052219]">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
};

export default BibliographySection;

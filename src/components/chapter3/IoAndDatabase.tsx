import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CircuitBoard,
  Code2,
  Cog,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  HardDrive,
  KeyRound,
  Laptop,
  LayoutGrid,
  Link2,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
  Smartphone,
  Table2,
  Terminal,
  Workflow,
} from 'lucide-react';
import { LightboxImage, LocalizedText } from '../../types/content';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  DesignScreenItem,
  devEnvironment,
  inputDesigns,
  outputDesigns,
} from '../../data/chapter3';
import { DbTableSpec, databaseDesign } from '../../data/diagramsAndDb';
import { FigureCard } from './FigureCard';

export interface IoAndDatabaseProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

type GalleryFilter = 'all' | 'hardware' | 'line' | 'admin' | 'reports';

interface CombinedScreen extends DesignScreenItem {
  ioType: 'output' | 'input';
}

const LABELS = {
  subBadge: {
    th: '3.11 – 3.15 การออกแบบ UI นำเข้า-นำออก ฐานข้อมูล และสภาพแวดล้อมการพัฒนา',
    en: '3.11 – 3.15 Output/Input Design, Database Schema & Dev Environment',
    jp: '3.11 – 3.15 入出力UI設計・データベース構成および開発環境',
  },
  figureRangeBadge: {
    th: 'รูปที่ 3.32 – 3.47 • ตารางที่ 3.11 – 3.16',
    en: 'Fig. 3.32 – 3.47 • Tables 3.11 – 3.16',
    jp: '図 3.32 – 3.47 • 表 3.11 – 3.16',
  },
  ioSectionTitle: {
    th: 'การออกแบบสิ่งนำออก (3.11) และสิ่งนำเข้า (3.12)',
    en: 'Output (3.11) & Input (3.12) Interface Design Gallery',
    jp: '出力設計（3.11）および入力設計（3.12）ギャラリー',
  },
  hardCopyLabel: {
    th: 'สำเนาถาวร (Hard Copy — PDF / CSV)',
    en: 'Hard Copy Outputs (PDF / CSV)',
    jp: 'ハードコピー出力（PDF / CSV）',
  },
  softCopyLabel: {
    th: 'สำเนาชั่วคราว (Soft Copy — LCD / LINE / Web)',
    en: 'Soft Copy Outputs (LCD / LINE / Web)',
    jp: 'ソフトコピー出力（LCD / LINE / Web）',
  },
  filters: {
    all: { th: 'ทั้งหมด', en: 'All', jp: 'すべて' },
    hardware: { th: 'Hardware LCD & Keypad', en: 'Hardware LCD & Keypad', jp: 'ハードウェア LCD・キーパッド' },
    line: { th: 'LINE OA & Rich Menus', en: 'LINE OA & Rich Menus', jp: 'LINE OA・リッチメニュー' },
    admin: { th: 'Admin & Moderator RBAC', en: 'Admin & Moderator RBAC', jp: 'Admin / Moderator 権限管理' },
    reports: { th: 'รายงาน PDF/CSV', en: 'PDF/CSV Reports', jp: 'PDF/CSV レポート' },
  } as Record<GalleryFilter, LocalizedText>,
  badgeOutput: { th: 'Output (3.11)', en: 'Output (3.11)', jp: '出力 (3.11)' },
  badgeInput: { th: 'Input (3.12)', en: 'Input (3.12)', jp: '入力 (3.12)' },
  erRelTitle: {
    th: 'ความสัมพันธ์ระหว่างเอนทิตี้ (คลิกชื่อตารางเพื่อเปิดดูพจนานุกรมข้อมูลทันที)',
    en: 'ER Entity Relationships (Click any table pill to jump to its Data Dictionary)',
    jp: 'エンティティ間の関連（テーブル名クリックでデータディクショナリへ移動）',
  },
  dictExplorerSub: {
    th: 'เลือกตารางข้อมูลทั้ง 6 ตาราง (Table 3.11 – 3.16) เพื่อตรวจสอบโครงสร้างคอลัมน์ PK/FK และตารางเชื่อมโยง',
    en: 'Switch across all 6 Google Sheets tables (Tables 3.11–3.16) to inspect PK/FK keys, column specs, and relational links.',
    jp: '全6テーブル（表3.11〜3.16）を切り替え、PK/FK制約・データ型・リレーション先を確認できます。',
  },
  colField: { th: 'ชื่อฟิลด์ (Field)', en: 'Column Field', jp: 'フィールド名' },
  colType: { th: 'ชนิด / ขนาด', en: 'Type (Size)', jp: 'データ型（サイズ）' },
  colKey: { th: 'คีย์ (Key)', en: 'Key', jp: 'キー' },
  colDesc: { th: 'คำอธิบายข้อมูล', en: 'Description', jp: '説明' },
  colLink: { th: 'ตารางเชื่อมโยง', en: 'Linked Table', jp: '参照テーブル' },
  referencedBy: { th: 'ถูกอ้างอิงจากตาราง:', en: 'Referenced by:', jp: '参照元テーブル：' },
  jumpToTable: { th: 'ไปยังตาราง', en: 'Jump to table', jp: 'テーブルへ移動' },
  columnsUnit: { th: 'คอลัมน์', en: 'cols', jp: '列' },
  devSectionTitle: {
    th: 'สภาพแวดล้อมและเครื่องมือที่ใช้ในการพัฒนาระบบ',
    en: 'Development Hardware & Software Environment',
    jp: '開発ハードウェアおよびソフトウェア環境',
  },
  hwCount: { th: '7 รายการ', en: '7 Items', jp: '7項目' },
  swCount: { th: '6 แพลตฟอร์ม', en: '6 Platforms', jp: '6種' },
} as const;

const HW_ICONS = [Laptop, Cpu, HardDrive, CircuitBoard, MonitorSmartphone, Cog, Smartphone];
const SW_ICONS = [Terminal, Code2, Table2, MessageSquare, GitBranch, Workflow];

function matchesGalleryFilter(item: CombinedScreen, filter: GalleryFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'hardware') {
    return item.category === 'soft-copy-lcd' || item.category === 'input-hardware';
  }
  if (filter === 'line') {
    return item.category === 'soft-copy-line' || item.category === 'input-line';
  }
  if (filter === 'admin') {
    return item.category === 'soft-copy-admin' || item.category === 'input-admin';
  }
  if (filter === 'reports') {
    return item.category === 'hard-copy';
  }
  return true;
}

export const IoAndDatabase: React.FC<IoAndDatabaseProps> = ({ onOpenLightbox }) => {
  const { t } = useLanguage();
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [activeTableId, setActiveTableId] = useState<string>(databaseDesign.tables[0]?.id ?? 'user');

  const allScreens = useMemo<CombinedScreen[]>(() => {
    const outs: CombinedScreen[] = outputDesigns.items.map((item) => ({
      ...item,
      ioType: 'output',
    }));
    const ins: CombinedScreen[] = inputDesigns.screens.map((item) => ({
      ...item,
      ioType: 'input',
    }));
    return [...outs, ...ins];
  }, []);

  const filteredScreens = useMemo(
    () => allScreens.filter((s) => matchesGalleryFilter(s, galleryFilter)),
    [allScreens, galleryFilter]
  );

  const filterCounts = useMemo(() => {
    const keys: GalleryFilter[] = ['all', 'hardware', 'line', 'admin', 'reports'];
    return keys.reduce<Record<GalleryFilter, number>>((acc, key) => {
      acc[key] = allScreens.filter((s) => matchesGalleryFilter(s, key)).length;
      return acc;
    }, {} as Record<GalleryFilter, number>);
  }, [allScreens]);

  const activeTable: DbTableSpec = useMemo(
    () => databaseDesign.tables.find((tb) => tb.id === activeTableId) ?? databaseDesign.tables[0],
    [activeTableId]
  );

  const jumpToTableByName = (tableName: string) => {
    const normalized = tableName.trim().toLowerCase().replace(/\s+/g, '_');
    const found = databaseDesign.tables.find(
      (tb) =>
        tb.tableName.toLowerCase() === normalized ||
        tb.id.toLowerCase() === normalized.replace(/_/g, '-')
    );
    if (found) {
      setActiveTableId(found.id);
    }
  };

  // Tables that hold a Foreign Key pointing to the currently active table
  const referencingTables = useMemo(() => {
    const targetLower = activeTable.tableName.toLowerCase();
    return databaseDesign.tables.filter((tb) =>
      tb.columns.some(
        (col) => col.key === 'FK' && col.linkedTable.trim().toLowerCase() === targetLower
      )
    );
  }, [activeTable]);

  return (
    <div id="chapter-3-io-db" data-section-anchor className="scroll-mt-24 space-y-10">
      {/* Sub-anchor Editorial Divider */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE9E3] dark:border-[#1F3B32] pb-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#122922] px-3 py-1 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
          <Database className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
          {t(LABELS.subBadge)}
        </span>
        <span className="font-mono text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
          {t(LABELS.figureRangeBadge)}
        </span>
      </div>

      {/* ====================================================================
          3.11 & 3.12 OUTPUT / INPUT DESIGN VISUAL SHOWCASE
         ==================================================================== */}
      <div className="eco-card p-5 sm:p-7 space-y-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
              {outputDesigns.sectionNo} – {inputDesigns.sectionNo}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
              {t(LABELS.ioSectionTitle)}
            </h3>
          </div>
        </div>

        {/* Hard Copy & Soft Copy Summary Strip */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#FDE047] dark:border-[#FBBF24]/35 bg-[#FEF9C3]/35 dark:bg-[#FBBF24]/10 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#854D0E] dark:text-[#FDE68A]">
              <FileSpreadsheet className="h-4 w-4 text-[#CA8A04] dark:text-[#FBBF24]" />
              <span>{t(LABELS.hardCopyLabel)}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {t(outputDesigns.hardCopyIntro)}
            </p>
          </div>
          <div className="rounded-xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/55 dark:bg-[#142721] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
              <LayoutGrid className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
              <span>{t(LABELS.softCopyLabel)}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {t(outputDesigns.softCopyIntro)}
            </p>
          </div>
        </div>

        {/* 3.12.1 Input Data Specifications (3 concise cards) */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
            {t(inputDesigns.dataDesignTitle)}
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {inputDesigns.dataSpecs.map((spec) => (
              <div
                key={spec.sectionNo}
                className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#0B4F3A] dark:bg-[#10B981] px-2 py-0.5 font-mono text-[10px] font-bold text-white dark:text-[#052219]">
                    {spec.sectionNo}
                  </span>
                  <span className="truncate font-mono text-[10px] font-semibold text-[#059669] dark:text-[#34D399]">
                    {t(spec.dataType)}
                  </span>
                </div>
                <div className="mt-2 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(spec.title)}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(spec.description)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Filterable 15-Screen Gallery (Fig 3.32 – 3.46) */}
        <div className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3">
            <div className="flex flex-wrap gap-2">
              {(['all', 'hardware', 'line', 'admin', 'reports'] as GalleryFilter[]).map((key) => {
                const isSelected = galleryFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setGalleryFilter(key)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                      isSelected
                        ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219] shadow-2xs'
                        : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#475569] dark:text-[#CBD5E1] hover:border-[#10B981] dark:hover:border-[#34D399] hover:text-[#0B4F3A] dark:hover:text-[#34D399]'
                    }`}
                  >
                    <span>{t(LABELS.filters[key])}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        isSelected
                          ? 'bg-white/15 dark:bg-black/15 text-emerald-100 dark:text-[#052219]'
                          : 'bg-[#F7FAF8] dark:bg-[#142721] text-[#64748B] dark:text-[#94A3B8]'
                      }`}
                    >
                      {filterCounts[key]}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
              {filteredScreens.length} / {allScreens.length}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredScreens.map((screen) => (
              <div
                key={screen.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] shadow-2xs transition-all hover:border-[#10B981]/60 dark:hover:border-[#34D399]/60 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#DDE9E3]/70 dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-3.5 py-2">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                      screen.ioType === 'output'
                        ? 'bg-[#EBF6F1] dark:bg-[#10B981]/20 text-[#0B4F3A] dark:text-[#34D399]'
                        : 'bg-[#FEF9C3] dark:bg-[#FBBF24]/20 text-[#854D0E] dark:text-[#FDE68A]'
                    }`}
                  >
                    {screen.ioType === 'output' ? t(LABELS.badgeOutput) : t(LABELS.badgeInput)}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    {screen.sectionNo}
                  </span>
                </div>

                <div className="p-3">
                  <FigureCard
                    figureKey={screen.figureKey}
                    figureNo={screen.figureNo}
                    caption={screen.caption}
                    onOpenLightbox={onOpenLightbox}
                    maxHeightClass="max-h-[220px]"
                    compact
                  />
                </div>

                <div className="flex-1 px-4 pb-4 space-y-1.5">
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#0F172A] dark:text-[#ECFDF5] leading-snug">
                    {t(screen.title)}
                  </h4>
                  <p className="text-[11px] sm:text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t(screen.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ====================================================================
          3.13 DATABASE DESIGN (ER DIAGRAM FIG 3.47 & 6-TABLE DATA DICTIONARY)
         ==================================================================== */}
      <div className="eco-card p-5 sm:p-7 space-y-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
              {databaseDesign.sectionNo}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
              {t(databaseDesign.title)}
            </h3>
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {t(databaseDesign.erDescription)}
          </p>
        </div>

        {/* ER Diagram Fig 3.47 + Interactive Relationship Pills */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <FigureCard
              figureKey={databaseDesign.erFigureKey}
              figureNo={databaseDesign.erFigureNo}
              caption={databaseDesign.erCaption}
              onOpenLightbox={onOpenLightbox}
              maxHeightClass="max-h-[400px]"
            />
          </div>

          <div className="rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] p-4 sm:p-5 space-y-3 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
              <Link2 className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
              <span>{t(LABELS.erRelTitle)}</span>
            </div>

            <div className="space-y-2.5">
              {databaseDesign.erRelationships.map((rel, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => jumpToTableByName(rel.from)}
                      className="rounded-lg border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:bg-[#0B4F3A] dark:hover:bg-[#10B981] hover:text-white dark:hover:text-[#052219]"
                    >
                      {rel.from}
                    </button>
                    <span className="rounded-md bg-[#FEF9C3] dark:bg-[#FBBF24]/20 px-2 py-0.5 font-mono text-[11px] font-black text-[#854D0E] dark:text-[#FDE68A]">
                      {rel.cardinality}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#64748B] dark:text-[#94A3B8]" />
                    <button
                      type="button"
                      onClick={() => jumpToTableByName(rel.to)}
                      className="rounded-lg border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:bg-[#0B4F3A] dark:hover:bg-[#10B981] hover:text-white dark:hover:text-[#052219]"
                    >
                      {rel.to}
                    </button>
                  </div>
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]">{t(rel.label)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive 6-Table Data Dictionary Explorer (Tables 3.11 – 3.16) */}
        <div className="rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] overflow-hidden">
          <div className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-4 sm:p-5 space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#EBF6F1] dark:bg-[#10B981]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {databaseDesign.tablesSectionNo}
                </span>
                <h4 className="text-sm sm:text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(databaseDesign.tablesTitle)}
                </h4>
              </div>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
                {t(LABELS.dictExplorerSub)}
              </p>
            </div>

            {/* 6 Table Tabs */}
            <div className="no-print flex flex-wrap gap-2" role="tablist">
              {databaseDesign.tables.map((tb) => {
                const isSelected = tb.id === activeTable.id;
                const shortTableNo = tb.tableNo.en.replace('Table ', '');
                return (
                  <button
                    key={tb.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTableId(tb.id)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                      isSelected
                        ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219] shadow-sm'
                        : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399] hover:bg-[#EBF6F1]/60 dark:hover:bg-[#142721]'
                    }`}
                  >
                    <span className="font-mono font-extrabold">{tb.tableName}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isSelected
                          ? 'bg-[#EAB308] dark:bg-[#052219] text-[#0F172A] dark:text-[#FBBF24]'
                          : 'bg-[#EBF6F1] dark:bg-[#142721] text-[#0B4F3A] dark:text-[#34D399]'
                      }`}
                    >
                      [{shortTableNo}]
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Table Header + Referencing Reverse Links */}
          <div className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-4 py-4 sm:px-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                  {t(activeTable.tableNo)}
                </span>
                <span className="font-mono text-xs font-bold text-[#059669] dark:text-[#34D399]">
                  {activeTable.sectionNo}
                </span>
                <h5 className="text-sm sm:text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(activeTable.displayName)}
                </h5>
              </div>
              <span className="rounded-full bg-[#F7FAF8] dark:bg-[#142721] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1]">
                {activeTable.columns.length} {t(LABELS.columnsUnit)}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {t(activeTable.description)}
            </p>

            {referencingTables.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                  {t(LABELS.referencedBy)}
                </span>
                {referencingTables.map((refTb) => (
                  <button
                    key={refTb.id}
                    type="button"
                    onClick={() => setActiveTableId(refTb.id)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:bg-[#0B4F3A] dark:hover:bg-[#10B981] hover:text-white dark:hover:text-[#052219]"
                  >
                    <span>← {refTb.tableName}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Data Dictionary Column Spec Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/80 dark:bg-[#0A1612] text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                <tr>
                  <th className="px-4 py-2.5">{t(LABELS.colField)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.colType)}</th>
                  <th className="px-4 py-2.5 text-center">{t(LABELS.colKey)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.colDesc)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.colLink)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE9E3]/70 dark:divide-[#1F3B32] bg-white dark:bg-[#0E1C18]">
                {activeTable.columns.map((col) => {
                  const hasLink = col.linkedTable !== '-';
                  return (
                    <tr
                      key={col.field}
                      className="hover:bg-[#F7FAF8]/80 dark:hover:bg-[#142721]/60"
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                        {col.field}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className="rounded-md border border-[#DDE9E3] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#142721] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                          {col.type}
                          {col.size !== '-' ? `(${col.size})` : ''}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-center">
                        {col.key === 'PK' ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE047] dark:border-[#FBBF24]/45 bg-[#FEF9C3] dark:bg-[#FBBF24]/20 px-2.5 py-0.5 font-mono text-[11px] font-black text-[#854D0E] dark:text-[#FDE68A]">
                            <KeyRound className="h-3 w-3" />
                            PK
                          </span>
                        ) : col.key === 'FK' ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/50 dark:border-[#34D399]/40 bg-[#EBF6F1] dark:bg-[#10B981]/20 px-2.5 py-0.5 font-mono text-[11px] font-black text-[#0B4F3A] dark:text-[#34D399]">
                            <Link2 className="h-3 w-3 text-[#10B981] dark:text-[#34D399]" />
                            FK
                          </span>
                        ) : (
                          <span className="font-mono text-[#94A3B8] dark:text-[#64748B]">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                        {t(col.description)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        {hasLink ? (
                          <button
                            type="button"
                            onClick={() => jumpToTableByName(col.linkedTable)}
                            title={`${t(LABELS.jumpToTable)} ${col.linkedTable}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#10B981]/50 dark:border-[#34D399]/45 bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-1 font-mono text-[11px] font-extrabold text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:bg-[#0B4F3A] dark:hover:bg-[#10B981] hover:text-white dark:hover:text-[#052219]"
                          >
                            <ArrowRight className="h-3 w-3" />
                            <span>{col.linkedTable}</span>
                          </button>
                        ) : (
                          <span className="font-mono text-[#94A3B8] dark:text-[#64748B]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ====================================================================
          3.14 & 3.15 DEVELOPMENT ENVIRONMENT (2-COLUMN HARDWARE & SOFTWARE)
         ==================================================================== */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
            {devEnvironment.hardwareSectionNo} – {devEnvironment.softwareSectionNo}
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
            {t(LABELS.devSectionTitle)}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 3.14 Development Hardware (7 items) */}
          <div className="eco-card overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#EBF6F1]/70 dark:bg-[#122922] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#0B4F3A] dark:bg-[#10B981] px-2 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                  {devEnvironment.hardwareSectionNo}
                </span>
                <h4 className="text-sm font-extrabold text-[#0B4F3A] dark:text-[#34D399]">
                  {t(devEnvironment.hardwareTitle)}
                </h4>
              </div>
              <span className="rounded-full bg-white dark:bg-[#0E1C18] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                {t(LABELS.hwCount)}
              </span>
            </div>

            <div className="divide-y divide-[#DDE9E3]/70 dark:divide-[#1F3B32] p-2 sm:p-3">
              {devEnvironment.hardwareItems.map((item, idx) => {
                const Icon = HW_ICONS[idx] ?? Cpu;
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-[#F7FAF8] dark:hover:bg-[#142721]"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#142721] text-[#0B4F3A] dark:text-[#34D399]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#64748B] dark:text-[#94A3B8]">
                          {item.sectionNo}
                        </span>
                        <span className="rounded-md bg-[#F7FAF8] dark:bg-[#142721] border border-[#DDE9E3] dark:border-[#2E5649] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#059669] dark:text-[#34D399]">
                          {item.category}
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                          {item.name}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {t(item.detail)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3.15 Development Software & Cloud Platforms (6 items) */}
          <div className="eco-card overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#FEF9C3]/45 dark:bg-[#FBBF24]/15 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#854D0E] dark:bg-[#FBBF24] px-2 py-0.5 font-mono text-xs font-bold text-white dark:text-[#0F172A]">
                  {devEnvironment.softwareSectionNo}
                </span>
                <h4 className="text-sm font-extrabold text-[#854D0E] dark:text-[#FDE68A]">
                  {t(devEnvironment.softwareTitle)}
                </h4>
              </div>
              <span className="rounded-full bg-white dark:bg-[#0E1C18] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#854D0E] dark:text-[#FDE68A]">
                {t(LABELS.swCount)}
              </span>
            </div>

            <div className="divide-y divide-[#DDE9E3]/70 dark:divide-[#1F3B32] p-2 sm:p-3">
              {devEnvironment.softwareItems.map((item, idx) => {
                const Icon = SW_ICONS[idx] ?? ShieldCheck;
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-[#F7FAF8] dark:hover:bg-[#142721]"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FDE047] dark:border-[#FBBF24]/35 bg-[#FEF9C3]/70 dark:bg-[#FBBF24]/15 text-[#854D0E] dark:text-[#FBBF24]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#64748B] dark:text-[#94A3B8]">
                          {item.sectionNo}
                        </span>
                        <span className="rounded-md bg-[#FEF9C3]/60 dark:bg-[#FBBF24]/15 border border-[#FDE047] dark:border-[#FBBF24]/35 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#854D0E] dark:text-[#FDE68A]">
                          {item.category}
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                          {item.name}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {t(item.detail)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

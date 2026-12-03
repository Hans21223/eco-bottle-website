import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Cpu,
  Database,
  FileSearch,
  Gauge,
  Globe,
  GraduationCap,
  Layers,
  Link2,
  MapPin,
  Maximize2,
  Recycle,
  Search,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  Store,
  TrendingUp,
  User,
  Users,
  X,
} from 'lucide-react';
import { LightboxImage, LocalizedText } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { chapter1Data, GanttRow, projectMeta, UserRoleScope } from '../data/chapter1';
import { SectionHeader } from './SectionHeader';

export interface Chapter1SectionProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

const SUB_NAV_ITEMS: { id: string; code: string; label: LocalizedText }[] = [
  { id: 'ch1-background', code: '1.1', label: { th: 'ความเป็นมา', en: 'Background', jp: '背景・課題' } },
  { id: 'ch1-objectives', code: '1.2', label: { th: 'วัตถุประสงค์', en: 'Objectives', jp: '目的' } },
  { id: 'ch1-scope', code: '1.3', label: { th: 'ขอบเขตระบบ', en: 'Scope', jp: '範囲・権限' } },
  { id: 'ch1-gantt', code: '1.4', label: { th: 'แผนงาน 10 เดือน', en: '10-Mo Plan', jp: '実施計画' } },
  { id: 'ch1-outcomes', code: '1.5', label: { th: 'ผลที่คาดว่าจะได้รับ', en: 'Outcomes', jp: '期待成果' } },
  { id: 'ch1-glossary', code: '1.6', label: { th: 'นิยามศัพท์', en: 'Glossary', jp: '用語定義' } },
];

const CH1_UI = {
  ordinanceStat: {
    value: { th: 'พ.ศ. 2558', en: 'B.E. 2558 (2015)', jp: '仏暦2558年' },
    label: {
      th: 'เทศบัญญัติควบคุมแหล่งเพาะพันธุ์ยุงลาย',
      en: 'Bang Krasan Dengue Control Ordinance',
      jp: 'バーンクラサン町シマカ繁殖防止条例',
    },
    detail: {
      th: 'ขวดพลาสติกที่มีน้ำขังในชุมชนเป็นแหล่งเพาะพันธุ์ยุงลายพาหะโรคไข้เลือดออกโดยตรง',
      en: 'Discarded plastic containers with stagnant water act as prime Aedes dengue breeding sites',
      jp: '雨水が溜まる放置ペットボトルはデング熱媒介シマカの主要繁殖源と規定',
    },
  },
  rewardBannerTag: {
    th: 'กลไกแรงจูงใจ Eco-Bottle',
    en: 'Eco-Bottle Incentive Rule',
    jp: 'Eco-Bottle 報酬ルール',
  },
  prefaceHeading: {
    th: 'คำนำรายงานโครงงานวิชาการ (Academic Preface)',
    en: 'Official Academic Preface & Project Metadata',
    jp: '学術研究報告書 まえがき・基本情報',
  },
  prefaceToggleShow: {
    th: 'เปิดอ่านคำนำฉบับเต็ม',
    en: 'Read Full Preface',
    jp: 'まえがき全文を開く',
  },
  prefaceToggleHide: {
    th: 'ซ่อนคำนำ',
    en: 'Collapse Preface',
    jp: 'まえがきを閉じる',
  },
  prefacePrototypeCaption: {
    th: 'คณะผู้จัดทำทั้ง 3 ท่านและตู้รับขวดอัจฉริยะ Eco-Bottle ต้นแบบสำหรับชุมชนบางเคียนซอย 9',
    en: 'The 3 student developers with the Smart Eco-Bottle Bin prototype for Bang Khian Soi 9 Community',
    jp: 'バンキアン・ソイ9地域向けスマート・エコボトル回収機プロトタイプと開発メンバー3名',
  },
  prefaceZoomHint: {
    th: 'ขยายภาพต้นแบบ',
    en: 'Inspect prototype',
    jp: '実機写真を拡大',
  },
  authorsLabel: {
    th: 'คณะผู้จัดทำโครงงาน',
    en: 'Project Authors',
    jp: '研究メンバー',
  },
  roleExplorerTitle: {
    th: '1.3.3.3 ขอบเขตฟังก์ชันตามบทบาทผู้ใช้งาน (3 กลุ่ม • 22 ความสามารถ)',
    en: '1.3.3.3 Interactive 3-Role Functional Scope (22 Capabilities)',
    jp: '1.3.3.3 利用者ロール別機能範囲（3ロール・全22機能）',
  },
  roleExplorerSubtitle: {
    th: 'เลือกบทบาทเพื่อสำรวจสิทธิ์การเข้าถึง ช่องทางใช้งาน และรายการฟังก์ชันครบถ้วนจากรายงาน',
    en: 'Select a role tab to inspect access channels, workflow highlights, and full functional checklists',
    jp: 'ロールタブを切り替えて、利用チャネル・主要機能・権限チェックリストを確認できます',
  },
  channelLabel: {
    th: 'ช่องทางหลัก',
    en: 'Primary Channel',
    jp: '主要チャネル',
  },
  capabilitiesUnit: {
    th: 'ความสามารถ',
    en: 'Capabilities',
    jp: '機能項目',
  },
  roleTabShort: {
    user: { th: 'ผู้ใช้งานทั่วไป', en: 'General User', jp: '一般利用者' },
    partner: { th: 'ร้านค้าพันธมิตร', en: 'Partner Shop', jp: '提携店舗' },
    admin: { th: 'ผู้ดูแลระบบ', en: 'Admin', jp: '管理者' },
  },
  roleHighlightBadge: {
    user: {
      th: 'จุดเด่น: 1 ขวด = 2 แต้ม • 100 แต้ม = คูปอง QR 5 บาท • ดูอันดับ Leaderboard ผ่าน LINE OA',
      en: 'Highlight: 1 Bottle = 2 Pts • 100 Pts = 5 THB QR Coupon • Live Leaderboard on LINE OA',
      jp: '特長：1本＝2pt・100pt＝5バーツQRクーポン・LINE OA上でランキング確認',
    },
    partner: {
      th: 'จุดเด่น: เปิดโหมดร้านค้าบน LINE OA สแกน QR ตรวจสอบสถานะและตัดสิทธิ์ทันที ป้องกันการใช้ซ้ำ',
      en: 'Highlight: Zero-install LINE OA Shop Mode scans QR codes and invalidates coupons instantly',
      jp: '特長：LINE OA店舗モードでQRスキャン即検証・即時消込により不正再利用を防止',
    },
    admin: {
      th: 'จุดเด่น: แจ้งเตือนตู้เต็ม 150 ขวด • ปรับแต้ม • สร้าง Invite Key (RBAC) • ส่งออก PDF/CSV • รีเซ็ตผ่าน Keypad',
      en: 'Highlight: 150-Bottle Alerts • Point Adjustments • RBAC Invite Keys • PDF/CSV Export • Keypad Reset',
      jp: '特長：満杯150本通知・ポイント調整・RBAC招待キー発行・PDF/CSV出力・本体キーパッドリセット',
    },
  },
  ganttPhases: [
    { id: 0, label: { th: 'ทั้งหมด', en: 'All Phases', jp: '全フェーズ' } },
    { id: 1, label: { th: 'ระยะที่ 1 ศึกษาชุมชน', en: 'Phase 1: Research', jp: '第1段階：調査' } },
    { id: 2, label: { th: 'ระยะที่ 2 เสนอหัวข้อ', en: 'Phase 2: Proposal', jp: '第2段階：提案' } },
    { id: 3, label: { th: 'ระยะที่ 3 วิเคราะห์และออกแบบ', en: 'Phase 3: Analysis & Design', jp: '第3段階：分析・設計' } },
    { id: 4, label: { th: 'ระยะที่ 4 พัฒนาและทดสอบ', en: 'Phase 4: Dev & Testing', jp: '第4段階：開発・試験' } },
    { id: 5, label: { th: 'ระยะที่ 5 สรุปผล', en: 'Phase 5: Summary', jp: '第5段階：総括' } },
    { id: 6, label: { th: 'ระยะที่ 6 เอกสารคู่มือ', en: 'Phase 6: Docs', jp: '第6段階：文書化' } },
  ],
  ganttActivityCol: {
    th: 'กิจกรรม / ขั้นตอนการดำเนินงาน',
    en: 'Activity / Milestone',
    jp: '活動内容・マイルストーン',
  },
  ganttDurationCol: {
    th: 'ระยะเวลา',
    en: 'Duration',
    jp: '期間',
  },
  ganttScrollHint: {
    th: 'เลื่อนซ้าย–ขวาเพื่อดูครบทั้ง 10 เดือน • แตะหรือวางเมาส์บนแถบเพื่อดูรายละเอียด',
    en: 'Scroll horizontally to inspect all 10 months • Hover or tap any bar for exact duration',
    jp: '横スクロールで全10か月を表示 • バーにカーソルを合わせるかタップして期間を確認',
  },
  ganttMonthUnit: {
    singular: { th: '1 เดือน', en: '1 month', jp: '1か月' },
    plural: { th: 'เดือน', en: 'months', jp: 'か月' },
  },
  ganttTasksShown: {
    th: 'กิจกรรมย่อยที่แสดง',
    en: 'scheduled tasks',
    jp: '件のタスク表示中',
  },
  ganttSelectedPrompt: {
    th: 'วางเมาส์หรือคลิกที่แถบกิจกรรมด้านบนเพื่อดูช่วงเดือนและระยะเวลาปฏิบัติงาน',
    en: 'Hover or click any timeline bar above to inspect exact start/end months and duration',
    jp: '上のタイムラインバーにホバーまたはクリックすると、実施月と期間の詳細が表示されます',
  },
  glossarySearchPlaceholder: {
    th: 'ค้นหาคำศัพท์ เช่น Eco-Bottle, LINE OA, คูปอง, Invite Key, 150...',
    en: 'Search terms (e.g. Eco-Bottle, LINE OA, Coupon, Invite Key, 150)...',
    jp: '用語を検索（例：Eco-Bottle、LINE OA、クーポン、Invite Key、150）...',
  },
  glossaryExpandAll: {
    th: 'ขยายทั้งหมด',
    en: 'Expand All',
    jp: 'すべて展開',
  },
  glossaryCollapseAll: {
    th: 'ย่อทั้งหมด',
    en: 'Collapse All',
    jp: 'すべて折りたたむ',
  },
  glossaryCopyDef: {
    th: 'คัดลอกนิยาม',
    en: 'Copy definition',
    jp: '定義をコピー',
  },
  glossaryCopyLink: {
    th: 'คัดลอกลิงก์',
    en: 'Copy link',
    jp: 'リンクをコピー',
  },
  glossaryCopied: {
    th: 'คัดลอกแล้ว',
    en: 'Copied',
    jp: 'コピー済み',
  },
  glossaryEmptyTitle: {
    th: 'ไม่พบคำศัพท์ที่ตรงกับคำค้นหา',
    en: 'No glossary terms match your search',
    jp: '一致する用語が見つかりませんでした',
  },
  glossaryClear: {
    th: 'ล้างการค้นหา',
    en: 'Clear search',
    jp: '検索をクリア',
  },
  glossaryCountLabel: {
    th: 'รายการ',
    en: 'terms',
    jp: '語',
  },
  subNavAria: {
    th: 'หัวข้อย่อยของบทที่ 1',
    en: 'Chapter 1 subsections',
    jp: '第1章のサブセクション',
  },
  ganttFilterAria: {
    th: 'ตัวกรองระยะเวลาแผนการดำเนินงาน',
    en: 'Filter Gantt phases',
    jp: 'ガントチャートのフェーズ絞り込み',
  },
};

const PHASE_BAR_STYLES: Record<
  number,
  { bar: string; badge: string; soft: string; border: string; dot: string }
> = {
  1: {
    bar: 'bg-gradient-to-r from-[#0B4F3A] to-[#0F6E50] dark:from-[#059669] dark:to-[#10B981] text-white',
    badge:
      'bg-[#EBF6F1] dark:bg-[#10B981]/15 text-[#0B4F3A] dark:text-[#34D399] border-[#C2D9CE] dark:border-[#34D399]/35',
    soft: 'bg-[#EBF6F1]/70 dark:bg-[#122922]',
    border: 'border-[#0B4F3A]/30 dark:border-[#34D399]/40',
    dot: 'bg-[#0B4F3A] dark:bg-[#34D399]',
  },
  2: {
    bar: 'bg-gradient-to-r from-[#059669] to-[#10B981] dark:from-[#10B981] dark:to-[#34D399] text-white dark:text-[#052219]',
    badge:
      'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/35',
    soft: 'bg-emerald-50/60 dark:bg-[#112720]',
    border: 'border-emerald-300 dark:border-emerald-500/40',
    dot: 'bg-[#10B981]',
  },
  3: {
    bar: 'bg-gradient-to-r from-[#0D9488] to-[#14B8A6] text-white',
    badge:
      'bg-teal-50 dark:bg-teal-500/15 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-500/35',
    soft: 'bg-teal-50/60 dark:bg-[#102624]',
    border: 'border-teal-300 dark:border-teal-500/40',
    dot: 'bg-teal-600 dark:bg-teal-400',
  },
  4: {
    bar: 'bg-gradient-to-r from-[#D97706] to-[#EAB308] dark:from-[#F59E0B] dark:to-[#FBBF24] text-[#0F172A]',
    badge:
      'bg-[#FEF9C3] dark:bg-[#FBBF24]/15 text-[#854D0E] dark:text-[#FDE68A] border-[#FDE047] dark:border-[#FBBF24]/35',
    soft: 'bg-[#FEF9C3]/50 dark:bg-[#231F12]',
    border: 'border-[#EAB308]/50 dark:border-[#FBBF24]/45',
    dot: 'bg-[#EAB308] dark:bg-[#FBBF24]',
  },
  5: {
    bar: 'bg-gradient-to-r from-[#06C755] to-[#16A34A] text-white',
    badge:
      'bg-[#E8FAEE] dark:bg-[#06C755]/15 text-[#057A34] dark:text-[#4ADE80] border-[#9AE6B4] dark:border-[#06C755]/40',
    soft: 'bg-[#E8FAEE]/60 dark:bg-[#0F261A]',
    border: 'border-[#06C755]/40 dark:border-[#4ADE80]/40',
    dot: 'bg-[#06C755]',
  },
  6: {
    bar: 'bg-gradient-to-r from-[#334155] to-[#475569] dark:from-slate-500 dark:to-slate-400 text-white dark:text-slate-950',
    badge:
      'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600',
    soft: 'bg-slate-100/70 dark:bg-slate-800/50',
    border: 'border-slate-300 dark:border-slate-600',
    dot: 'bg-slate-600 dark:bg-slate-400',
  },
};

function renderThemeIcon(name: string) {
  switch (name) {
    case 'Globe':
      return <Globe className="h-5 w-5" />;
    case 'ShieldAlert':
      return <ShieldAlert className="h-5 w-5" />;
    case 'Recycle':
    default:
      return <Recycle className="h-5 w-5" />;
  }
}

function renderObjectiveIcon(name: string) {
  switch (name) {
    case 'SearchCheck':
      return <SearchCheck className="h-5 w-5" />;
    case 'Cpu':
      return <Cpu className="h-5 w-5" />;
    case 'Gauge':
      return <Gauge className="h-5 w-5" />;
    case 'SmilePlus':
    default:
      return <SmilePlus className="h-5 w-5" />;
  }
}

function renderOutcomeIcon(name: string) {
  switch (name) {
    case 'FileSearch':
      return <FileSearch className="h-5 w-5" />;
    case 'Layers':
      return <Layers className="h-5 w-5" />;
    case 'Sparkles':
      return <Sparkles className="h-5 w-5" />;
    case 'TrendingUp':
    default:
      return <TrendingUp className="h-5 w-5" />;
  }
}

function renderPillarIcon(code: string) {
  if (code === '1.3.1') return <MapPin className="h-5 w-5" />;
  if (code === '1.3.2') return <Users className="h-5 w-5" />;
  if (code === '1.3.3.1') return <Cpu className="h-5 w-5" />;
  return <Database className="h-5 w-5" />;
}

function renderRoleIcon(id: UserRoleScope['id']) {
  if (id === 'user') return <User className="h-4 w-4" />;
  if (id === 'partner') return <Store className="h-4 w-4" />;
  return <ShieldCheck className="h-4 w-4" />;
}

export const Chapter1Section: React.FC<Chapter1SectionProps> = ({ onOpenLightbox }) => {
  const { lang, t } = useLanguage();

  // 1.1 Collapsible Academic Preface state
  const [prefaceOpen, setPrefaceOpen] = useState(false);
  const [protoImgError, setProtoImgError] = useState(false);

  // 1.3 Interactive 3-Role Scope Explorer state
  const [activeRoleId, setActiveRoleId] = useState<UserRoleScope['id']>('user');

  // 1.4 Interactive Gantt state
  const [selectedPhase, setSelectedPhase] = useState<number>(0);
  const [activeGanttRow, setActiveGanttRow] = useState<GanttRow | null>(null);

  // 1.6 Interactive Glossary state
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [expandedGlossaryIds, setExpandedGlossaryIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    chapter1Data.glossary.items.forEach((item) => {
      initial[item.id] = true;
    });
    return initial;
  });
  const [copiedGlossaryKey, setCopiedGlossaryKey] = useState<string | null>(null);

  const activeRole = useMemo(
    () =>
      chapter1Data.scope.userRoles.find((r) => r.id === activeRoleId) ??
      chapter1Data.scope.userRoles[0],
    [activeRoleId]
  );

  // Compute group span (min startMonth .. max endMonth) for Gantt group rows
  const groupSpans = useMemo(() => {
    const spans: Record<number, { start: number; end: number }> = {};
    chapter1Data.ganttPlan.rows.forEach((row) => {
      if (!row.isGroup && row.startMonth && row.endMonth) {
        const current = spans[row.phaseGroup];
        if (!current) {
          spans[row.phaseGroup] = { start: row.startMonth, end: row.endMonth };
        } else {
          current.start = Math.min(current.start, row.startMonth);
          current.end = Math.max(current.end, row.endMonth);
        }
      }
    });
    return spans;
  }, []);

  const filteredGanttRows = useMemo(() => {
    if (selectedPhase === 0) return chapter1Data.ganttPlan.rows;
    return chapter1Data.ganttPlan.rows.filter((row) => row.phaseGroup === selectedPhase);
  }, [selectedPhase]);

  const leafTaskCount = useMemo(
    () => filteredGanttRows.filter((row) => !row.isGroup).length,
    [filteredGanttRows]
  );

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return chapter1Data.glossary.items;
    return chapter1Data.glossary.items.filter((item) => {
      const haystack = [
        item.code,
        item.term.th,
        item.term.en,
        item.term.jp,
        item.shortTag.th,
        item.shortTag.en,
        item.shortTag.jp,
        item.definition.th,
        item.definition.en,
        item.definition.jp,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [glossaryQuery]);

  const formatMonthSpan = (start: number, end: number) => {
    const mStart = chapter1Data.ganttPlan.months[start - 1];
    const mEnd = chapter1Data.ganttPlan.months[end - 1];
    if (!mStart || !mEnd) return '';
    if (start === end) return t(mStart.label);
    return `${t(mStart.label)} – ${t(mEnd.label)}`;
  };

  const formatDuration = (start: number, end: number) => {
    const count = end - start + 1;
    if (count === 1) return t(CH1_UI.ganttMonthUnit.singular);
    return lang === 'jp'
      ? `${count}${CH1_UI.ganttMonthUnit.plural.jp}`
      : `${count} ${t(CH1_UI.ganttMonthUnit.plural)}`;
  };

  const handleToggleGlossary = (id: string) => {
    setExpandedGlossaryIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExpandAllGlossary = (expand: boolean) => {
    const next: Record<string, boolean> = {};
    chapter1Data.glossary.items.forEach((item) => {
      next[item.id] = expand;
    });
    setExpandedGlossaryIds(next);
  };

  const handleCopyGlossary = async (key: string, value: string, hashId?: string) => {
    try {
      let textToCopy = value;
      if (hashId) {
        const url = new URL(window.location.href);
        url.hash = hashId;
        textToCopy = url.toString();
      }
      await navigator.clipboard.writeText(textToCopy);
      setCopiedGlossaryKey(key);
      window.setTimeout(() => setCopiedGlossaryKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      if (hashId) {
        window.location.hash = hashId;
      }
    }
  };

  // Build the 4 bold impact metric cards for 1.1:
  // 26.95M tons/yr, 73,840 tons/day, 11–12% plastic, + Dengue Ordinance B.E. 2558
  const impactStats = useMemo(() => {
    const [annual, daily, plastic] = chapter1Data.background.stats;
    return [
      {
        id: annual.id,
        value: annual.value,
        label: annual.label,
        detail: annual.detail,
        icon: Globe,
        tone: 'forest' as const,
      },
      {
        id: daily.id,
        value: daily.value,
        label: daily.label,
        detail: daily.detail,
        icon: TrendingUp,
        tone: 'emerald' as const,
      },
      {
        id: plastic.id,
        value: plastic.value,
        label: plastic.label,
        detail: plastic.detail,
        icon: Recycle,
        tone: 'amber' as const,
      },
      {
        id: 'dengue-ordinance-2558',
        value: CH1_UI.ordinanceStat.value,
        label: CH1_UI.ordinanceStat.label,
        detail: CH1_UI.ordinanceStat.detail,
        icon: AlertTriangle,
        tone: 'alert' as const,
      },
    ];
  }, []);

  const rewardRuleStat = chapter1Data.background.stats[3];

  const OBJECTIVE_STYLES = [
    {
      ring: 'border-t-4 border-t-[#0B4F3A] dark:border-t-[#34D399]',
      badge: 'eco-accent-btn',
      iconBox:
        'bg-[#EBF6F1] dark:bg-[#142721] text-[#0B4F3A] dark:text-[#34D399] border-[#C2D9CE] dark:border-[#2E5649]',
    },
    {
      ring: 'border-t-4 border-t-[#10B981]',
      badge: 'bg-[#10B981] text-white dark:text-[#052219]',
      iconBox:
        'bg-emerald-50 dark:bg-emerald-500/15 text-[#059669] dark:text-[#34D399] border-emerald-200 dark:border-emerald-500/35',
    },
    {
      ring: 'border-t-4 border-t-[#EAB308] dark:border-t-[#FBBF24]',
      badge: 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]',
      iconBox:
        'bg-[#FEF9C3] dark:bg-[#FBBF24]/15 text-[#854D0E] dark:text-[#FDE68A] border-[#FDE047] dark:border-[#FBBF24]/35',
    },
    {
      ring: 'border-t-4 border-t-[#06C755]',
      badge: 'bg-[#06C755] text-white',
      iconBox:
        'bg-[#E8FAEE] dark:bg-[#06C755]/15 text-[#057A34] dark:text-[#4ADE80] border-[#9AE6B4] dark:border-[#06C755]/40',
    },
  ];

  const ROLE_THEME: Record<
    UserRoleScope['id'],
    { activeTab: string; badge: string; panelBorder: string; checkBg: string; highlightBg: string }
  > = {
    user: {
      activeTab: 'eco-accent-btn border-transparent shadow-sm',
      badge:
        'bg-[#EBF6F1] dark:bg-[#10B981]/15 text-[#0B4F3A] dark:text-[#34D399] border-[#C2D9CE] dark:border-[#34D399]/35',
      panelBorder: 'border-[#C2D9CE] dark:border-[#2E5649]',
      checkBg: 'bg-[#EBF6F1] dark:bg-[#10B981]/20 text-[#0B4F3A] dark:text-[#34D399]',
      highlightBg:
        'bg-[#EBF6F1]/80 dark:bg-[#10B981]/15 border-[#C2D9CE] dark:border-[#34D399]/35 text-[#0B4F3A] dark:text-[#6EE7B7]',
    },
    partner: {
      activeTab:
        'bg-[#854D0E] dark:bg-[#FBBF24] text-white dark:text-[#1C1003] border-[#854D0E] dark:border-[#FBBF24] shadow-sm',
      badge:
        'bg-[#FEF9C3] dark:bg-[#FBBF24]/15 text-[#854D0E] dark:text-[#FDE68A] border-[#FDE047] dark:border-[#FBBF24]/35',
      panelBorder: 'border-[#FDE047] dark:border-[#FBBF24]/35',
      checkBg: 'bg-[#FEF9C3] dark:bg-[#FBBF24]/20 text-[#854D0E] dark:text-[#FDE68A]',
      highlightBg:
        'bg-[#FEF9C3]/70 dark:bg-[#FBBF24]/15 border-[#FDE047] dark:border-[#FBBF24]/35 text-[#854D0E] dark:text-[#FDE68A]',
    },
    admin: {
      activeTab:
        'bg-[#0F172A] dark:bg-[#14B8A6] text-white dark:text-[#042024] border-[#0F172A] dark:border-[#14B8A6] shadow-sm',
      badge:
        'bg-teal-50 dark:bg-teal-500/15 text-teal-900 dark:text-teal-300 border-teal-200 dark:border-teal-500/35',
      panelBorder: 'border-teal-200 dark:border-teal-500/35',
      checkBg: 'bg-teal-50 dark:bg-teal-500/20 text-teal-800 dark:text-teal-300',
      highlightBg:
        'bg-teal-50/80 dark:bg-teal-500/15 border-teal-200 dark:border-teal-500/35 text-teal-900 dark:text-teal-200',
    },
  };

  return (
    <section id="chapter-1" data-section-anchor className="scroll-mt-24 space-y-14">
      <div>
        <SectionHeader
          id="chapter-1"
          numberBadge="01"
          chapterLabel={{ th: 'บทที่ 1', en: 'Chapter 1', jp: '第1章' }}
          title={chapter1Data.title}
          subtitle={chapter1Data.subtitle}
          accent="emerald"
        />

        {/* Quick Chapter 1 Sub-anchor Pill Bar */}
        <nav
          aria-label={t(CH1_UI.subNavAria)}
          className="no-print -mt-3 flex flex-wrap items-center gap-2"
        >
          {SUB_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-1.5 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] shadow-2xs transition-colors hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#142721] hover:text-[#0B4F3A] dark:hover:text-[#34D399]"
            >
              <span className="font-mono text-[11px] font-bold text-[#10B981] dark:text-[#34D399]">
                {item.code}
              </span>
              <span>{t(item.label)}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* ====================================================================
          1.1 BACKGROUND & PROBLEM
         ==================================================================== */}
      <div id="ch1-background" data-section-anchor className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eco-accent-btn inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-bold">
            {chapter1Data.background.sectionCode}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5]">
            {t(chapter1Data.background.title)}
          </h3>
        </div>

        {/* 4 Bold Impact Metric Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat) => {
            const Icon = stat.icon;
            const toneStyles =
              stat.tone === 'forest'
                ? {
                    val: 'text-[#0B4F3A] dark:text-[#34D399]',
                    iconBg:
                      'bg-[#EBF6F1] dark:bg-[#142721] text-[#0B4F3A] dark:text-[#34D399] border-[#C2D9CE] dark:border-[#2E5649]',
                    topBar: 'bg-[#0B4F3A] dark:bg-[#34D399]',
                  }
                : stat.tone === 'emerald'
                  ? {
                      val: 'text-[#059669] dark:text-[#6EE7B7]',
                      iconBg:
                        'bg-emerald-50 dark:bg-emerald-500/15 text-[#059669] dark:text-[#34D399] border-emerald-200 dark:border-emerald-500/35',
                      topBar: 'bg-[#10B981]',
                    }
                  : stat.tone === 'amber'
                    ? {
                        val: 'text-[#A16207] dark:text-[#FBBF24]',
                        iconBg:
                          'bg-[#FEF9C3] dark:bg-[#FBBF24]/15 text-[#854D0E] dark:text-[#FDE68A] border-[#FDE047] dark:border-[#FBBF24]/35',
                        topBar: 'bg-[#EAB308] dark:bg-[#FBBF24]',
                      }
                    : {
                        val: 'text-rose-700 dark:text-rose-400',
                        iconBg:
                          'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/35',
                        topBar: 'bg-rose-600 dark:bg-rose-500',
                      };

            return (
              <div
                key={stat.id}
                className="eco-card eco-card-interactive relative overflow-hidden p-5 flex flex-col justify-between"
              >
                <div className={`absolute inset-x-0 top-0 h-1 ${toneStyles.topBar}`} />
                <div className="flex items-start justify-between gap-3 pt-1">
                  <div
                    className={`font-mono text-2xl sm:text-[1.6rem] font-extrabold tracking-tight leading-tight ${toneStyles.val}`}
                  >
                    {t(stat.value)}
                  </div>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${toneStyles.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="mt-4 border-t border-[#DDE9E3]/70 dark:border-[#1F3B32] pt-3">
                  <div className="text-sm font-bold text-[#0F172A] dark:text-[#ECFDF5] leading-snug">
                    {t(stat.label)}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t(stat.detail)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reward Rule Solution Highlight Ribbon (preserves chapter1Data.background.stats[3]) */}
        {rewardRuleStat && (
          <div className="rounded-2xl border border-[#B5F0C8] dark:border-[#06C755]/35 bg-gradient-to-r from-[#EBF6F1] via-white to-[#E8FAEE] dark:from-[#0E1F19] dark:via-[#0E1C18] dark:to-[#0C2217] px-5 py-4 shadow-2xs">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#06C755] text-white shadow-xs">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#057A34] dark:text-[#4ADE80]">
                    {t(CH1_UI.rewardBannerTag)}
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="font-mono text-lg font-extrabold text-[#0B4F3A] dark:text-[#34D399]">
                      {t(rewardRuleStat.value)}
                    </span>
                    <span className="text-sm font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                      • {t(rewardRuleStat.label)}
                    </span>
                  </div>
                </div>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(rewardRuleStat.detail)}
              </p>
            </div>
          </div>
        )}

        {/* 3 Thematic Story Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {chapter1Data.background.themes.map((theme, idx) => {
            const accent =
              idx === 0
                ? {
                    badge:
                      'bg-[#EBF6F1] dark:bg-[#10B981]/15 text-[#0B4F3A] dark:text-[#34D399] border-[#C2D9CE] dark:border-[#34D399]/35',
                    icon: 'bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219]',
                    check: 'text-[#0B4F3A] dark:text-[#34D399]',
                  }
                : idx === 1
                  ? {
                      badge:
                        'bg-[#FEF9C3] dark:bg-[#FBBF24]/15 text-[#854D0E] dark:text-[#FDE68A] border-[#FDE047] dark:border-[#FBBF24]/35',
                      icon: 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]',
                      check: 'text-[#854D0E] dark:text-[#FBBF24]',
                    }
                  : {
                      badge:
                        'bg-[#E8FAEE] dark:bg-[#06C755]/15 text-[#057A34] dark:text-[#4ADE80] border-[#9AE6B4] dark:border-[#06C755]/40',
                      icon: 'bg-[#06C755] text-white',
                      check: 'text-[#057A34] dark:text-[#4ADE80]',
                    };

            return (
              <article
                key={theme.id}
                className="eco-card eco-card-interactive flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold ${accent.badge}`}
                    >
                      {t(theme.badge)}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-2xs ${accent.icon}`}
                    >
                      {renderThemeIcon(theme.icon)}
                    </span>
                  </div>
                  <h4 className="mt-4 text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5] leading-snug">
                    {t(theme.title)}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t(theme.body)}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#DDE9E3]/80 dark:border-[#1F3B32] pt-4">
                  {theme.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs font-semibold text-[#0F172A] dark:text-[#ECFDF5]"
                    >
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accent.check}`} />
                      <span className="leading-snug">{t(hl)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Collapsible Academic Preface */}
        <div className="eco-card overflow-hidden">
          <button
            type="button"
            onClick={() => setPrefaceOpen((prev) => !prev)}
            aria-expanded={prefaceOpen}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#F7FAF8] dark:hover:bg-[#142721] cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF6F1] dark:bg-[#142721] text-[#0B4F3A] dark:text-[#34D399] border border-[#C2D9CE] dark:border-[#2E5649]">
                <BookOpen className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(CH1_UI.prefaceHeading)}
                </div>
                <div className="truncate text-xs text-[#475569] dark:text-[#94A3B8]">
                  {t(projectMeta.university)} • {t(projectMeta.academicYear)}
                </div>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] px-3 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
              <span className="hidden sm:inline">
                {prefaceOpen ? t(CH1_UI.prefaceToggleHide) : t(CH1_UI.prefaceToggleShow)}
              </span>
              {prefaceOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </span>
          </button>

          {prefaceOpen && (
            <div className="animate-eco-fade-up border-t border-[#DDE9E3] dark:border-[#1F3B32] bg-[#FCFDFC] dark:bg-[#0A1612] px-6 py-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left: Preface Text & Institutional Info */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF6F1] dark:bg-[#142721] border border-transparent dark:border-[#2E5649] px-3 py-1 font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {t(projectMeta.program)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-[#142721] px-3 py-1 font-semibold text-[#475569] dark:text-[#CBD5E1]">
                      <MapPin className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                      {t(projectMeta.location)}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    {t(projectMeta.degree)} • {t(projectMeta.faculty)}
                  </p>

                  <div className="space-y-3 border-l-2 border-[#10B981] dark:border-[#34D399] pl-4">
                    {projectMeta.preface.map((para, idx) => (
                      <p key={idx} className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                        {t(para)}
                      </p>
                    ))}
                  </div>

                  {/* Authors Strip */}
                  <div className="pt-2">
                    <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      {t(CH1_UI.authorsLabel)}
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {projectMeta.authors.map((author) => (
                        <div
                          key={author.id}
                          className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3.5 py-2.5"
                        >
                          <div className="text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                            {t(author.name)}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#0B4F3A] dark:text-[#34D399]">
                            {author.studentId}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                            {t(author.role)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Clickable Prototype Photo Card opening Lightbox */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-2.5 shadow-2xs">
                    {!protoImgError ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            src: 'assets/portfolio/portfolio-4.jpg',
                            figureNo: 'VRU 2569',
                            caption: CH1_UI.prefacePrototypeCaption,
                          })
                        }
                        className="group relative block w-full overflow-hidden rounded-lg bg-[#EBF6F1] dark:bg-[#142721] text-left cursor-pointer"
                      >
                        <img
                          src="assets/portfolio/portfolio-4.jpg"
                          alt={t(CH1_UI.prefacePrototypeCaption)}
                          onError={() => setProtoImgError(true)}
                          className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="no-print absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs group-hover:bg-[#0B4F3A]">
                          <Maximize2 className="h-3 w-3" />
                          {t(CH1_UI.prefaceZoomHint)}
                        </span>
                      </button>
                    ) : (
                      <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg bg-[#EBF6F1] dark:bg-[#142721] p-4 text-center">
                        <Recycle className="h-8 w-8 text-[#0B4F3A] dark:text-[#34D399]" />
                        <span className="mt-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                          {t(projectMeta.shortName)}
                        </span>
                      </div>
                    )}
                    <p className="mt-2.5 px-1 text-[11px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {t(CH1_UI.prefacePrototypeCaption)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          1.2 PROJECT OBJECTIVES (1.2.1 – 1.2.4)
         ==================================================================== */}
      <div id="ch1-objectives" data-section-anchor className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eco-accent-btn inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-bold">
            {chapter1Data.objectives.sectionCode}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5]">
            {t(chapter1Data.objectives.title)}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {chapter1Data.objectives.items.map((obj, idx) => {
            const style = OBJECTIVE_STYLES[idx % OBJECTIVE_STYLES.length];
            return (
              <div
                key={obj.code}
                className={`eco-card eco-card-interactive p-6 ${style.ring}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold ${style.badge}`}
                    >
                      {obj.code}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#64748B] dark:text-[#94A3B8]">
                      0{idx + 1} / 04
                    </span>
                  </div>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.iconBox}`}
                  >
                    {renderObjectiveIcon(obj.icon)}
                  </span>
                </div>
                <h4 className="mt-4 text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5] leading-snug">
                  {t(obj.shortTitle)}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(obj.description)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          1.3 PROJECT SCOPE + INTERACTIVE 3-ROLE SCOPE EXPLORER
         ==================================================================== */}
      <div id="ch1-scope" data-section-anchor className="scroll-mt-24 space-y-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eco-accent-btn inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-bold">
            {chapter1Data.scope.sectionCode}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5]">
            {t(chapter1Data.scope.title)}
          </h3>
        </div>

        {/* 4 Scope Summary Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {chapter1Data.scope.pillars.map((pillar) => (
            <div key={pillar.code} className="eco-card eco-card-interactive p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#142721] text-[#0B4F3A] dark:text-[#34D399]">
                  {renderPillarIcon(pillar.code)}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#EBF6F1] dark:bg-[#142721] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      {pillar.code}
                    </span>
                    <h4 className="text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                      {t(pillar.title)}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#1E293B] dark:text-[#E2E8F0] leading-snug">
                    {t(pillar.summary)}
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2 border-t border-[#DDE9E3]/70 dark:border-[#1F3B32] pt-3.5">
                {pillar.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981] dark:bg-[#34D399]" />
                    <span>{t(detail)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Interactive 3-Role Scope Explorer */}
        <div className="eco-card overflow-hidden p-6 sm:p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h4 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                {t(CH1_UI.roleExplorerTitle)}
              </h4>
              <p className="mt-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
                {t(CH1_UI.roleExplorerSubtitle)}
              </p>
            </div>

            {/* 3 Role Tabs */}
            <div
              role="tablist"
              aria-label={t(CH1_UI.roleExplorerTitle)}
              className="flex flex-wrap items-center gap-2"
            >
              {chapter1Data.scope.userRoles.map((role) => {
                const isActive = role.id === activeRole.id;
                const theme = ROLE_THEME[role.id];
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    id={`role-tab-${role.id}`}
                    aria-selected={isActive}
                    aria-controls={`role-panel-${role.id}`}
                    onClick={() => setActiveRoleId(role.id)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? theme.activeTab
                        : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#334155] dark:text-[#CBD5E1] hover:border-[#C2D9CE] dark:hover:border-[#34D399] hover:bg-white dark:hover:bg-[#19322A]'
                    }`}
                  >
                    {renderRoleIcon(role.id)}
                    <span>{t(CH1_UI.roleTabShort[role.id])}</span>
                    <span
                      className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 font-mono text-[11px] font-extrabold ${
                        isActive
                          ? 'bg-black/15 dark:bg-black/25 text-current'
                          : 'bg-white dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399] border border-[#DDE9E3] dark:border-[#1F3B32]'
                      }`}
                    >
                      {role.capabilities.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Role Panel */}
          <div
            key={activeRole.id}
            id={`role-panel-${activeRole.id}`}
            role="tabpanel"
            aria-labelledby={`role-tab-${activeRole.id}`}
            className={`animate-eco-fade-up mt-6 rounded-2xl border bg-[#FCFDFC] dark:bg-[#0A1612] p-5 sm:p-6 ${ROLE_THEME[activeRole.id].panelBorder}`}
          >
            {/* Role Header Bar */}
            <div className="flex flex-col gap-3 border-b border-[#DDE9E3] dark:border-[#1F3B32] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-bold text-base ${ROLE_THEME[activeRole.id].badge}`}
                >
                  {activeRole.thaiOrder}
                </span>
                <div>
                  <h5 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(activeRole.title)}
                  </h5>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]">
                    {t(activeRole.subtitle)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-1.5 text-xs font-semibold text-[#334155] dark:text-[#CBD5E1]">
                  <span className="text-[#64748B] dark:text-[#94A3B8]">
                    {t(CH1_UI.channelLabel)}:
                  </span>
                  <span className="font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(activeRole.channel)}
                  </span>
                </span>
                <span
                  className={`inline-flex items-center rounded-lg border px-2.5 py-1.5 font-mono text-xs font-extrabold ${ROLE_THEME[activeRole.id].badge}`}
                >
                  {activeRole.capabilities.length} {t(CH1_UI.capabilitiesUnit)}
                </span>
              </div>
            </div>

            {/* Animated Capability Checklist */}
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {activeRole.capabilities.map((cap, idx) => (
                <div
                  key={`${activeRole.id}-${idx}`}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className="animate-eco-fade-up flex items-start gap-3 rounded-xl border border-[#DDE9E3]/90 dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3.5 transition-colors hover:border-[#10B981] dark:hover:border-[#34D399]"
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-extrabold ${ROLE_THEME[activeRole.id].checkBg}`}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-[#1E293B] dark:text-[#E2E8F0]">
                    {t(cap)}
                  </span>
                </div>
              ))}
            </div>

            {/* Role Highlight Strip */}
            <div
              className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold ${ROLE_THEME[activeRole.id].highlightBg}`}
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{t(CH1_UI.roleHighlightBadge[activeRole.id])}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          1.4 10-MONTH PROJECT PLAN — INTERACTIVE GANTT CHART (TABLE 1.4.1)
         ==================================================================== */}
      <div id="ch1-gantt" data-section-anchor className="scroll-mt-24 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eco-accent-btn inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-bold">
              {chapter1Data.ganttPlan.sectionCode}
            </span>
            <span className="eco-accent-pill inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold">
              <Calendar className="h-3.5 w-3.5" />
              {t(chapter1Data.ganttPlan.tableNo)}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5]">
              {t(chapter1Data.ganttPlan.title)}
            </h3>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-1 font-mono text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
            {leafTaskCount} {t(CH1_UI.ganttTasksShown)}
          </span>
        </div>

        {/* Phase Filter Pills */}
        <div
          className="no-print flex flex-wrap items-center gap-2"
          role="group"
          aria-label={t(CH1_UI.ganttFilterAria)}
        >
          {CH1_UI.ganttPhases.map((phase) => {
            const isSelected = selectedPhase === phase.id;
            const dotClass =
              phase.id === 0
                ? 'bg-[#0B4F3A] dark:bg-[#34D399]'
                : PHASE_BAR_STYLES[phase.id]?.dot ?? 'bg-[#0B4F3A]';
            return (
              <button
                key={phase.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedPhase(phase.id);
                  setActiveGanttRow(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'eco-accent-btn border-transparent shadow-xs'
                    : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#475569] dark:text-[#CBD5E1] hover:border-[#0B4F3A]/50 dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#142721] hover:text-[#0B4F3A] dark:hover:text-[#34D399]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${isSelected ? 'bg-[#EAB308] dark:bg-[#052219]' : dotClass}`}
                />
                <span>{t(phase.label)}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Gantt Chart Card */}
        <div className="eco-card overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] px-4 py-2.5 text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#0B4F3A] dark:text-[#34D399]" />
              {t(CH1_UI.ganttScrollHint)}
            </span>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[820px]">
              {/* Header Row */}
              <div className="grid grid-cols-[minmax(280px,1.8fr)_repeat(10,minmax(44px,1fr))_88px] border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#EBF6F1]/70 dark:bg-[#122922] text-xs font-extrabold text-[#0B4F3A] dark:text-[#34D399]">
                <div className="sticky left-0 z-10 border-r border-[#DDE9E3] dark:border-[#1F3B32] bg-[#EBF6F1] dark:bg-[#122922] px-4 py-3">
                  {t(CH1_UI.ganttActivityCol)}
                </div>
                {chapter1Data.ganttPlan.months.map((m) => (
                  <div
                    key={m.number}
                    className="flex flex-col items-center justify-center border-r border-[#DDE9E3]/70 dark:border-[#1F3B32]/80 px-1 py-2.5 text-center"
                    title={t(m.label)}
                  >
                    <span className="font-mono text-[11px] font-extrabold">{t(m.shortLabel)}</span>
                  </div>
                ))}
                <div className="flex items-center justify-center px-2 py-2.5 text-center text-[11px]">
                  {t(CH1_UI.ganttDurationCol)}
                </div>
              </div>

              {/* Gantt Rows */}
              <div className="divide-y divide-[#DDE9E3]/70 dark:divide-[#1F3B32]/80">
                {filteredGanttRows.map((row, rowIndex) => {
                  const style = PHASE_BAR_STYLES[row.phaseGroup] ?? PHASE_BAR_STYLES[1];
                  const isActiveRow = activeGanttRow?.id === row.id;

                  if (row.isGroup) {
                    const span = groupSpans[row.phaseGroup];
                    return (
                      <div
                        key={row.id}
                        className={`grid grid-cols-[minmax(280px,1.8fr)_repeat(10,minmax(44px,1fr))_88px] items-center ${style.soft}`}
                      >
                        <div className="sticky left-0 z-10 border-r border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F2F8F5] dark:bg-[#11241E] px-4 py-2.5 text-xs sm:text-[13px] font-extrabold text-[#0B4F3A] dark:text-[#34D399]">
                          {t(row.title)}
                        </div>
                        <div className="relative col-span-10 grid grid-cols-10 h-full items-center py-2">
                          {Array.from({ length: 10 }).map((_, i) => (
                            <div
                              key={i}
                              className="h-full border-r border-[#DDE9E3]/40 dark:border-[#1F3B32]/50 last:border-r-0"
                            />
                          ))}
                          {span && (
                            <div
                              style={{
                                gridColumn: `${span.start} / ${span.end + 1}`,
                              }}
                              className={`pointer-events-none absolute inset-y-2.5 left-1 right-1 rounded-full border border-dashed ${style.border} bg-white/50 dark:bg-white/5`}
                            />
                          )}
                        </div>
                        <div className="px-2 py-2 text-center font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                          {span ? formatDuration(span.start, span.end) : '—'}
                        </div>
                      </div>
                    );
                  }

                  const start = row.startMonth ?? 1;
                  const end = row.endMonth ?? start;
                  const isIndented = row.code.includes('.');
                  const tooltipVertical = rowIndex < 2 ? 'top-full mt-2' : 'bottom-full mb-2';
                  const tooltipHorizontal =
                    start <= 2 ? 'left-0' : end >= 9 ? 'right-0' : 'left-1/2 -translate-x-1/2';

                  return (
                    <div
                      key={row.id}
                      tabIndex={0}
                      onMouseEnter={() => setActiveGanttRow(row)}
                      onFocus={() => setActiveGanttRow(row)}
                      onClick={() => setActiveGanttRow(row)}
                      className={`group grid grid-cols-[minmax(280px,1.8fr)_repeat(10,minmax(44px,1fr))_88px] items-center transition-colors cursor-pointer ${
                        isActiveRow
                          ? 'bg-[#EBF6F1]/55 dark:bg-[#142C24]'
                          : 'bg-white dark:bg-[#0E1C18] hover:bg-[#F7FAF8] dark:hover:bg-[#132620]'
                      }`}
                    >
                      {/* Activity Label */}
                      <div
                        className={`sticky left-0 z-10 border-r border-[#DDE9E3] dark:border-[#1F3B32] px-4 py-2.5 text-xs leading-snug transition-colors ${
                          isActiveRow
                            ? 'bg-[#EBF6F1] dark:bg-[#142C24] font-bold text-[#0B4F3A] dark:text-[#34D399]'
                            : 'bg-white dark:bg-[#0E1C18] group-hover:bg-[#F7FAF8] dark:group-hover:bg-[#132620] text-[#1E293B] dark:text-[#CBD5E1]'
                        } ${isIndented ? 'pl-7' : 'font-bold text-[#0F172A] dark:text-[#ECFDF5]'}`}
                      >
                        {t(row.title)}
                      </div>

                      {/* 10-Month Timeline Track */}
                      <div className="relative col-span-10 grid grid-cols-10 items-center h-full">
                        {Array.from({ length: 10 }).map((_, idx) => (
                          <div
                            key={idx}
                            className="h-10 border-r border-[#DDE9E3]/50 dark:border-[#1F3B32]/60 last:border-r-0"
                          />
                        ))}

                        {/* Positioned Task Bar with Hover Tooltip */}
                        <div
                          style={{
                            left: `${((start - 1) / 10) * 100}%`,
                            width: `${((end - start + 1) / 10) * 100}%`,
                          }}
                          className="absolute top-1/2 -translate-y-1/2 px-1"
                        >
                          <div
                            className={`relative flex h-6 items-center justify-center rounded-full px-2 font-mono text-[10px] font-extrabold shadow-2xs transition-transform duration-200 ${style.bar} ${
                              isActiveRow
                                ? 'scale-[1.03] ring-2 ring-[#0B4F3A]/30 dark:ring-[#34D399]/50'
                                : 'group-hover:scale-[1.02]'
                            }`}
                          >
                            <span className="truncate">
                              {start === end
                                ? t(chapter1Data.ganttPlan.months[start - 1].shortLabel)
                                : `${t(chapter1Data.ganttPlan.months[start - 1].shortLabel)}→${t(chapter1Data.ganttPlan.months[end - 1].shortLabel)}`}
                            </span>

                            {/* Hover Tooltip Bubble (edge-aware so never clipped) */}
                            <div
                              className={`pointer-events-none invisible absolute z-30 whitespace-nowrap rounded-lg bg-[#0F172A] dark:bg-[#142721] dark:border dark:border-[#34D399]/40 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100 group-focus:visible group-focus:opacity-100 ${tooltipVertical} ${tooltipHorizontal}`}
                            >
                              <span className="font-mono text-[#34D399]">{row.code}</span>
                              {' • '}
                              {formatMonthSpan(start, end)} ({formatDuration(start, end)})
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Duration Column */}
                      <div className="px-2 py-2 text-center font-mono text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                        {formatDuration(start, end)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pinned Interactive Inspector Bar (accessible on mobile & desktop) */}
          <div className="border-t border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] px-4 py-3 text-xs">
            {activeGanttRow && activeGanttRow.startMonth && activeGanttRow.endMonth ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${
                      (PHASE_BAR_STYLES[activeGanttRow.phaseGroup] ?? PHASE_BAR_STYLES[1]).badge
                    }`}
                  >
                    {activeGanttRow.code}
                  </span>
                  <span className="font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(activeGanttRow.title)}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  <span>{formatMonthSpan(activeGanttRow.startMonth, activeGanttRow.endMonth)}</span>
                  <span className="rounded-full bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-0.5 text-[11px]">
                    {formatDuration(activeGanttRow.startMonth, activeGanttRow.endMonth)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-[#64748B] dark:text-[#94A3B8]">
                {t(CH1_UI.ganttSelectedPrompt)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ====================================================================
          1.5 EXPECTED OUTCOMES (1.5.1 – 1.5.4)
         ==================================================================== */}
      <div id="ch1-outcomes" data-section-anchor className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eco-accent-btn inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-bold">
            {chapter1Data.expectedOutcomes.sectionCode}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5]">
            {t(chapter1Data.expectedOutcomes.title)}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {chapter1Data.expectedOutcomes.items.map((item, idx) => (
            <div
              key={item.code}
              className="eco-card eco-card-interactive flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-1 font-mono text-xs font-extrabold text-[#0B4F3A] dark:text-[#34D399]">
                    {item.code}
                  </span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      idx % 2 === 0
                        ? 'eco-accent-btn'
                        : 'bg-[#10B981] text-white dark:text-[#052219]'
                    }`}
                  >
                    {renderOutcomeIcon(item.icon)}
                  </span>
                </div>
                <h4 className="mt-4 text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5] leading-snug">
                  {t(item.title)}
                </h4>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(item.description)}
                </p>
              </div>
              <div className="mt-4 h-1 w-12 rounded-full eco-accent-bar" />
            </div>
          ))}
        </div>
      </div>

      {/* ====================================================================
          1.6 GLOSSARY / DEFINITIONS (1.6.1 – 1.6.7)
         ==================================================================== */}
      <div id="ch1-glossary" data-section-anchor className="scroll-mt-24 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eco-accent-btn inline-flex items-center rounded-lg px-2.5 py-1 font-mono text-xs font-bold">
              {chapter1Data.glossary.sectionCode}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5]">
              {t(chapter1Data.glossary.title)}
            </h3>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-1 font-mono text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
            {filteredGlossary.length} / {chapter1Data.glossary.items.length}{' '}
            {t(CH1_UI.glossaryCountLabel)}
          </span>
        </div>

        {/* Search & Expand/Collapse Controls */}
        <div className="no-print flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]" />
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={t(CH1_UI.glossarySearchPlaceholder)}
              aria-label={t(CH1_UI.glossarySearchPlaceholder)}
              className="w-full rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] py-2.5 pl-10 pr-10 text-sm text-[#0F172A] dark:text-[#ECFDF5] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] shadow-2xs transition-colors focus:border-[#0B4F3A] dark:focus:border-[#34D399] focus:outline-none"
            />
            {glossaryQuery && (
              <button
                type="button"
                onClick={() => setGlossaryQuery('')}
                aria-label={t(CH1_UI.glossaryClear)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#64748B] dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#142721] hover:text-[#0F172A] dark:hover:text-[#ECFDF5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleExpandAllGlossary(true)}
              className="rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:bg-[#EBF6F1] dark:hover:bg-[#142721] cursor-pointer"
            >
              {t(CH1_UI.glossaryExpandAll)}
            </button>
            <button
              type="button"
              onClick={() => handleExpandAllGlossary(false)}
              className="rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-2 text-xs font-bold text-[#475569] dark:text-[#CBD5E1] transition-colors hover:bg-slate-100 dark:hover:bg-[#142721] cursor-pointer"
            >
              {t(CH1_UI.glossaryCollapseAll)}
            </button>
          </div>
        </div>

        {/* Glossary Cards */}
        {filteredGlossary.length === 0 ? (
          <div className="eco-card flex flex-col items-center justify-center p-10 text-center">
            <Search className="h-8 w-8 text-[#94A3B8]" />
            <p className="mt-3 text-sm font-bold text-[#0F172A] dark:text-[#ECFDF5]">
              {t(CH1_UI.glossaryEmptyTitle)}
            </p>
            <button
              type="button"
              onClick={() => setGlossaryQuery('')}
              className="eco-accent-btn mt-4 rounded-lg px-4 py-2 text-xs font-bold cursor-pointer"
            >
              {t(CH1_UI.glossaryClear)}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredGlossary.map((item) => {
              const isOpen = !!expandedGlossaryIds[item.id];
              const defCopyKey = `def-${item.id}`;
              const linkCopyKey = `link-${item.id}`;

              return (
                <div
                  key={item.id}
                  id={item.id}
                  data-section-anchor
                  className="eco-card overflow-hidden scroll-mt-24"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleGlossary(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-3 p-5 text-left transition-colors hover:bg-[#F7FAF8] dark:hover:bg-[#142721] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="eco-accent-btn rounded-md px-2 py-0.5 font-mono text-[11px] font-bold">
                          {item.code}
                        </span>
                        <span className="eco-accent-pill rounded-full border px-2.5 py-0.5 text-[11px] font-bold">
                          {t(item.shortTag)}
                        </span>
                      </div>
                      <h4 className="mt-2.5 text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5] leading-snug">
                        {t(item.term)}
                      </h4>
                    </div>
                    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] text-[#475569] dark:text-[#CBD5E1]">
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#DDE9E3]/80 dark:border-[#1F3B32] bg-[#FCFDFC] dark:bg-[#0A1612] px-5 pb-4 pt-3.5">
                      <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {t(item.definition)}
                      </p>

                      <div className="no-print mt-3.5 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyGlossary(
                              defCopyKey,
                              `${item.code} ${t(item.term)}: ${t(item.definition)}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] px-2.5 py-1 text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1] transition-colors hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:text-[#0B4F3A] dark:hover:text-[#34D399] cursor-pointer"
                        >
                          {copiedGlossaryKey === defCopyKey ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                              <span className="text-[#0B4F3A] dark:text-[#34D399]">
                                {t(CH1_UI.glossaryCopied)}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{t(CH1_UI.glossaryCopyDef)}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyGlossary(linkCopyKey, '', item.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] px-2.5 py-1 text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1] transition-colors hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:text-[#0B4F3A] dark:hover:text-[#34D399] cursor-pointer"
                        >
                          {copiedGlossaryKey === linkCopyKey ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                              <span className="text-[#0B4F3A] dark:text-[#34D399]">
                                {t(CH1_UI.glossaryCopied)}
                              </span>
                            </>
                          ) : (
                            <>
                              <Link2 className="h-3.5 w-3.5" />
                              <span>{t(CH1_UI.glossaryCopyLink)}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Chapter1Section;

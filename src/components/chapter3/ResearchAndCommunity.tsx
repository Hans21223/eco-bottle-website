import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileSearch,
  GitFork,
  HeartPulse,
  History,
  MapPin,
  Network,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Wrench,
} from 'lucide-react';
import { LightboxImage, LocalizedText } from '../../types/content';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  CommunityToolItem,
  dataCollectionPhases,
  populationSample,
  researchInstruments,
} from '../../data/chapter3';
import { FigureCard } from './FigureCard';

export interface ResearchAndCommunityProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

const LABELS = {
  subBadge: {
    th: '3.1 – 3.3 ระเบียบวิธีวิจัยและเครื่องมือวิเคราะห์ชุมชน',
    en: '3.1 – 3.3 Research Methodology & Community Field Analysis',
    jp: '3.1 – 3.3 研究手法および地域フィールド分析',
  },
  locationTag: {
    th: 'ชุมชนบางเคียนซอย 9 • ต.บางกระสั้น อ.บางปะอิน จ.พระนครศรีอยุธยา',
    en: 'Bang Khian Soi 9 • Bang Krasan, Bang Pa-in, Phra Nakhon Si Ayutthaya',
    jp: 'バーンキアン・ソイ9 • アユタヤ県バーンパイン郡バーンクラサン地区',
  },
  populationHeading: {
    th: 'ประชากรเป้าหมาย',
    en: 'Target Population',
    jp: '対象母集団',
  },
  totalParticipants: {
    th: 'กลุ่มตัวอย่างทั้งหมด',
    en: 'Total Sample Participants',
    jp: '総サンプル参加者数',
  },
  participantsUnit: {
    th: 'ราย (30 + 3)',
    en: 'Participants (30 + 3)',
    jp: '名（30住民 + 3店舗）',
  },
  samplingRatio: {
    th: 'สัดส่วนกลุ่มตัวอย่างแบบเจาะจง',
    en: 'Purposive Sample Composition',
    jp: '有意抽出サンプル構成比',
  },
  expertsValidated: {
    th: 'ผู้เชี่ยวชาญตรวจสอบ',
    en: 'Experts Validated',
    jp: '専門家検証済み',
  },
  expertsUnit: {
    th: 'ท่าน',
    en: 'Experts',
    jp: '名',
  },
  iocLabel: {
    th: 'ค่าดัชนี IOC',
    en: 'IOC Content Validity',
    jp: 'IOC 内容的妥当性',
  },
  partsUnit: {
    th: 'ตอน',
    en: 'Sections',
    jp: '部構成',
  },
  devStepsTitle: {
    th: 'ขั้นตอนการพัฒนาและตรวจสอบคุณภาพ',
    en: 'Construction & Validation Steps',
    jp: '作成および品質検証ステップ',
  },
  interactiveFlowTitle: {
    th: 'ผังงานแบบโต้ตอบ 9 ขั้นตอน (คลิกแต่ละขั้นเพื่อดูรายละเอียด)',
    en: 'Interactive 9-Step Flowchart (Click any step to inspect)',
    jp: '対話型9ステップ・フローチャート（各ステップをクリック）',
  },
  stepType: {
    start: { th: 'เริ่มต้น', en: 'Start', jp: '開始' },
    process: { th: 'กระบวนการ', en: 'Process', jp: '処理' },
    decision: { th: 'เงื่อนไขตัดสินใจ', en: 'Decision', jp: '判定条件' },
    end: { th: 'สิ้นสุด', en: 'End', jp: '終了' },
  },
  likertLevelsTitle: {
    th: 'เกณฑ์มาตราส่วนประเมินค่า 5 ระดับ (Likert, 1932)',
    en: '5-Level Rating Scale (Likert, 1932)',
    jp: '5段階評価尺度（Likert, 1932）',
  },
  pointsLabel: {
    th: 'คะแนน',
    en: 'Pts',
    jp: '点',
  },
  colNo: { th: 'ข้อ', en: 'No.', jp: 'No.' },
  colDimension: { th: 'ด้านที่ประเมิน', en: 'Evaluation Dimension', jp: '評価側面' },
  colDetail: { th: 'ขอบเขตตัวชี้วัด', en: 'Indicator Scope', jp: '評価指標の範囲' },
  colScale: { th: 'ระดับคะแนน', en: 'Rating Scale', jp: '評価レベル' },
  sixToolsTitle: {
    th: 'เครื่องมือวิเคราะห์ชุมชน 6 ประการ (Interactive Explorer)',
    en: '6 Participatory Community Analysis Tools (Interactive Explorer)',
    jp: '地域参加型分析ツール6種（インタラクティブ探索）',
  },
  sixToolsSub: {
    th: 'เลือกแต่ละเครื่องมือเพื่อชมภาพต้นฉบับจากเล่มรายงานควบคู่กับผลการสังเคราะห์ข้อมูลเชิงโครงสร้าง',
    en: 'Select any tool to inspect the full report figure alongside structured field insights.',
    jp: '各ツールを選択すると、報告書の原本図表と構造化された現地分析結果を並べて確認できます。',
  },
  toolPurpose: { th: 'วัตถุประสงค์', en: 'Analytical Purpose', jp: '分析目的' },
  keyFindings: { th: 'ข้อค้นพบสำคัญภาคสนาม', en: 'Key Field Findings', jp: '主要な現地調査結果' },
  landmarksTitle: { th: 'สถานที่สำคัญและเครือข่ายชุมชน', en: 'Key Landmarks & Community Nodes', jp: '主要拠点・地域ネットワーク' },
  riskZonesTitle: { th: 'จุดเสี่ยงขยะขวดพลาสติกตกค้าง', en: 'Plastic Bottle Waste Risk Zones', jp: 'ペットボトル滞留リスク地点' },
  timelineTitle: { th: 'ลำดับเหตุการณ์ประวัติศาสตร์ 6 ยุคสมัย', en: '6-Era Community History Timeline', jp: '地域史 6時代の変遷タイムライン' },
  turningPointBadge: { th: 'จุดเปลี่ยนสำคัญ (ปัญหาขวดพลาสติก)', en: 'Key Turning Point (Bottle Surge)', jp: '重要転換点（ボトルごみ急増）' },
  orgTitle: { th: 'โครงสร้างการบริหารและเครือข่ายแกนนำ', en: 'Governance Tiers & Civic Networks', jp: '地域運営階層および住民ネットワーク' },
  healthPillarsTitle: { th: '4 องค์ประกอบสุขภาวะชุมชนที่ได้รับผลกระทบ', en: '4 Impacted Community Health Pillars', jp: '影響を受ける4つの地域保健領域' },
  calendarTitle: { th: 'ปฏิทินกิจกรรมและช่วงเวลาขวดพลาสติกสูง', en: 'Seasonal Events & Peak Bottle Periods', jp: '年間行事とボトル消費ピーク時期' },
  fishboneEffectLabel: { th: 'ปัญหาหลัก (Effect)', en: 'Core Problem (Effect)', jp: '中核課題（結果）' },
  fishboneCausesTitle: { th: 'สาเหตุรากเหง้าทั้ง 6 มิติ (6M Root Causes)', en: '6-Dimension Root Causes (Ishikawa)', jp: '6つの根本原因軸（特性要因図）' },
  phaseLabel: { th: 'ระยะที่', en: 'Phase', jp: 'フェーズ' },
  phase1Short: { th: 'ลงพื้นที่ & วิเคราะห์ชุมชน', en: 'Field Study & Analysis', jp: '現地調査・地域分析' },
  phase2Short: { th: 'พัฒนาระบบ & ฮาร์ดแวร์', en: 'System Development', jp: 'システム・実機開発' },
  phase3Short: { th: 'อบรมเชิงปฏิบัติการ & ประเมินผล', en: 'Workshop & Evaluation', jp: 'ワークショップ・評価' },
  phase2MilestonesTitle: { th: 'หมุดหมายสำคัญในการพัฒนา', en: 'Core Development Milestones', jp: '主要な開発マイルストーン' },
  workshopTitle: { th: 'การถ่ายทอดความรู้และสาธิตการใช้งาน', en: 'Community Knowledge Transfer & Workshop', jp: '地域向け技術移転・操作ワークショップ' },
  evalTitle: { th: 'การประเมินผลและการวิเคราะห์ทางสถิติ', en: 'Evaluation & Statistical Interpretation', jp: '満足度評価および統計分析' },
  meanTableTitle: { th: 'เกณฑ์การแปลความหมายค่าเฉลี่ยความพึงพอใจ (5 ระดับ)', en: '5-Tier Mean Score Interpretation Criteria', jp: '平均スコアの5段階解釈基準' },
  meanColRange: { th: 'ช่วงค่าเฉลี่ย (Mean)', en: 'Mean Score Range', jp: '平均値の範囲' },
  meanColMeaning: { th: 'ระดับความพึงพอใจ', en: 'Interpretation Level', jp: '満足度判定レベル' },
  meanColVisual: { th: 'ระดับคะแนน', en: 'Score Band', jp: 'スコア帯' },
} as const;

const TOOL_ICONS = [MapPin, History, Network, HeartPulse, CalendarDays, GitFork];
const TOOL_SHORT_LABELS: LocalizedText[] = [
  { th: '1. แผนที่เดินดิน', en: '1. Walking Map', jp: '1. 踏査マップ' },
  { th: '2. ประวัติศาสตร์', en: '2. History (6 Eras)', jp: '2. 地域史（6時代）' },
  { th: '3. ผังองค์กร', en: '3. Org Chart', jp: '3. 組織構造' },
  { th: '4. ระบบสุขภาพ', en: '4. Health System', jp: '4. 地域保健' },
  { th: '5. ปฏิทินชุมชน', en: '5. Activity Calendar', jp: '5. 活動カレンダー' },
  { th: '6. ผังก้างปลา', en: '6. Fishbone (6D)', jp: '6. 特性要因図' },
];

const INSTRUMENT_ICONS = [Compass, Wrench, Users, Store, ClipboardList];

const LIKERT_BADGE_STYLES: Record<number, string> = {
  5: 'bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219] border-[#0B4F3A] dark:border-[#10B981]',
  4: 'bg-[#10B981] dark:bg-[#34D399]/25 text-white dark:text-[#6EE7B7] border-[#10B981] dark:border-[#34D399]/50',
  3: 'bg-[#EAB308] dark:bg-[#FBBF24]/25 text-[#0F172A] dark:text-[#FDE68A] border-[#EAB308] dark:border-[#FBBF24]/50',
  2: 'bg-orange-100 dark:bg-orange-500/20 text-orange-800 dark:text-orange-200 border-orange-300 dark:border-orange-400/40',
  1: 'bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-400/40',
};

const MEAN_BAR_WIDTHS = ['100%', '84%', '66%', '46%', '28%'];
const MEAN_BAR_COLORS = [
  'bg-[#0B4F3A] dark:bg-[#34D399]',
  'bg-[#10B981]',
  'bg-[#EAB308] dark:bg-[#FBBF24]',
  'bg-orange-400',
  'bg-rose-400',
];

export const ResearchAndCommunity: React.FC<ResearchAndCommunityProps> = ({ onOpenLightbox }) => {
  const { t } = useLanguage();
  const [activeToolIdx, setActiveToolIdx] = useState(0);
  const [activeFlowStep, setActiveFlowStep] = useState(6);
  const [activePhase, setActivePhase] = useState<1 | 2 | 3>(1);

  const selectedTool: CommunityToolItem =
    dataCollectionPhases.phase1.communityTools[activeToolIdx] ??
    dataCollectionPhases.phase1.communityTools[0];

  const renderStructuredPanel = (tool: CommunityToolItem) => {
    const extra = tool.extraStructured;
    if (!extra) return null;

    switch (extra.kind) {
      case 'map':
        return (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#142721] p-4">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
                <MapPin className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
                <span>{t(LABELS.landmarksTitle)}</span>
              </div>
              <ul className="space-y-2">
                {extra.landmarks.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-2 text-xs leading-relaxed text-[#0F172A] dark:text-[#ECFDF5]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF6F1] dark:bg-[#10B981]/20 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      {idx + 1}
                    </span>
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#FDE047] dark:border-[#FBBF24]/35 bg-[#FEF9C3]/45 dark:bg-[#FBBF24]/10 p-4">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#854D0E] dark:text-[#FDE68A]">
                <AlertTriangle className="h-4 w-4 text-[#EAB308] dark:text-[#FBBF24]" />
                <span>{t(LABELS.riskZonesTitle)}</span>
              </div>
              <ul className="space-y-2">
                {extra.riskZones.map((zone, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 rounded-lg border border-[#FDE047]/80 dark:border-[#FBBF24]/30 bg-white/90 dark:bg-[#0E1C18] px-3 py-2 text-xs font-medium leading-relaxed text-[#713F12] dark:text-[#FDE68A]"
                  >
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#EAB308] dark:bg-[#FBBF24]" />
                    <span>{t(zone)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case 'timeline':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
              <History className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
              <span>{t(LABELS.timelineTitle)}</span>
            </div>
            <div className="relative space-y-2.5 pl-5 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-0.5 before:bg-[#C2D9CE] dark:before:bg-[#2E5649]">
              {extra.eras.map((era, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-xl border p-3 transition-colors ${
                    era.isTurningPoint
                      ? 'border-[#EAB308] dark:border-[#FBBF24]/60 bg-[#FEF9C3]/55 dark:bg-[#FBBF24]/15 shadow-2xs'
                      : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/90 dark:bg-[#142721]'
                  }`}
                >
                  <span
                    className={`absolute -left-[21px] top-3.5 h-3 w-3 rounded-full border-2 border-white dark:border-[#0E1C18] ${
                      era.isTurningPoint
                        ? 'bg-[#EAB308] dark:bg-[#FBBF24] ring-4 ring-[#FEF08A] dark:ring-[#FBBF24]/25'
                        : 'bg-[#10B981] dark:bg-[#34D399]'
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                        era.isTurningPoint
                          ? 'bg-[#854D0E] dark:bg-[#FBBF24] text-white dark:text-[#0F172A]'
                          : 'bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219]'
                      }`}
                    >
                      {t(era.year)}
                    </span>
                    {era.isTurningPoint && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EAB308] dark:bg-[#FBBF24] px-2 py-0.5 text-[10px] font-bold text-[#0F172A]">
                        <Sparkles className="h-3 w-3" />
                        {t(LABELS.turningPointBadge)}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(era.title)}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t(era.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'org':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
              <Network className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
              <span>{t(LABELS.orgTitle)}</span>
            </div>
            <div className="space-y-3">
              {extra.tiers.map((tier, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3.5"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] font-mono text-xs font-bold text-white dark:text-[#052219]">
                      L{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      {t(tier.level)}
                    </span>
                  </div>
                  <div className="space-y-1.5 pl-1">
                    {tier.members.map((member, mIdx) => (
                      <div
                        key={mIdx}
                        className="rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-2 text-xs leading-relaxed text-[#0F172A] dark:text-[#ECFDF5]"
                      >
                        {t(member)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'health':
        return (
          <div className="space-y-4">
            <div className="rounded-xl border border-rose-200 dark:border-rose-400/35 bg-rose-50/80 dark:bg-rose-500/15 p-3.5">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold text-rose-800 dark:text-rose-200">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                <span>{t(extra.threat)}</span>
              </div>
              <ul className="space-y-1.5">
                {extra.threatPoints.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-rose-900/90 dark:text-rose-100/90"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500 dark:bg-rose-400" />
                    <span>{t(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
                <HeartPulse className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
                <span>{t(LABELS.healthPillarsTitle)}</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {extra.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3"
                  >
                    <div className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      {t(pillar.name)}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {t(pillar.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'calendar':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
              <CalendarDays className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
              <span>{t(LABELS.calendarTitle)}</span>
            </div>
            {extra.categories.map((cat, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3.5"
              >
                <div className="mb-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {t(cat.group)}
                </div>
                <div className="space-y-2">
                  {cat.events.map((ev, eIdx) => (
                    <div
                      key={eIdx}
                      className="rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                          {t(ev.name)}
                        </span>
                        <span className="rounded-full bg-[#EBF6F1] dark:bg-[#10B981]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                          {t(ev.months)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                        {t(ev.note)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'fishbone':
        return (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#0B4F3A] dark:border-[#10B981]/50 bg-[#0B4F3A] dark:bg-[#122F25] px-3.5 py-2.5 text-white">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-200 dark:text-[#34D399]">
                {t(LABELS.fishboneEffectLabel)}
              </div>
              <div className="mt-0.5 text-xs sm:text-sm font-extrabold">{t(extra.effect)}</div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
              <GitFork className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
              <span>{t(LABELS.fishboneCausesTitle)}</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {extra.branches.map((branch, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3"
                >
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#EBF6F1] dark:bg-[#10B981]/20 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      {t(branch.category)}
                    </span>
                  </div>
                  <ul className="space-y-1">
                    {branch.causes.map((cause, cIdx) => (
                      <li
                        key={cIdx}
                        className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981] dark:bg-[#34D399]" />
                        <span>{t(cause)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div id="chapter-3-community" data-section-anchor className="scroll-mt-24 space-y-8">
      {/* Sub-anchor Editorial Divider */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE9E3] dark:border-[#1F3B32] pb-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#122922] px-3 py-1 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
          <Users className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
          {t(LABELS.subBadge)}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          <MapPin className="h-3.5 w-3.5 text-[#0B4F3A] dark:text-[#34D399]" />
          {t(LABELS.locationTag)}
        </span>
      </div>

      {/* ====================================================================
          3.1 POPULATION & PURPOSIVE SAMPLE BANNER
         ==================================================================== */}
      <div className="eco-card overflow-hidden">
        <div className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-gradient-to-r from-[#0B4F3A] via-[#0E5E46] to-[#0B4F3A] dark:from-[#0C2920] dark:via-[#12382B] dark:to-[#0A221B] px-5 py-5 text-white sm:px-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-white/10 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-200">
                <span>{populationSample.sectionNo}</span>
                <span>•</span>
                <span>{t(populationSample.samplingMethod.name)}</span>
              </div>
              <h3 className="mt-2 text-lg sm:text-xl font-extrabold tracking-tight">
                {t(populationSample.title)}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-emerald-100/90">
                {t(populationSample.intro)}
              </p>
            </div>

            {/* Total 33 Participants Hero Pill */}
            <div className="flex items-center gap-3 rounded-2xl border border-[#EAB308]/50 bg-[#FEF9C3]/15 px-4 py-3 backdrop-blur-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAB308] dark:bg-[#FBBF24] font-mono text-xl font-black text-[#0F172A] shadow-sm">
                {populationSample.totalSample}
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-100">
                  {t(LABELS.totalParticipants)}
                </div>
                <div className="font-mono text-xs font-bold text-[#FEF08A]">
                  {t(LABELS.participantsUnit)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 sm:p-6 lg:grid-cols-12">
          {/* Population & Purposive Sampling Text */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-4">
              <div className="text-xs font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
                {t(LABELS.populationHeading)}
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(populationSample.population)}
              </p>
            </div>

            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0A1612] p-4">
              <div className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                {t(populationSample.samplingMethod.name)}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(populationSample.samplingMethod.description)}
              </p>
            </div>
          </div>

          {/* 30 Community Users + 3 Partner Shops Cards & Ratio Bar */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {populationSample.groups.map((grp, idx) => {
                const isShop = idx === 1;
                const Icon = isShop ? Store : Users;
                return (
                  <div
                    key={grp.id}
                    className={`rounded-2xl border p-4 transition-all ${
                      isShop
                        ? 'border-[#FDE047] dark:border-[#FBBF24]/35 bg-[#FEF9C3]/30 dark:bg-[#FBBF24]/10'
                        : 'border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/55 dark:bg-[#142721]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span
                          className={`font-mono text-3xl font-black ${
                            isShop
                              ? 'text-[#854D0E] dark:text-[#FBBF24]'
                              : 'text-[#0B4F3A] dark:text-[#34D399]'
                          }`}
                        >
                          {grp.count}
                        </span>
                        <span className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1]">
                          {t(grp.unit)}
                        </span>
                      </div>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          isShop
                            ? 'bg-[#FEF9C3] dark:bg-[#FBBF24]/20 text-[#854D0E] dark:text-[#FBBF24]'
                            : 'bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219]'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                    </div>
                    <div className="mt-2.5 text-sm font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                      {t(grp.label)}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {t(grp.description)}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Visual Ratio Bar */}
            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-4 py-3">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1]">
                <span>{t(LABELS.samplingRatio)}</span>
                <span className="font-mono font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  30 (90.9%) + 3 (9.1%) = 33 (100%)
                </span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#DDE9E3] dark:bg-[#0A1612]">
                <div
                  className="h-full bg-[#0B4F3A] dark:bg-[#10B981] transition-all"
                  style={{ width: `${(30 / 33) * 100}%` }}
                />
                <div
                  className="h-full bg-[#EAB308] dark:bg-[#FBBF24] transition-all"
                  style={{ width: `${(3 / 33) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          3.2 RESEARCH INSTRUMENTS, INTERVIEW FLOWCHART & LIKERT SCALE
         ==================================================================== */}
      <div className="eco-card p-5 sm:p-7 space-y-7">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
              {researchInstruments.sectionNo}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
              {t(researchInstruments.title)}
            </h3>
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {t(researchInstruments.intro)}
          </p>
        </div>

        {/* 5 Research Instruments Grid (3.2.1 - 3.2.5) */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {researchInstruments.items.map((item, idx) => {
            const Icon = INSTRUMENT_ICONS[idx] ?? FileSearch;
            return (
              <div
                key={item.id}
                className="flex flex-col rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3.5 transition-colors hover:border-[#10B981] dark:hover:border-[#34D399]"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                    {item.number}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EBF6F1] dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <div className="text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5] leading-snug">
                  {t(item.title)}
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(item.description)}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3.2.5.1 Interview Form Design & Interactive 9-Step Flowchart (Fig 3.1) */}
        <div className="rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/70 dark:bg-[#0A1612] p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#EBF6F1] dark:bg-[#10B981]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {researchInstruments.interviewDesign.sectionNo}
                </span>
                <h4 className="text-base font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(researchInstruments.interviewDesign.title)}
                </h4>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(researchInstruments.interviewDesign.format)}
              </p>
            </div>

            {/* Expert IOC Validation Pill */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/50 bg-[#EBF6F1] dark:bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                <span>
                  {t(LABELS.iocLabel)}:{' '}
                  <span className="font-mono">{researchInstruments.interviewDesign.iocRange}</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE047] dark:border-[#FBBF24]/40 bg-[#FEF9C3] dark:bg-[#FBBF24]/15 px-3 py-1 text-xs font-bold text-[#854D0E] dark:text-[#FDE68A]">
                <Award className="h-3.5 w-3.5" />
                <span>
                  {researchInstruments.interviewDesign.expertsCount} {t(LABELS.expertsUnit)}
                </span>
              </span>
            </div>
          </div>

          {/* 2 Interview Sets */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {researchInstruments.interviewDesign.sets.map((s) => (
              <div
                key={s.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3.5"
              >
                <div>
                  <div className="text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(s.name)}
                  </div>
                  <p className="mt-1 text-[11px] text-[#475569] dark:text-[#94A3B8]">
                    {t(s.target)}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-[#EBF6F1] dark:bg-[#10B981]/20 px-2.5 py-1 font-mono text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {s.partsCount} {t(LABELS.partsUnit)}
                </span>
              </div>
            ))}
          </div>

          {/* Side-by-side Interactive 9-step Flowchart + Zoomable Fig 3.1 */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
            <div className="space-y-3 lg:col-span-7">
              <div className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                {t(LABELS.interactiveFlowTitle)}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {researchInstruments.interviewDesign.flowchartSteps.map((stepObj) => {
                  const isActive = activeFlowStep === stepObj.step;
                  const isDecision = stepObj.type === 'decision';
                  const isTerminal = stepObj.type === 'start' || stepObj.type === 'end';
                  return (
                    <button
                      key={stepObj.step}
                      type="button"
                      onClick={() => setActiveFlowStep(stepObj.step)}
                      className={`group flex flex-col rounded-xl border p-3 text-left transition-all ${
                        isActive
                          ? isDecision
                            ? 'border-[#EAB308] dark:border-[#FBBF24] bg-[#FEF9C3]/70 dark:bg-[#FBBF24]/15 shadow-sm ring-2 ring-[#EAB308]/30'
                            : 'border-[#0B4F3A] dark:border-[#34D399] bg-[#EBF6F1] dark:bg-[#142721] shadow-sm ring-2 ring-[#10B981]/30'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] hover:border-[#10B981]/60 dark:hover:border-[#34D399]/60'
                      } ${isDecision ? 'sm:col-span-2' : ''}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                            isDecision
                              ? 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]'
                              : isTerminal
                                ? 'bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219]'
                                : 'bg-[#EBF6F1] dark:bg-[#10B981]/20 text-[#0B4F3A] dark:text-[#34D399]'
                          }`}
                        >
                          {t(LABELS.stepType[stepObj.type])}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
                          #{stepObj.step}/9
                        </span>
                      </div>
                      <div className="mt-1.5 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                        {t(stepObj.label)}
                      </div>
                      {isDecision && (stepObj.branchYes || stepObj.branchNo) && (
                        <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {stepObj.branchYes && (
                            <div className="rounded-lg border border-emerald-300 dark:border-emerald-400/40 bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-[#0B4F3A] dark:text-emerald-200">
                              ✓ {t(stepObj.branchYes)}
                            </div>
                          )}
                          {stepObj.branchNo && (
                            <div className="rounded-lg border border-rose-200 dark:border-rose-400/40 bg-rose-50 dark:bg-rose-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-rose-800 dark:text-rose-200">
                              ↺ {t(stepObj.branchNo)}
                            </div>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* 4 Construction Procedures */}
              <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3.5">
                <div className="mb-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {t(LABELS.devStepsTitle)}
                </div>
                <ol className="space-y-1.5">
                  {researchInstruments.interviewDesign.developmentSteps.map((st, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                    >
                      <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#EBF6F1] dark:bg-[#10B981]/20 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                        {idx + 1}
                      </span>
                      <span>{t(st)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-5">
              <FigureCard
                figureKey={researchInstruments.interviewDesign.flowchartFigureKey}
                figureNo={researchInstruments.interviewDesign.flowchartFigureNo}
                caption={researchInstruments.interviewDesign.flowchartCaption}
                onOpenLightbox={onOpenLightbox}
                maxHeightClass="max-h-[500px]"
              />
            </div>
          </div>
        </div>

        {/* 3.2.5.2 Likert 5-Level Satisfaction Scale & Table 3.1 */}
        <div className="rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0A1612] p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#EBF6F1] dark:bg-[#10B981]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {researchInstruments.satisfactionScale.sectionNo}
                </span>
                <h4 className="text-base font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(researchInstruments.satisfactionScale.title)}
                </h4>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(researchInstruments.satisfactionScale.reference)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#122922] px-3 py-1 font-mono text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
              IOC {researchInstruments.satisfactionScale.iocRange} (
              {researchInstruments.satisfactionScale.expertsCount} {t(LABELS.expertsUnit)})
            </span>
          </div>

          {/* 5-Level Likert Visual Strip */}
          <div>
            <div className="mb-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
              {t(LABELS.likertLevelsTitle)}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {researchInstruments.satisfactionScale.levels.map((lvl) => (
                <div
                  key={lvl.score}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3 text-center"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-base font-black ${
                      LIKERT_BADGE_STYLES[lvl.score] ?? LIKERT_BADGE_STYLES[3]
                    }`}
                  >
                    {lvl.score}
                  </span>
                  <span className="mt-1.5 text-[11px] font-bold text-[#0F172A] dark:text-[#ECFDF5] leading-tight">
                    {t(lvl.label)}
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                    {lvl.score} {t(LABELS.pointsLabel)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Table 3.1: 3 Evaluation Dimensions */}
          <div className="overflow-hidden rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32]">
            <div className="flex items-center justify-between border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#EBF6F1]/75 dark:bg-[#122922] px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                <span className="rounded-md bg-[#0B4F3A] dark:bg-[#10B981] px-2 py-0.5 font-mono text-[11px] text-white dark:text-[#052219]">
                  {t(researchInstruments.satisfactionScale.tableNo)}
                </span>
                <span>{t(researchInstruments.satisfactionScale.tableTitle)}</span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                5 • 4 • 3 • 2 • 1
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[11px] font-bold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8]">
                  <tr>
                    <th className="w-12 px-4 py-2.5 text-center">{t(LABELS.colNo)}</th>
                    <th className="px-4 py-2.5">{t(LABELS.colDimension)}</th>
                    <th className="px-4 py-2.5">{t(LABELS.colDetail)}</th>
                    <th className="px-4 py-2.5 text-center">{t(LABELS.colScale)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE9E3]/70 dark:divide-[#1F3B32] bg-white dark:bg-[#0E1C18]">
                  {researchInstruments.satisfactionScale.criteria.map((row) => (
                    <tr key={row.no} className="hover:bg-[#F7FAF8]/80 dark:hover:bg-[#142721]/60">
                      <td className="px-4 py-3 text-center font-mono font-bold text-[#0B4F3A] dark:text-[#34D399]">
                        {row.no}
                      </td>
                      <td className="px-4 py-3 font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                        {t(row.aspect)}
                      </td>
                      <td className="px-4 py-3 leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {t(row.description)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          {[5, 4, 3, 2, 1].map((n) => (
                            <span
                              key={n}
                              className="flex h-6 w-6 items-center justify-center rounded-md border border-[#C2D9CE] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#142721] font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]"
                            >
                              {n}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          3.3 INTERACTIVE 6-TOOL COMMUNITY ANALYSIS EXPLORER & 3-PHASE STEPPER
         ==================================================================== */}
      <div className="eco-card p-5 sm:p-7 space-y-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
              {dataCollectionPhases.sectionNo}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
              {t(dataCollectionPhases.title)}
            </h3>
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {t(dataCollectionPhases.intro)}
          </p>
        </div>

        {/* Interactive 3-Phase Data Collection Stepper */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {(
            [
              {
                num: 1 as const,
                sec: dataCollectionPhases.phase1.sectionNo,
                short: LABELS.phase1Short,
                title: dataCollectionPhases.phase1.title,
              },
              {
                num: 2 as const,
                sec: dataCollectionPhases.phase2.sectionNo,
                short: LABELS.phase2Short,
                title: dataCollectionPhases.phase2.title,
              },
              {
                num: 3 as const,
                sec: dataCollectionPhases.phase3.sectionNo,
                short: LABELS.phase3Short,
                title: dataCollectionPhases.phase3.title,
              },
            ] as const
          ).map((phase) => {
            const isSelected = activePhase === phase.num;
            return (
              <button
                key={phase.num}
                type="button"
                onClick={() => setActivePhase(phase.num)}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#12362A] text-white shadow-md'
                    : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399]'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-black ${
                    isSelected
                      ? 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]'
                      : 'bg-[#EBF6F1] dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]'
                  }`}
                >
                  0{phase.num}
                </span>
                <div className="min-w-0">
                  <div
                    className={`font-mono text-[11px] font-bold ${
                      isSelected
                        ? 'text-emerald-200 dark:text-[#6EE7B7]'
                        : 'text-[#059669] dark:text-[#34D399]'
                    }`}
                  >
                    {t(LABELS.phaseLabel)} {phase.num} • {phase.sec}
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm font-bold leading-snug">
                    {t(phase.short)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel (Compact Phase 1 / 2 / 3 Summary) */}
        {activePhase === 1 && (
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/40 dark:bg-[#142721]/60 p-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                <span className="font-mono">
                  {dataCollectionPhases.phase1.interviewExecution.sectionNo}
                </span>
                <span>{t(dataCollectionPhases.phase1.interviewExecution.title)}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(dataCollectionPhases.phase1.interviewExecution.description)}
              </p>
            </div>
            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                <span className="font-mono">
                  {dataCollectionPhases.phase1.analysisMethod.sectionNo}
                </span>
                <span>{t(dataCollectionPhases.phase1.analysisMethod.title)}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(dataCollectionPhases.phase1.analysisMethod.description)}
              </p>
            </div>
          </div>
        )}

        {activePhase === 2 && (
          <div className="rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/40 dark:bg-[#142721]/60 p-5 space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#0B4F3A] dark:bg-[#10B981] px-2 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                  {dataCollectionPhases.phase2.sectionNo}
                </span>
                <h4 className="text-base font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(dataCollectionPhases.phase2.title)}
                </h4>
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(dataCollectionPhases.phase2.description)}
              </p>
            </div>
            <div>
              <div className="mb-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                {t(LABELS.phase2MilestonesTitle)}
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {dataCollectionPhases.phase2.milestones.map((ms, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981] dark:text-[#34D399]" />
                    <span className="text-xs leading-relaxed text-[#0F172A] dark:text-[#ECFDF5]">
                      {t(ms)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activePhase === 3 && (
          <div className="rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/40 dark:bg-[#142721]/60 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#0B4F3A] dark:bg-[#10B981] px-2 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                {dataCollectionPhases.phase3.sectionNo}
              </span>
              <h4 className="text-base font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                {t(dataCollectionPhases.phase3.title)}
              </h4>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4">
                <div className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {t(LABELS.workshopTitle)}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(dataCollectionPhases.phase3.workshopDescription)}
                </p>
              </div>
              <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4">
                <div className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {t(LABELS.evalTitle)}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(dataCollectionPhases.phase3.evaluationDescription)}
                </p>
                <p className="mt-2 rounded-lg bg-[#F7FAF8] dark:bg-[#142721] p-2.5 text-[11px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(dataCollectionPhases.phase3.statisticalSummary)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* CENTERPIECE: Interactive 6-Tool Community Analysis Explorer (Always Accessible!) */}
        <div className="rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#0A1612] p-4 sm:p-6 space-y-5">
          <div>
            <h4 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
              {t(LABELS.sixToolsTitle)}
            </h4>
            <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
              {t(LABELS.sixToolsSub)}
            </p>
          </div>

          {/* 6 Tool Pill Switcher */}
          <div className="no-print flex flex-wrap gap-2" role="tablist">
            {dataCollectionPhases.phase1.communityTools.map((tool, idx) => {
              const Icon = TOOL_ICONS[idx] ?? Compass;
              const isSelected = activeToolIdx === idx;
              return (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveToolIdx(idx)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219] shadow-sm'
                      : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399] hover:bg-[#EBF6F1]/70 dark:hover:bg-[#142721]'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      isSelected
                        ? 'text-[#EAB308] dark:text-[#052219]'
                        : 'text-[#059669] dark:text-[#34D399]'
                    }`}
                  />
                  <span>{t(TOOL_SHORT_LABELS[idx] ?? tool.title)}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? 'bg-white/15 dark:bg-black/15 text-emerald-100 dark:text-[#052219]'
                        : 'bg-[#F7FAF8] dark:bg-[#142721] text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {t(tool.figureNo)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Community Tool Split View */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Left: Full Zoomable Figure + Purpose + Key Findings */}
            <div className="space-y-4 lg:col-span-7">
              <FigureCard
                figureKey={selectedTool.figureKey}
                figureNo={selectedTool.figureNo}
                caption={selectedTool.caption}
                onOpenLightbox={onOpenLightbox}
                maxHeightClass="max-h-[420px]"
              />

              <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4 space-y-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#059669] dark:text-[#34D399]">
                    {t(LABELS.toolPurpose)}
                  </span>
                  <h5 className="mt-0.5 text-sm sm:text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(selectedTool.title)}
                  </h5>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t(selectedTool.purpose)}
                  </p>
                </div>

                <div className="border-t border-[#DDE9E3]/70 dark:border-[#1F3B32] pt-3">
                  <div className="mb-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                    {t(LABELS.keyFindings)}
                  </div>
                  <ul className="space-y-2">
                    {selectedTool.keyFindings.map((finding, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981] dark:text-[#34D399]" />
                        <span>{t(finding)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: Rich Structured Data Renderer */}
            <div className="rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4 sm:p-5 lg:col-span-5">
              {renderStructuredPanel(selectedTool)}
            </div>
          </div>
        </div>

        {/* 5-Tier Mean Score Interpretation Table (Always visible at bottom of 3.3!) */}
        <div className="overflow-hidden rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-4 py-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0B4F3A] dark:text-[#34D399]">
              <BarChart3 className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
              <span>{t(LABELS.meanTableTitle)}</span>
            </div>
            <span className="font-mono text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
              {dataCollectionPhases.phase3.sectionNo} • N = {populationSample.totalSample}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0A1612] text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                <tr>
                  <th className="px-4 py-2.5">{t(LABELS.meanColRange)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.meanColMeaning)}</th>
                  <th className="w-44 px-4 py-2.5">{t(LABELS.meanColVisual)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE9E3]/70 dark:divide-[#1F3B32]">
                {dataCollectionPhases.phase3.meanInterpretation.map((row, idx) => (
                  <tr key={row.range} className="hover:bg-[#F7FAF8]/70 dark:hover:bg-[#142721]/60">
                    <td className="px-4 py-2.5 font-mono font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      {row.range}
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-[#0F172A] dark:text-[#ECFDF5]">
                      {t(row.meaning)}
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EBF6F1] dark:bg-[#142721]">
                        <div
                          className={`h-full rounded-full ${MEAN_BAR_COLORS[idx] ?? 'bg-[#10B981]'}`}
                          style={{ width: MEAN_BAR_WIDTHS[idx] ?? '50%' }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

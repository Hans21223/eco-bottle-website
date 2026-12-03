import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Boxes,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GitCommitHorizontal,
  GitMerge,
  Layers,
  Power,
  Repeat,
  RotateCcw,
  Search,
  Sparkles,
  UserCheck,
  Users,
  Workflow,
  X,
} from 'lucide-react';
import { LightboxImage, LocalizedText } from '../../types/content';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  StateNode,
  UseCaseItem,
  activityDiagrams,
  classDiagram,
  sequenceDiagrams,
  stateDiagram,
  useCaseOverview,
} from '../../data/diagramsAndDb';
import { FigureCard } from './FigureCard';

export interface UmlDesignHubProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

type UmlTab = 'use-cases' | 'class' | 'sequence' | 'activity' | 'state';

const LABELS = {
  subBadge: {
    th: '3.6 – 3.10 ศูนย์รวมแผนภาพการออกแบบระบบเชิงวัตถุ (UML Design Hub)',
    en: '3.6 – 3.10 Interactive UML System Design Hub (22 Diagrams)',
    jp: '3.6 – 3.10 インタラクティブ UML システム設計ハブ（全22図）',
  },
  figureRangeBadge: {
    th: 'รูปที่ 3.11 – 3.31 • ตารางที่ 3.2 – 3.10',
    en: 'Fig. 3.11 – 3.31 • Tables 3.2 – 3.10',
    jp: '図 3.11 – 3.31 • 表 3.2 – 3.10',
  },
  clearSearch: { th: 'ล้างคำค้นหา', en: 'Clear search', jp: '検索をクリア' },
  stepsUnit: { th: 'ขั้นตอน', en: 'steps', jp: 'ステップ' },
  ptsUnit: { th: 'แต้ม', en: 'pts', jp: 'pt' },
  hubSubtitle: {
    th: 'สำรวจแผนภาพ UML ครบทุกมิติในหน้าเดียว: Use Case (UC01–UC09), Class (8 คลาส), Sequence (SD01–SD09), Activity (AD01–AD09) และ State Machine แบบจำลองสถานะสด',
    en: 'Explore all 5 UML perspectives seamlessly: Use Cases (UC01–UC09), 8-Class Object Model, Sequence (SD01–SD09), Swimlane Activity (AD01–AD09), and an Interactive State Machine.',
    jp: 'Use Case（UC01〜09）、8クラス図、Sequence（SD01〜09）、スイムレーンActivity（AD01〜09）、および対話型State Machineを5タブで快適に探索できます。',
  },
  tabs: {
    'use-cases': { th: 'Use Cases (3.6)', en: 'Use Cases (3.6)', jp: 'ユースケース (3.6)' },
    class: { th: 'Class Diagram (3.7)', en: 'Class Diagram (3.7)', jp: 'クラス図 (3.7)' },
    sequence: { th: 'Sequence (3.8)', en: 'Sequence (3.8)', jp: 'シーケンス図 (3.8)' },
    activity: { th: 'Activity (3.9)', en: 'Activity (3.9)', jp: 'アクティビティ図 (3.9)' },
    state: { th: 'State Machine (3.10)', en: 'State Machine (3.10)', jp: '状態遷移図 (3.10)' },
  } as Record<UmlTab, LocalizedText>,
  actorsTitle: {
    th: 'ผู้กระทำในระบบ (คลิกเพื่อกรอง Use Case ตามบทบาท)',
    en: 'System Actors (Click an actor chip to filter Use Cases)',
    jp: 'システムアクター（クリックで関連ユースケースを絞り込み）',
  },
  allActors: { th: 'ผู้กระทำทั้งหมด', en: 'All Actors', jp: 'すべてのアクター' },
  searchPlaceholder: {
    th: 'ค้นหา UC01–UC09, ตารางที่ 3.2–3.10, คูปอง, LINE...',
    en: 'Search UC01–UC09, Table 3.2–3.10, coupon, LINE...',
    jp: 'UC01〜UC09、表3.2〜3.10、クーポン、LINE等で検索...',
  },
  expandAll: { th: 'ขยายทั้งหมด', en: 'Expand All', jp: 'すべて展開' },
  collapseAll: { th: 'ย่อทั้งหมด', en: 'Collapse All', jp: 'すべて折りたたむ' },
  noUcMatch: {
    th: 'ไม่พบ Use Case ที่ตรงกับเงื่อนไข',
    en: 'No Use Cases match your current filter.',
    jp: '条件に一致するユースケースが見つかりません。',
  },
  primaryActor: { th: 'ผู้กระทำหลัก (Primary Actor)', en: 'Primary Actor', jp: '主アクター（Primary）' },
  stakeholder: { th: 'ผู้มีส่วนได้ส่วนเสีย (Stakeholder)', en: 'Stakeholder Actor', jp: '利害関係者（Stakeholder）' },
  mainFlow: { th: 'ลำดับการทำงานหลัก (Main Flow)', en: 'Main Flow', jp: 'メインフロー（基本手順）' },
  preCondition: { th: 'เงื่อนไขก่อนเริ่ม (Pre-condition)', en: 'Pre-condition', jp: '事前条件（Pre-condition）' },
  postCondition: { th: 'ผลลัพธ์หลังจบ (Post-condition)', en: 'Post-condition', jp: '事後条件（Post-condition）' },
  jumpToSeq: { th: 'ดู Sequence Diagram', en: 'Open Sequence', jp: 'シーケンス図を見る' },
  jumpToAct: { th: 'ดู Activity Diagram', en: 'Open Activity', jp: 'アクティビティ図を見る' },
  relationshipsTitle: {
    th: 'ความสัมพันธ์ระหว่างคลาสทั้ง 7 เส้นทาง (คลิกเพื่อไฮไลต์คลาสที่เชื่อมโยง)',
    en: 'Class Relationships (Click any link to highlight connected classes)',
    jp: 'クラス間の関連（7件・クリックで該当クラスを強調表示）',
  },
  clearHighlight: { th: 'ล้างไฮไลต์', en: 'Clear highlight', jp: '強調を解除' },
  attributesLabel: { th: 'Attributes', en: 'Attributes', jp: '属性（Attributes）' },
  methodsLabel: { th: 'Methods', en: 'Methods', jp: 'メソッド（Methods）' },
  participantsTitle: { th: 'ผู้มีส่วนร่วมในลำดับเหตุการณ์ (Lifelines)', en: 'Sequence Participants (Lifelines)', jp: 'シーケンス参加者（ライフライン）' },
  stepByStepSeq: { th: 'ลำดับการสื่อสารทีละขั้นตอน', en: 'Step-by-Step Message Sequence', jp: 'ステップ別メッセージ手順' },
  swimlanesTitle: { th: 'ช่องทางบทบาท (Swimlanes)', en: 'Activity Swimlanes', jp: 'アクティビティ・スイムレーン' },
  stepByStepAct: { th: 'ลำดับกิจกรรมและเงื่อนไขการตัดสินใจ', en: 'Step-by-Step Workflow & Decisions', jp: 'ステップ別ワークフローおよび分岐' },
  prevDiagram: { th: 'ก่อนหน้า', en: 'Prev', jp: '前へ' },
  nextDiagram: { th: 'ถัดไป', en: 'Next', jp: '次へ' },
  stateStepperTitle: {
    th: 'เครื่องจำลองสถานะตู้รับขวดแบบโต้ตอบ (Interactive State Machine Stepper)',
    en: 'Interactive State Machine Stepper (Live Transition Walkthrough)',
    jp: '対話型ステートマシン・ステッパー（状態遷移ライブ体験）',
  },
  stateStepperSub: {
    th: 'คลิกปุ่มเปลี่ยนสถานะด้านล่าง (หรือคลิกที่การ์ดสถานะใดก็ได้) เพื่อทดสอบวงจรการทำงานทั้ง 6 สถานะ',
    en: 'Click available transitions below (or click any state card) to walk live through all 6 operational states.',
    jp: '下の遷移ボタン（または任意の状態カード）をクリックして、全6状態のライフサイクルを体験できます。',
  },
  currentStateLabel: { th: 'สถานะปัจจุบัน', en: 'Active State', jp: '現在の状態' },
  availableTransitions: { th: 'เหตุการณ์เปลี่ยนสถานะที่ใช้ได้ตอนนี้', en: 'Available Transitions from Current State', jp: '現在実行可能な状態遷移' },
  powerOnAction: { th: 'เปิดระบบ (Power On)', en: 'Power On (Boot System)', jp: '電源オン（システム起動）' },
  resetMachine: { th: 'รีเซ็ตเริ่มต้น', en: 'Reset to Ready', jp: '待機へリセット' },
  sessionBottles: { th: 'ขวดในรอบนี้', en: 'Session Bottles', jp: '今回投入本数' },
  binCapacity: { th: 'ความจุถังจำลอง', en: 'Simulated Bin Load', jp: '仮想収容量' },
  transitionHistory: { th: 'ประวัติเส้นทางสถานะที่เดินผ่านมา', en: 'Live Transition Trail', jp: '状態遷移ログ' },
  allStatesMap: { th: 'แผนที่สถานะทั้งหมด 6 สถานะ (คลิกเพื่อสลับไปดู)', en: 'All 6 System States (Click any node to inspect)', jp: '全6状態マップ（クリックで状態へ移動）' },
  narrativeLabel: { th: 'คำอธิบายวงจรสถานะ', en: 'State Lifecycle Overview', jp: '状態遷移ライフサイクル概要' },
} as const;

const STATE_BADGE_MAP: Record<
  StateNode['badgeColor'],
  { pill: string; ring: string; dot: string; activeCard: string }
> = {
  emerald: {
    pill: 'bg-[#EBF6F1] dark:bg-[#10B981]/20 text-[#0B4F3A] dark:text-[#6EE7B7] border-[#10B981]/50 dark:border-[#34D399]/40',
    ring: 'ring-[#10B981]/35',
    dot: 'bg-[#10B981] dark:bg-[#34D399]',
    activeCard: 'border-[#0B4F3A] dark:border-[#34D399] bg-[#EBF6F1] dark:bg-[#10B981]/15 shadow-md',
  },
  amber: {
    pill: 'bg-[#FEF9C3] dark:bg-[#FBBF24]/20 text-[#854D0E] dark:text-[#FDE68A] border-[#EAB308] dark:border-[#FBBF24]/45',
    ring: 'ring-[#EAB308]/35',
    dot: 'bg-[#EAB308] dark:bg-[#FBBF24]',
    activeCard: 'border-[#EAB308] dark:border-[#FBBF24] bg-[#FEF9C3]/75 dark:bg-[#FBBF24]/15 shadow-md',
  },
  sky: {
    pill: 'bg-sky-100 dark:bg-sky-500/20 text-sky-900 dark:text-sky-200 border-sky-300 dark:border-sky-400/45',
    ring: 'ring-sky-400/35',
    dot: 'bg-sky-500 dark:bg-sky-400',
    activeCard: 'border-sky-500 dark:border-sky-400 bg-sky-50 dark:bg-sky-500/15 shadow-md',
  },
  violet: {
    pill: 'bg-violet-100 dark:bg-violet-500/20 text-violet-900 dark:text-violet-200 border-violet-300 dark:border-violet-400/45',
    ring: 'ring-violet-400/35',
    dot: 'bg-violet-500 dark:bg-violet-400',
    activeCard: 'border-violet-500 dark:border-violet-400 bg-violet-50 dark:bg-violet-500/15 shadow-md',
  },
  rose: {
    pill: 'bg-rose-100 dark:bg-rose-500/20 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-400/45',
    ring: 'ring-rose-400/35',
    dot: 'bg-rose-500 dark:bg-rose-400',
    activeCard: 'border-rose-500 dark:border-rose-400 bg-rose-50 dark:bg-rose-500/15 shadow-md',
  },
  slate: {
    pill: 'bg-slate-200 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200 border-slate-400 dark:border-slate-500',
    ring: 'ring-slate-400/35',
    dot: 'bg-slate-600 dark:bg-slate-400',
    activeCard: 'border-slate-600 dark:border-slate-400 bg-slate-100 dark:bg-slate-700/40 shadow-md',
  },
};

function matchesActorFilter(uc: UseCaseItem, actorId: string): boolean {
  if (actorId === 'all') return true;
  const combined = `${uc.primaryActor.en} ${uc.stakeholderActor.en}`.toLowerCase();
  if (actorId === 'user') return combined.includes('user');
  if (actorId === 'shop') return combined.includes('shop');
  if (actorId === 'admin') return combined.includes('admin');
  if (actorId === 'line-api') return combined.includes('line api');
  return true;
}

export const UmlDesignHub: React.FC<UmlDesignHubProps> = ({ onOpenLightbox }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<UmlTab>('use-cases');

  // Tab 1: Use Case state
  const [selectedActor, setSelectedActor] = useState<string>('all');
  const [ucQuery, setUcQuery] = useState<string>('');
  const [expandedUcIds, setExpandedUcIds] = useState<string[]>(['UC01', 'UC03']);

  // Tab 2: Class Diagram highlight state
  const [selectedRelIdx, setSelectedRelIdx] = useState<number | null>(null);

  // Tab 3 & 4: Sequence & Activity indices (start at SD01 / AD01)
  const [activeSeqIdx, setActiveSeqIdx] = useState<number>(0);
  const [actIndex, setActIndex] = useState<number>(0);

  // Tab 5: Interactive State Machine state
  const [currentStateId, setCurrentStateId] = useState<string>('ready');
  const [simSessionBottles, setSimSessionBottles] = useState<number>(0);
  const [simBinCount, setSimBinCount] = useState<number>(148);
  const [trail, setTrail] = useState<{ stateId: string; event: LocalizedText }[]>([
    { stateId: 'ready', event: LABELS.powerOnAction },
  ]);

  const filteredUseCases = useMemo(() => {
    const q = ucQuery.trim().toLowerCase();
    return useCaseOverview.useCases.filter((uc) => {
      if (!matchesActorFilter(uc, selectedActor)) return false;
      if (!q) return true;
      const hay = [
        uc.id,
        uc.tableNo.th,
        uc.tableNo.en,
        uc.tableNo.jp,
        uc.title.th,
        uc.title.en,
        uc.title.jp,
        uc.primaryActor.th,
        uc.primaryActor.en,
        uc.stakeholderActor.en,
        ...uc.mainFlow.map((s) => `${s.th} ${s.en} ${s.jp}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedActor, ucQuery]);

  const toggleUc = (id: string) => {
    setExpandedUcIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const highlightedClasses = useMemo(() => {
    if (selectedRelIdx === null) return new Set<string>();
    const rel = classDiagram.relationships[selectedRelIdx];
    if (!rel) return new Set<string>();
    return new Set([rel.from, rel.to]);
  }, [selectedRelIdx]);

  const currentSeq = sequenceDiagrams[activeSeqIdx] ?? sequenceDiagrams[0];
  const currentAct = activityDiagrams[actIndex] ?? activityDiagrams[0];
  const activeStateObj =
    stateDiagram.states.find((s) => s.id === currentStateId) ?? stateDiagram.states[0];

  const handleStateTransition = (targetId: string, eventLabel: LocalizedText) => {
    let nextBin = simBinCount;
    let nextSession = simSessionBottles;

    if (currentStateId === 'receiving' && targetId === 'receiving') {
      nextSession += 1;
      nextBin = Math.min(150, simBinCount + 1);
    } else if (currentStateId === 'ready' && targetId === 'verifying') {
      nextSession = 0;
    } else if (currentStateId === 'full' && targetId === 'ready') {
      nextBin = 0;
      nextSession = 0;
    } else if (targetId === 'full') {
      nextBin = 150;
    } else if (currentStateId === 'processing' && targetId === 'ready' && nextBin >= 150) {
      nextBin = 148;
    }

    setSimSessionBottles(nextSession);
    setSimBinCount(nextBin);
    setCurrentStateId(targetId);
    setTrail((prev) => [...prev.slice(-7), { stateId: targetId, event: eventLabel }]);
  };

  const handleResetStateMachine = () => {
    setCurrentStateId('ready');
    setSimSessionBottles(0);
    setSimBinCount(148);
    setTrail([{ stateId: 'ready', event: LABELS.powerOnAction }]);
  };

  const handleJumpToDiagramFromUc = (ucId: string, tab: 'sequence' | 'activity') => {
    const idx =
      tab === 'sequence'
        ? sequenceDiagrams.findIndex((s) => s.ucId === ucId)
        : activityDiagrams.findIndex((a) => a.ucId === ucId);
    if (idx >= 0) {
      if (tab === 'sequence') setActiveSeqIdx(idx);
      else setActIndex(idx);
      setActiveTab(tab);
    }
  };

  const tabItems: {
    id: UmlTab;
    icon: React.ComponentType<{ className?: string }>;
    count: string;
  }[] = [
    { id: 'use-cases', icon: Users, count: '9 UC' },
    { id: 'class', icon: Boxes, count: '8 Cls' },
    { id: 'sequence', icon: GitCommitHorizontal, count: '9 SD' },
    { id: 'activity', icon: Workflow, count: '9 AD' },
    { id: 'state', icon: Activity, count: '6 St' },
  ];

  return (
    <div id="chapter-3-uml" data-section-anchor className="scroll-mt-24 space-y-6">
      {/* Sub-anchor Editorial Divider */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE9E3] dark:border-[#1F3B32] pb-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#122922] px-3 py-1 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
          <Layers className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
          {t(LABELS.subBadge)}
        </span>
        <span className="font-mono text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
          {t(LABELS.figureRangeBadge)}
        </span>
      </div>

      {/* Main UML 5-Tab Card Shell */}
      <div className="eco-card overflow-hidden">
        {/* Top Tab Navigation Header */}
        <div className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] p-4 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {t(LABELS.hubSubtitle)}
          </p>

          <div
            className="no-print grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
            role="tablist"
          >
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219] shadow-sm'
                      : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399] hover:bg-[#EBF6F1]/60 dark:hover:bg-[#142721]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected
                          ? 'text-[#EAB308] dark:text-[#052219]'
                          : 'text-[#059669] dark:text-[#34D399]'
                      }`}
                    />
                    <span className="truncate">{t(LABELS.tabs[tab.id])}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? 'bg-white/15 dark:bg-black/15 text-emerald-100 dark:text-[#052219]'
                        : 'bg-[#F7FAF8] dark:bg-[#142721] text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            TAB 1 — USE CASES (3.6)
           ================================================================ */}
        {activeTab === 'use-cases' && (
          <div className="p-5 sm:p-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                  {useCaseOverview.sectionNo}
                </span>
                <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(useCaseOverview.title)}
                </h3>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(useCaseOverview.description)}
              </p>
            </div>

            {/* Fig 3.11 + 4 Actor Chips */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7">
                <FigureCard
                  figureKey={useCaseOverview.figureKey}
                  figureNo={useCaseOverview.figureNo}
                  caption={useCaseOverview.caption}
                  onOpenLightbox={onOpenLightbox}
                  maxHeightClass="max-h-[430px]"
                />
              </div>

              <div className="space-y-3 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                    {t(LABELS.actorsTitle)}
                  </span>
                  {selectedActor !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSelectedActor('all')}
                      className="text-[11px] font-bold text-[#059669] dark:text-[#34D399] hover:underline"
                    >
                      {t(LABELS.allActors)}
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {useCaseOverview.actors.map((actor) => {
                    const isSelected = selectedActor === actor.id;
                    return (
                      <button
                        key={actor.id}
                        type="button"
                        onClick={() =>
                          setSelectedActor((prev) => (prev === actor.id ? 'all' : actor.id))
                        }
                        className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                          isSelected
                            ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#12362A] text-white shadow-sm'
                            : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-extrabold">
                            <UserCheck
                              className={`h-4 w-4 ${
                                isSelected
                                  ? 'text-[#EAB308] dark:text-[#FBBF24]'
                                  : 'text-[#10B981] dark:text-[#34D399]'
                              }`}
                            />
                            {t(actor.name)}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                              isSelected
                                ? 'bg-white/15 text-emerald-100'
                                : 'bg-white dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]'
                            }`}
                          >
                            {
                              useCaseOverview.useCases.filter((u) =>
                                matchesActorFilter(u, actor.id)
                              ).length
                            }{' '}
                            UC
                          </span>
                        </div>
                        <p
                          className={`mt-1.5 text-[11px] leading-relaxed ${
                            isSelected
                              ? 'text-emerald-100/90'
                              : 'text-[#475569] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {t(actor.role)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Search & Accordion Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]" />
                <input
                  type="text"
                  value={ucQuery}
                  onChange={(e) => setUcQuery(e.target.value)}
                  placeholder={t(LABELS.searchPlaceholder)}
                  className="w-full rounded-lg border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0A1612] py-2 pl-9 pr-8 text-xs text-[#0F172A] dark:text-[#ECFDF5] placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B] focus:border-[#10B981] dark:focus:border-[#34D399] focus:outline-none"
                />
                {ucQuery && (
                  <button
                    type="button"
                    onClick={() => setUcQuery('')}
                    aria-label={t(LABELS.clearSearch)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#ECFDF5]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedUcIds(useCaseOverview.useCases.map((u) => u.id))}
                  className="rounded-lg border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-3 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] hover:border-[#10B981] dark:hover:border-[#34D399]"
                >
                  {t(LABELS.expandAll)}
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedUcIds([])}
                  className="rounded-lg border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-3 py-1.5 text-xs font-bold text-[#475569] dark:text-[#CBD5E1] hover:border-[#10B981] dark:hover:border-[#34D399]"
                >
                  {t(LABELS.collapseAll)}
                </button>
              </div>
            </div>

            {/* Accordion of All 9 Use Cases (UC01 - UC09 / Tables 3.2 - 3.10) */}
            <div className="space-y-3">
              {filteredUseCases.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#C2D9CE] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#142721] p-8 text-center text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                  {t(LABELS.noUcMatch)}
                </div>
              ) : (
                filteredUseCases.map((uc) => {
                  const isOpen = expandedUcIds.includes(uc.id);
                  return (
                    <div
                      key={uc.id}
                      className={`overflow-hidden rounded-2xl border transition-colors ${
                        isOpen
                          ? 'border-[#0B4F3A]/40 dark:border-[#34D399]/50 bg-white dark:bg-[#0E1C18] shadow-xs'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleUc(uc.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F7FAF8] dark:hover:bg-[#142721]"
                      >
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-extrabold text-white dark:text-[#052219]">
                            {uc.id}
                          </span>
                          <span className="rounded-md bg-[#FEF9C3] dark:bg-[#FBBF24]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#854D0E] dark:text-[#FDE68A]">
                            {t(uc.tableNo)}
                          </span>
                          <span className="text-xs sm:text-sm font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                            {t(uc.title)}
                          </span>
                          {uc.relationships?.map((rel, rIdx) => (
                            <span
                              key={rIdx}
                              className="hidden sm:inline-flex rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]"
                            >
                              {t(rel)}
                            </span>
                          ))}
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="hidden md:inline-flex rounded-full bg-[#F7FAF8] dark:bg-[#142721] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1]">
                            {t(uc.primaryActor)}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#0B4F3A] dark:text-[#34D399] transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/60 dark:bg-[#0A1612] p-4 sm:p-5 space-y-4">
                          {/* Metadata Strip */}
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3">
                              <div className="text-[10px] font-bold uppercase tracking-wide text-[#059669] dark:text-[#34D399]">
                                {t(LABELS.primaryActor)}
                              </div>
                              <div className="mt-0.5 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                                {t(uc.primaryActor)}
                              </div>
                            </div>
                            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3">
                              <div className="text-[10px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                                {t(LABELS.stakeholder)}
                              </div>
                              <div className="mt-0.5 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                                {t(uc.stakeholderActor)}
                              </div>
                            </div>
                          </div>

                          {/* Relationships on mobile */}
                          {uc.relationships && uc.relationships.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 sm:hidden">
                              {uc.relationships.map((rel, rIdx) => (
                                <span
                                  key={rIdx}
                                  className="rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]"
                                >
                                  {t(rel)}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Main Flow */}
                          <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4">
                            <div className="mb-2.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                              {t(LABELS.mainFlow)}
                            </div>
                            <ol className="space-y-2">
                              {uc.mainFlow.map((step, sIdx) => (
                                <li
                                  key={sIdx}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                                >
                                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF6F1] dark:bg-[#10B981]/20 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                                    {sIdx + 1}
                                  </span>
                                  <span>{t(step)}</span>
                                </li>
                              ))}
                            </ol>
                          </div>

                          {/* Pre / Post Conditions */}
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="rounded-xl border border-[#FDE047] dark:border-[#FBBF24]/35 bg-[#FEF9C3]/40 dark:bg-[#FBBF24]/10 p-3.5">
                              <div className="text-[10px] font-bold uppercase tracking-wide text-[#854D0E] dark:text-[#FDE68A]">
                                {t(LABELS.preCondition)}
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                                {t(uc.preCondition)}
                              </p>
                            </div>
                            <div className="rounded-xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/60 dark:bg-[#10B981]/10 p-3.5">
                              <div className="text-[10px] font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
                                {t(LABELS.postCondition)}
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                                {t(uc.postCondition)}
                              </p>
                            </div>
                          </div>

                          {/* Cross-link Shortcuts to matching SD & AD */}
                          <div className="no-print flex flex-wrap justify-end gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleJumpToDiagramFromUc(uc.id, 'sequence')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C2D9CE] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-3 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:bg-[#EBF6F1] dark:hover:bg-[#142721]"
                            >
                              <GitCommitHorizontal className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                              <span>{t(LABELS.jumpToSeq)}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleJumpToDiagramFromUc(uc.id, 'activity')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C2D9CE] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-3 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] transition-colors hover:bg-[#EBF6F1] dark:hover:bg-[#142721]"
                            >
                              <Workflow className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                              <span>{t(LABELS.jumpToAct)}</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 2 — CLASS DIAGRAM (3.7)
           ================================================================ */}
        {activeTab === 'class' && (
          <div className="p-5 sm:p-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                  {classDiagram.sectionNo}
                </span>
                <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(classDiagram.title)}
                </h3>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(classDiagram.description)}
              </p>
            </div>

            <FigureCard
              figureKey={classDiagram.figureKey}
              figureNo={classDiagram.figureNo}
              caption={classDiagram.caption}
              onOpenLightbox={onOpenLightbox}
              maxHeightClass="max-h-[460px]"
            />

            {/* Interactive Relationship Pills */}
            <div className="rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  <GitMerge className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
                  <span>{t(LABELS.relationshipsTitle)}</span>
                </div>
                {selectedRelIdx !== null && (
                  <button
                    type="button"
                    onClick={() => setSelectedRelIdx(null)}
                    className="text-[11px] font-bold text-[#059669] dark:text-[#34D399] hover:underline"
                  >
                    {t(LABELS.clearHighlight)}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {classDiagram.relationships.map((rel, idx) => {
                  const isSelected = selectedRelIdx === idx;
                  return (
                    <button
                      key={`${rel.from}-${rel.to}-${idx}`}
                      type="button"
                      onClick={() => setSelectedRelIdx((prev) => (prev === idx ? null : idx))}
                      className={`inline-flex flex-wrap items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs transition-all ${
                        isSelected
                          ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#12362A] text-white shadow-sm'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399]'
                      }`}
                    >
                      <span className="font-mono font-extrabold">{rel.from}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          isSelected
                            ? 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]'
                            : 'bg-[#EBF6F1] dark:bg-[#10B981]/20 text-[#0B4F3A] dark:text-[#34D399]'
                        }`}
                      >
                        {rel.multiplicity}
                      </span>
                      <span className="font-mono font-extrabold">{rel.to}</span>
                      <span
                        className={`text-[11px] ${
                          isSelected ? 'text-emerald-200' : 'text-[#64748B] dark:text-[#94A3B8]'
                        }`}
                      >
                        ({t(rel.label)} • {rel.type})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* All 8 UML Class Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {classDiagram.classes.map((cls) => {
                const isHighlighted = highlightedClasses.has(cls.name);
                const isDimmed = selectedRelIdx !== null && !isHighlighted;
                return (
                  <div
                    key={cls.name}
                    className={`flex flex-col overflow-hidden rounded-2xl border transition-all ${
                      isHighlighted
                        ? 'border-[#0B4F3A] dark:border-[#34D399] bg-white dark:bg-[#0E1C18] shadow-md ring-2 ring-[#10B981]/50'
                        : isDimmed
                          ? 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] opacity-55'
                          : 'border-[#C2D9CE] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] shadow-2xs hover:border-[#10B981] dark:hover:border-[#34D399]'
                    }`}
                  >
                    {/* Compartment 1: Class Header */}
                    <div
                      className={`border-b px-4 py-3 ${
                        isHighlighted
                          ? 'border-[#0B4F3A] dark:border-[#34D399]/50 bg-[#0B4F3A] dark:bg-[#12362A] text-white'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#EBF6F1]/80 dark:bg-[#142721] text-[#0B4F3A] dark:text-[#34D399]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-black">{cls.name}</span>
                        <span
                          className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                            isHighlighted
                              ? 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]'
                              : 'bg-white dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]'
                          }`}
                        >
                          #0{cls.no}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-[11px] leading-snug ${
                          isHighlighted ? 'text-emerald-100' : 'text-[#475569] dark:text-[#CBD5E1]'
                        }`}
                      >
                        {t(cls.role)}
                      </p>
                    </div>

                    {/* Compartment 2: Attributes */}
                    <div className="flex-1 border-b border-[#DDE9E3] dark:border-[#1F3B32] px-4 py-3 space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                        {t(LABELS.attributesLabel)}
                      </div>
                      {cls.attributes.map((attr) => (
                        <div
                          key={attr.name}
                          className="rounded-lg bg-[#F7FAF8] dark:bg-[#142721] px-2.5 py-1.5"
                          title={t(attr.description)}
                        >
                          <div className="flex items-center justify-between gap-1 font-mono text-[11px]">
                            <span className="font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                              - {attr.name}
                            </span>
                            <span className="rounded bg-[#EBF6F1] dark:bg-[#10B981]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#0B4F3A] dark:text-[#34D399]">
                              {attr.type}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                            {t(attr.description)}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Compartment 3: Methods */}
                    <div className="bg-white dark:bg-[#0E1C18] px-4 py-3 space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                        {t(LABELS.methodsLabel)}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cls.methods.map((method) => (
                          <span
                            key={method}
                            className="rounded-md border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/70 dark:bg-[#10B981]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 3 — SEQUENCE DIAGRAMS (3.8: SD01 – SD09)
           ================================================================ */}
        {activeTab === 'sequence' && (
          <div className="p-5 sm:p-7 space-y-5">
            {/* SD01 - SD09 Selector Pills + Prev/Next */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {sequenceDiagrams.map((sd, idx) => {
                  const isActive = activeSeqIdx === idx;
                  return (
                    <button
                      key={sd.id}
                      type="button"
                      onClick={() => setActiveSeqIdx(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-bold transition-all ${
                        isActive
                          ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219] shadow-sm'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399]'
                      }`}
                    >
                      <span>{sd.id}</span>
                      <span
                        className={`text-[10px] ${
                          isActive
                            ? 'text-emerald-200 dark:text-[#052219]/80'
                            : 'text-[#64748B] dark:text-[#94A3B8]'
                        }`}
                      >
                        ({sd.ucId})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSeqIdx(
                      (prev) => (prev - 1 + sequenceDiagrams.length) % sequenceDiagrams.length
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-2.5 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] hover:border-[#10B981] dark:hover:border-[#34D399]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>{t(LABELS.prevDiagram)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSeqIdx((prev) => (prev + 1) % sequenceDiagrams.length)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-2.5 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] hover:border-[#10B981] dark:hover:border-[#34D399]"
                >
                  <span>{t(LABELS.nextDiagram)}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Active Sequence Diagram Details */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                  {currentSeq.id} • {currentSeq.ucId}
                </span>
                <span className="rounded-md bg-[#EBF6F1] dark:bg-[#10B981]/20 px-2 py-0.5 font-mono text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {t(currentSeq.figureNo)}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(currentSeq.title)}
                </h3>
              </div>

              {/* Participant Lifeline Chips */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="mr-1 text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                  {t(LABELS.participantsTitle)}:
                </span>
                {currentSeq.participants.map((part, pIdx) => (
                  <React.Fragment key={pIdx}>
                    <span className="rounded-lg border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#142721] px-2.5 py-1 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                      {t(part)}
                    </span>
                    {pIdx < currentSeq.participants.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8] dark:text-[#64748B]" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7">
                <FigureCard
                  figureKey={currentSeq.figureKey}
                  figureNo={currentSeq.figureNo}
                  caption={currentSeq.caption}
                  onOpenLightbox={onOpenLightbox}
                  maxHeightClass="max-h-[460px]"
                />
              </div>

              <div className="rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] p-4 sm:p-5 space-y-3 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                    {t(LABELS.stepByStepSeq)}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
                    {currentSeq.steps.length} {t(LABELS.stepsUnit)}
                  </span>
                </div>

                {currentSeq.hasLoopNote && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#FDE047] dark:border-[#FBBF24]/40 bg-[#FEF9C3]/70 dark:bg-[#FBBF24]/15 p-3 text-xs font-semibold text-[#854D0E] dark:text-[#FDE68A]">
                    <Repeat className="mt-0.5 h-4 w-4 shrink-0 text-[#CA8A04] dark:text-[#FBBF24]" />
                    <span>{t(currentSeq.hasLoopNote)}</span>
                  </div>
                )}

                <ol className="space-y-2">
                  {currentSeq.steps.map((step, sIdx) => {
                    const text = t(step);
                    const isLoop = text.includes('[Loop]') || text.includes('【ループ】');
                    return (
                      <li
                        key={sIdx}
                        className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-xs leading-relaxed ${
                          isLoop
                            ? 'border-[#FDE047] dark:border-[#FBBF24]/35 bg-[#FEF9C3]/40 dark:bg-[#FBBF24]/10 text-[#713F12] dark:text-[#FDE68A]'
                            : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#334155] dark:text-[#CBD5E1]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                            isLoop
                              ? 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]'
                              : 'bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219]'
                          }`}
                        >
                          {sIdx + 1}
                        </span>
                        <span>{text}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 4 — ACTIVITY DIAGRAMS (3.9: AD01 – AD09)
           ================================================================ */}
        {activeTab === 'activity' && (
          <div className="p-5 sm:p-7 space-y-5">
            {/* AD01 - AD09 Selector Pills + Prev/Next */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {activityDiagrams.map((ad, idx) => {
                  const isActive = actIndex === idx;
                  return (
                    <button
                      key={ad.id}
                      type="button"
                      onClick={() => setActIndex(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-bold transition-all ${
                        isActive
                          ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219] shadow-sm'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399]'
                      }`}
                    >
                      <span>{ad.id}</span>
                      <span
                        className={`text-[10px] ${
                          isActive
                            ? 'text-emerald-200 dark:text-[#052219]/80'
                            : 'text-[#64748B] dark:text-[#94A3B8]'
                        }`}
                      >
                        ({ad.ucId})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActIndex(
                      (prev) => (prev - 1 + activityDiagrams.length) % activityDiagrams.length
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-2.5 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] hover:border-[#10B981] dark:hover:border-[#34D399]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>{t(LABELS.prevDiagram)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActIndex((prev) => (prev + 1) % activityDiagrams.length)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-2.5 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] hover:border-[#10B981] dark:hover:border-[#34D399]"
                >
                  <span>{t(LABELS.nextDiagram)}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Active Activity Diagram Details */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                  {currentAct.id} • {currentAct.ucId}
                </span>
                <span className="rounded-md bg-[#EBF6F1] dark:bg-[#10B981]/20 px-2 py-0.5 font-mono text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {t(currentAct.figureNo)}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(currentAct.title)}
                </h3>
              </div>

              {/* Swimlane Badges */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="mr-1 text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                  {t(LABELS.swimlanesTitle)}:
                </span>
                {currentAct.swimlanes.map((lane, lIdx) => (
                  <span
                    key={lIdx}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#C2D9CE] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#142721] px-2.5 py-1 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]"
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0B4F3A] dark:bg-[#10B981] font-mono text-[9px] text-white dark:text-[#052219]">
                      {lIdx + 1}
                    </span>
                    {t(lane)}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7">
                <FigureCard
                  figureKey={currentAct.figureKey}
                  figureNo={currentAct.figureNo}
                  caption={currentAct.caption}
                  onOpenLightbox={onOpenLightbox}
                  maxHeightClass="max-h-[480px]"
                />
              </div>

              <div className="rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] p-4 sm:p-5 space-y-3 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                    {t(LABELS.stepByStepAct)}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#64748B] dark:text-[#94A3B8]">
                    {currentAct.steps.length} {t(LABELS.stepsUnit)}
                  </span>
                </div>

                <ol className="space-y-2">
                  {currentAct.steps.map((step, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-start gap-2.5 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-2.5 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10B981] font-mono text-[10px] font-bold text-white dark:text-[#052219]">
                        {sIdx + 1}
                      </span>
                      <span>{t(step)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 5 — STATE DIAGRAM (3.10) + INTERACTIVE STATE MACHINE STEPPER
           ================================================================ */}
        {activeTab === 'state' && (
          <div className="p-5 sm:p-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                  {stateDiagram.sectionNo}
                </span>
                <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(stateDiagram.title)}
                </h3>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t(stateDiagram.description)}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              {/* Left: Interactive State Machine Stepper */}
              <div className="rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#0A1612] p-4 sm:p-5 space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#0B4F3A] dark:text-[#34D399]">
                      <Sparkles className="h-4 w-4 text-[#EAB308] dark:text-[#FBBF24]" />
                      <span>{t(LABELS.stateStepperTitle)}</span>
                    </h4>
                    <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
                      {t(LABELS.stateStepperSub)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetStateMachine}
                    className="no-print inline-flex items-center gap-1.5 rounded-xl border border-[#DDE9E3] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] px-3 py-1.5 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399] hover:border-[#10B981] dark:hover:border-[#34D399]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t(LABELS.resetMachine)}</span>
                  </button>
                </div>

                {/* Live Telemetry Bar (Session Bottles & Simulated Bin Load 148/150) */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3.5 py-2.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
                      {t(LABELS.sessionBottles)}
                    </span>
                    <span className="font-mono text-base font-black text-[#0B4F3A] dark:text-[#34D399]">
                      {simSessionBottles} (+{simSessionBottles * 2} {t(LABELS.ptsUnit)})
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3.5 py-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#475569] dark:text-[#CBD5E1]">
                        {t(LABELS.binCapacity)}
                      </span>
                      <span
                        className={`font-mono font-black ${
                          simBinCount >= 150
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-[#0B4F3A] dark:text-[#34D399]'
                        }`}
                      >
                        {simBinCount} / 150
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EBF6F1] dark:bg-[#142721]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          simBinCount >= 150 ? 'bg-rose-500' : 'bg-[#10B981]'
                        }`}
                        style={{ width: `${Math.min(100, (simBinCount / 150) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Active State Hero Card + Clickable Transitions */}
                <div
                  className={`rounded-2xl border-2 p-4 sm:p-5 transition-all ring-4 ${
                    STATE_BADGE_MAP[activeStateObj.badgeColor].activeCard
                  } ${STATE_BADGE_MAP[activeStateObj.badgeColor].ring}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#CBD5E1]">
                      {t(LABELS.currentStateLabel)}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        STATE_BADGE_MAP[activeStateObj.badgeColor].pill
                      }`}
                    >
                      <span
                        className={`h-2 w-2 animate-pulse rounded-full ${
                          STATE_BADGE_MAP[activeStateObj.badgeColor].dot
                        }`}
                      />
                      STATE_{activeStateObj.id.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-1.5 text-base sm:text-lg font-black text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(activeStateObj.label)}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    {t(activeStateObj.description)}
                  </p>

                  {/* Available Clickable Transitions */}
                  <div className="mt-4 border-t border-black/10 dark:border-white/15 pt-3.5">
                    <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#475569] dark:text-[#CBD5E1]">
                      {t(LABELS.availableTransitions)}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeStateObj.transitions.length > 0 ? (
                        activeStateObj.transitions.map((tr, trIdx) => {
                          const targetState = stateDiagram.states.find((s) => s.id === tr.target);
                          const isSelfLoop = tr.target === activeStateObj.id;
                          return (
                            <button
                              key={trIdx}
                              type="button"
                              onClick={() =>
                                handleStateTransition(
                                  tr.target,
                                  tr.guard
                                    ? {
                                        th: `${tr.event.th} ${tr.guard.th}`,
                                        en: `${tr.event.en} ${tr.guard.en}`,
                                        jp: `${tr.event.jp} ${tr.guard.jp}`,
                                      }
                                    : tr.event
                                )
                              }
                              className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#10B981] px-3.5 py-2 text-xs font-bold text-white dark:text-[#052219] shadow-2xs transition-all hover:bg-[#083D2D] dark:hover:bg-[#34D399] active:scale-[0.98]"
                            >
                              <span>{t(tr.event)}</span>
                              {tr.guard && (
                                <span className="rounded bg-[#EAB308] dark:bg-[#052219] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-[#0F172A] dark:text-[#FBBF24]">
                                  {t(tr.guard)}
                                </span>
                              )}
                              <ArrowRight className="h-3.5 w-3.5 text-emerald-300 dark:text-[#052219]" />
                              <span className="font-mono text-[11px] text-emerald-200 dark:text-[#052219]/85">
                                {isSelfLoop ? '↺ ' : ''}
                                {targetState ? t(targetState.label) : tr.target}
                              </span>
                            </button>
                          );
                        })
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleStateTransition('ready', LABELS.powerOnAction)}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#0B4F3A] dark:bg-[#10B981] px-4 py-2 text-xs font-bold text-white dark:text-[#052219] shadow-sm hover:bg-[#083D2D] dark:hover:bg-[#34D399]"
                        >
                          <Power className="h-4 w-4 text-[#EAB308] dark:text-[#052219]" />
                          <span>{t(LABELS.powerOnAction)}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-emerald-300 dark:text-[#052219]" />
                          <span className="font-mono text-emerald-200 dark:text-[#052219]/85">
                            {t(stateDiagram.states[0].label)}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* All 6 States Interactive Map */}
                <div>
                  <div className="mb-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                    {t(LABELS.allStatesMap)}
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {stateDiagram.states.map((st, idx) => {
                      const isCurrent = st.id === currentStateId;
                      const style = STATE_BADGE_MAP[st.badgeColor];
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() =>
                            handleStateTransition(st.id, {
                              th: `เลือกดู: ${st.label.th}`,
                              en: `Inspect: ${st.label.en}`,
                              jp: `確認：${st.label.jp}`,
                            })
                          }
                          className={`rounded-xl border p-2.5 text-left transition-all ${
                            isCurrent
                              ? `${style.activeCard} ring-2 ${style.ring}`
                              : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] hover:border-[#10B981] dark:hover:border-[#34D399]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
                            <span className="font-mono text-[10px] font-bold text-[#64748B] dark:text-[#94A3B8]">
                              S{idx + 1}
                            </span>
                          </div>
                          <div className="mt-1.5 text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5] leading-snug">
                            {t(st.label)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Transition Trail */}
                <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3.5">
                  <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                    {t(LABELS.transitionHistory)}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {trail.map((item, idx) => {
                      const st = stateDiagram.states.find((s) => s.id === item.stateId);
                      const isLast = idx === trail.length - 1;
                      return (
                        <React.Fragment key={idx}>
                          <span
                            title={t(item.event)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                              isLast && st
                                ? STATE_BADGE_MAP[st.badgeColor].pill
                                : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#475569] dark:text-[#CBD5E1]'
                            }`}
                          >
                            {st ? t(st.label) : item.stateId}
                          </span>
                          {!isLast && (
                            <ArrowRight className="h-3 w-3 text-[#94A3B8] dark:text-[#64748B]" />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Zoomable Fig 3.31 & Lifecycle Narrative */}
              <div className="space-y-4 lg:col-span-5">
                <FigureCard
                  figureKey={stateDiagram.figureKey}
                  figureNo={stateDiagram.figureNo}
                  caption={stateDiagram.caption}
                  onOpenLightbox={onOpenLightbox}
                  maxHeightClass="max-h-[460px]"
                />
                <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-4">
                  <div className="text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                    {t(LABELS.narrativeLabel)}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t(stateDiagram.narrative)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

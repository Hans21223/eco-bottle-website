import React from 'react';
import { CircuitBoard, Database, Layers, Users } from 'lucide-react';
import { LightboxImage, LocalizedText } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import { chapter3Intro } from '../data/chapter3';
import { SectionHeader } from './SectionHeader';
import { ResearchAndCommunity } from './chapter3/ResearchAndCommunity';
import { HardwareSchematics } from './chapter3/HardwareSchematics';
import { UmlDesignHub } from './chapter3/UmlDesignHub';
import { IoAndDatabase } from './chapter3/IoAndDatabase';

export interface Chapter3SectionProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

interface SubAnchorNav {
  id: string;
  range: string;
  label: LocalizedText;
  meta: LocalizedText;
  icon: React.ComponentType<{ className?: string }>;
}

const SUB_ANCHORS: SubAnchorNav[] = [
  {
    id: 'chapter-3-community',
    range: '3.1 – 3.3',
    label: {
      th: 'ระเบียบวิธี & วิเคราะห์ชุมชน',
      en: 'Methodology & Community',
      jp: '研究手法・地域分析',
    },
    meta: {
      th: '33 ราย • 6 เครื่องมือชุมชน',
      en: '33 Sample • 6 Tools',
      jp: '33名・6ツール',
    },
    icon: Users,
  },
  {
    id: 'chapter-3-hardware',
    range: '3.4 – 3.5',
    label: {
      th: 'วงจร ESP32 คู่ & ระบบเสียง',
      en: 'Dual-ESP32 & Audio',
      jp: 'デュアルESP32・音声',
    },
    meta: {
      th: '19 ขา GPIO • 6 เสียง MP3',
      en: '19 Pins • 6 MP3 Prompts',
      jp: '19ピン・6音声MP3',
    },
    icon: CircuitBoard,
  },
  {
    id: 'chapter-3-uml',
    range: '3.6 – 3.10',
    label: {
      th: 'ศูนย์รวมแผนภาพ UML',
      en: 'Interactive UML Hub',
      jp: 'UML設計ハブ',
    },
    meta: {
      th: 'UC • Class • SD • AD • State',
      en: '22 UML • State Stepper',
      jp: '全22図・状態遷移体験',
    },
    icon: Layers,
  },
  {
    id: 'chapter-3-io-db',
    range: '3.11 – 3.15',
    label: {
      th: 'UI ฐานข้อมูล & สเปกพัฒนา',
      en: 'I/O UI, DB & Dev Specs',
      jp: 'UI・DB・開発環境',
    },
    meta: {
      th: '15 หน้าจอ • 6 ตารางข้อมูล',
      en: '15 Screens • 6 Tables',
      jp: '15画面・6テーブル',
    },
    icon: Database,
  },
];

const QUICK_JUMP_LABEL: LocalizedText = {
  th: 'นำทางด่วนภายในบทที่ 3 (4 หมวดหลัก • 47 ภาพประกอบ)',
  en: 'Chapter 3 Quick Navigation (4 Modules • 47 Report Figures)',
  jp: '第3章クイックナビゲーション（4領域・全47図表）',
};

export const Chapter3Section: React.FC<Chapter3SectionProps> = ({ onOpenLightbox }) => {
  const { t } = useLanguage();

  const handleJump = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="chapter-3" data-section-anchor className="scroll-mt-24 space-y-12">
      <div>
        <SectionHeader
          id="chapter-3"
          numberBadge="03"
          chapterLabel={chapter3Intro.chapterNo}
          title={chapter3Intro.title}
          subtitle={chapter3Intro.lead}
          accent="emerald"
        />

        {/* Chapter 3 Quick Sub-Section Jump Bar */}
        <div className="no-print rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4 shadow-2xs">
          <div className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            {t(QUICK_JUMP_LABEL)}
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {SUB_ANCHORS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className="group flex items-center gap-3 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-3.5 py-2.5 text-left transition-all hover:border-[#0B4F3A] dark:hover:border-[#34D399] hover:bg-[#EBF6F1] dark:hover:bg-[#19332A]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399] shadow-2xs transition-colors group-hover:bg-[#0B4F3A] dark:group-hover:bg-[#10B981] group-hover:text-white dark:group-hover:text-[#052219]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-bold text-[#059669] dark:text-[#34D399]">
                      {item.range}
                    </div>
                    <div className="truncate text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                      {t(item.label)}
                    </div>
                    <div className="truncate text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                      {t(item.meta)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3.1 - 3.3 Research Methodology & Community Field Analysis */}
      <ResearchAndCommunity onOpenLightbox={onOpenLightbox} />

      {/* 3.4 - 3.5 System Architecture & Dual-Board Hardware Schematics */}
      <HardwareSchematics onOpenLightbox={onOpenLightbox} />

      {/* 3.6 - 3.10 Interactive UML System Design Hub */}
      <UmlDesignHub onOpenLightbox={onOpenLightbox} />

      {/* 3.11 - 3.15 Output/Input Design Gallery, ER & 6-Table DB, Dev Specs */}
      <IoAndDatabase onOpenLightbox={onOpenLightbox} />
    </section>
  );
};

export default Chapter3Section;

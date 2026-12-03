import React, { useEffect } from 'react';
import {
  Check,
  Contrast,
  Eye,
  Globe,
  Monitor,
  Moon,
  Palette,
  Projector,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Type,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Lang, LocalizedText } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import {
  AccentTheme,
  FontScale,
  ThemeMode,
  useSettings,
} from '../context/SettingsContext';

export interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const SETTINGS_TEXT = {
  drawerTitle: {
    th: 'ตั้งค่าการแสดงผลและโหมดมืด',
    en: 'Display Settings & Dark Mode',
    jp: '表示設定・ダークモード',
  },
  drawerSubtitle: {
    th: 'ปรับแต่งธีม ขนาดตัวอักษร ความคมชัด และโหมดนำเสนอหน้าชั้นเรียน',
    en: 'Customize theme, typography, accessibility, audio, and projector presentation',
    jp: 'テーマ・文字サイズ・コントラスト・音声・授業投影モードをカスタマイズ',
  },
  close: { th: 'ปิดการตั้งค่า', en: 'Close settings', jp: '設定を閉じる' },
  sections: {
    appearance: { th: 'รูปลักษณ์และธีมสี', en: 'Appearance & Theme', jp: '外観とテーマ' },
    reading: {
      th: 'การอ่านและการเข้าถึง (Accessibility)',
      en: 'Reading & Accessibility',
      jp: '閲覧性・アクセシビリティ',
    },
    classroom: {
      th: 'ห้องเรียน เสียง และภาษา',
      en: 'Classroom, Audio & Language',
      jp: '授業発表・音声・言語',
    },
  },
  themeLabel: { th: 'โหมดแสงสว่าง / โหมดมืด', en: 'Color Theme', jp: 'カラーテーマ' },
  themes: {
    light: { th: 'สว่าง', en: 'Light', jp: 'ライト' },
    dark: { th: 'มืด', en: 'Dark', jp: 'ダーク' },
    system: { th: 'ตามระบบ', en: 'System', jp: 'システム' },
  },
  accentLabel: { th: 'โทนสีเน้น (Accent Color)', en: 'Accent Palette', jp: 'アクセントカラー' },
  accents: {
    emerald: { th: 'Eco Emerald', en: 'Eco Emerald', jp: 'エコエメラルド' },
    teal: { th: 'Botanical Teal', en: 'Botanical Teal', jp: 'ボタニカルティール' },
    amber: { th: 'Solar Amber', en: 'Solar Amber', jp: 'ソーラーアンバー' },
  },
  fontLabel: { th: 'ขนาดตัวอักษร', en: 'Text Size', jp: '文字サイズ' },
  fontPreviewLabel: { th: 'ตัวอย่างการอ่าน', en: 'Live Reading Preview', jp: 'プレビュー表示' },
  fontPreviewSample: {
    th: '1 ขวด = 2 แต้ม • 100 แต้ม แลกคูปองส่วนลด 5 บาท ณ ร้านค้าชุมชนบางเคียน ซอย 9',
    en: '1 Bottle = 2 Points • Redeem 100 Points for a 5 THB QR Coupon in Bang Khian Soi 9',
    jp: '1本＝2ポイント・100ポイントでバンキエン・ソイ9提携店舗の5バーツQR割引券と交換',
  },
  highContrast: {
    title: { th: 'โหมดความคมชัดสูง (High Contrast)', en: 'High Contrast Mode', jp: 'ハイコントラスト表示' },
    desc: {
      th: 'เพิ่มความเข้มของเส้นขอบ ข้อความ และกรอบโฟกัสสำหรับจอโปรเจกเตอร์หรือผู้มีสายตาเลือนราง',
      en: 'Sharper borders, deeper text contrast, and stronger focus rings for readability',
      jp: '枠線・文字コントラスト・フォーカス表示を強化し、視認性を高めます',
    },
  },
  reduceMotion: {
    title: { th: 'ลดการเคลื่อนไหว (Reduce Motion)', en: 'Reduce Motion', jp: '視差効果・アニメーション軽減' },
    desc: {
      th: 'ปิดแอนิเมชันและการเลื่อนแบบนุ่มนวลเพื่อความสบายตา',
      en: 'Disables smooth animations and transitions for motion sensitivity',
      jp: '画面遷移やアニメーションを抑え、目の負担を軽減します',
    },
  },
  readingProgress: {
    title: { th: 'แถบความคืบหน้าการอ่าน', en: 'Reading Progress Bar', jp: '読書進捗バー表示' },
    desc: {
      th: 'แสดงแถบสีด้านบนสุดของหน้าจอเพื่อติดตามตำแหน่งในรายงาน',
      en: 'Shows a slim progress indicator along the top navigation bar',
      jp: 'ナビゲーション上部にレポート閲覧位置を示すプログレスバーを表示',
    },
  },
  projector: {
    title: { th: 'โหมดโปรเจกเตอร์หน้าชั้นเรียน', en: 'Classroom Projector Preset', jp: '教室プロジェクター最適化プリセット' },
    desc: {
      th: 'ตั้งค่า 1 คลิก: ตัวอักษรใหญ่ (L) + ความคมชัดสูง + แถบความคืบหน้า สำหรับนำเสนอหน้าห้อง',
      en: '1-click classroom optimization: Large Text (L) + High Contrast + Reading Progress',
      jp: 'ワンクリック設定：文字サイズL＋ハイコントラスト＋進捗バーを授業発表用に最適化',
    },
    apply: { th: 'เปิดใช้พรีเซต', en: 'Apply Preset', jp: 'プリセット適用' },
    active: { th: 'เปิดใช้งานอยู่', en: 'Active', jp: '適用中' },
  },
  sound: {
    title: { th: 'เสียงประกอบระบบ (ESP-NOW Audio)', en: 'Global Sound Effects', jp: '音声ガイド・効果音（ESP-NOW）' },
    desc: {
      th: 'เปิดหรือปิดเสียงพูด MP3 จากตู้รับขวดจำลองและแผงทดสอบเสียงบทที่ 3',
      en: 'Syncs audio playback across the Live Bin Simulator and Ch.3 Audio Soundboard',
      jp: 'シミュレーターおよび第3章音声パネルのMP3再生を一括でオン/オフします',
    },
  },
  languageLabel: { th: 'ภาษาแสดงผล (3 ภาษา)', en: 'Display Language', jp: '表示言語（3言語切替）' },
  reset: { th: 'คืนค่าเริ่มต้น', en: 'Reset to Defaults', jp: '初期設定に戻す' },
  statusSummary: {
    light: { th: 'โหมดสว่าง', en: 'Light', jp: 'ライト' },
    dark: { th: 'โหมดมืด', en: 'Dark', jp: 'ダーク' },
    contrastOn: { th: 'คมชัดสูง', en: 'High Contrast', jp: '高コントラスト' },
    muted: { th: 'ปิดเสียง', en: 'Muted', jp: '消音' },
  },
} satisfies Record<string, unknown>;

const THEME_OPTIONS: { value: ThemeMode; icon: React.ComponentType<{ className?: string }>; label: LocalizedText }[] = [
  { value: 'light', icon: Sun, label: SETTINGS_TEXT.themes.light },
  { value: 'dark', icon: Moon, label: SETTINGS_TEXT.themes.dark },
  { value: 'system', icon: Monitor, label: SETTINGS_TEXT.themes.system },
];

const ACCENT_OPTIONS: {
  value: AccentTheme;
  label: LocalizedText;
  primarySwatch: string;
  secondarySwatch: string;
}[] = [
  {
    value: 'emerald',
    label: SETTINGS_TEXT.accents.emerald,
    primarySwatch: '#0B4F3A',
    secondarySwatch: '#10B981',
  },
  {
    value: 'teal',
    label: SETTINGS_TEXT.accents.teal,
    primarySwatch: '#0F4C5C',
    secondarySwatch: '#14B8A6',
  },
  {
    value: 'amber',
    label: SETTINGS_TEXT.accents.amber,
    primarySwatch: '#92400E',
    secondarySwatch: '#F59E0B',
  },
];

const FONT_OPTIONS: { value: FontScale; short: string; pct: string }[] = [
  { value: 'sm', short: 'S', pct: '94%' },
  { value: 'md', short: 'M', pct: '100%' },
  { value: 'lg', short: 'L', pct: '110%' },
  { value: 'xl', short: 'XL', pct: '120%' },
];

const LANG_CHOICES: { code: Lang; label: string }[] = [
  { code: 'th', label: 'ภาษาไทย' },
  { code: 'en', label: 'English' },
  { code: 'jp', label: '日本語' },
];

interface ToggleRowProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({
  icon: Icon,
  title,
  description,
  checked,
  onChange,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className="flex w-full items-start justify-between gap-3 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/80 dark:bg-[#142721]/80 p-3 text-left transition-colors hover:border-[#10B981] dark:hover:border-[#34D399]"
  >
    <div className="flex items-start gap-2.5 min-w-0">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#0E1C18] border border-[#DDE9E3] dark:border-[#1F3B32] text-[#0B4F3A] dark:text-[#34D399]">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <div className="text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">{title}</div>
        <p className="mt-0.5 text-[11px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {description}
        </p>
      </div>
    </div>

    <span
      aria-hidden="true"
      className={`mt-1 relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
        checked
          ? 'bg-[#0B4F3A] dark:bg-[#10B981]'
          : 'bg-slate-300 dark:bg-slate-700'
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
          checked ? 'translate-x-4.5' : 'translate-x-0.5'
        }`}
      />
    </span>
  </button>
);

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ isOpen, onClose }) => {
  const { lang, setLang, t } = useLanguage();
  const {
    settings,
    resolvedTheme,
    isProjectorPresetActive,
    setTheme,
    setFontScale,
    setAccent,
    setHighContrast,
    setReduceMotion,
    setShowReadingProgress,
    setSoundEnabled,
    applyProjectorPreset,
    resetSettings,
  } = useSettings();

  // Lock body scroll and close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const summaryParts = [
    resolvedTheme === 'dark'
      ? t(SETTINGS_TEXT.statusSummary.dark)
      : t(SETTINGS_TEXT.statusSummary.light),
    settings.fontScale.toUpperCase(),
    ...(settings.highContrast ? [t(SETTINGS_TEXT.statusSummary.contrastOn)] : []),
    ...(!settings.soundEnabled ? [t(SETTINGS_TEXT.statusSummary.muted)] : []),
  ];

  return (
    <div
      data-settings-drawer
      data-modal-overlay
      role="dialog"
      aria-modal="true"
      aria-label={t(SETTINGS_TEXT.drawerTitle)}
      className="no-print fixed inset-0 z-50 flex justify-end bg-[#071A14]/60 dark:bg-black/70 backdrop-blur-xs"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#0F172A] dark:text-[#ECFDF5] shadow-2xl">
        {/* Sticky Drawer Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl eco-accent-btn shadow-xs">
              <SlidersHorizontal className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold tracking-tight text-[#0F172A] dark:text-[#ECFDF5]">
                {t(SETTINGS_TEXT.drawerTitle)}
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {t(SETTINGS_TEXT.drawerSubtitle)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t(SETTINGS_TEXT.close)}
            className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] p-2 text-[#475569] dark:text-[#CBD5E1] transition-colors hover:border-[#0B4F3A] hover:text-[#0B4F3A] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Settings Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* 1. Appearance & Theme */}
          <section className="space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B4F3A] dark:text-[#34D399]">
              <Palette className="h-3.5 w-3.5" />
              <span>{t(SETTINGS_TEXT.sections.appearance)}</span>
            </div>

            {/* Light / Dark / System Segmented Control */}
            <div>
              <div className="mb-2 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                {t(SETTINGS_TEXT.themeLabel)}
              </div>
              <div
                role="radiogroup"
                aria-label={t(SETTINGS_TEXT.themeLabel)}
                className="grid grid-cols-3 gap-2 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-1.5"
              >
                {THEME_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = settings.theme === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTheme(opt.value)}
                      className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2.5 text-xs font-bold transition-all ${
                        active
                          ? 'eco-accent-btn shadow-sm'
                          : 'text-[#475569] dark:text-[#94A3B8] hover:bg-white dark:hover:bg-[#0E1C18] hover:text-[#0F172A] dark:hover:text-[#ECFDF5]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{t(opt.label)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accent Color Swatches */}
            <div>
              <div className="mb-2 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                {t(SETTINGS_TEXT.accentLabel)}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {ACCENT_OPTIONS.map((opt) => {
                  const active = settings.accent === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAccent(opt.value)}
                      className={`relative flex flex-col items-center gap-2 rounded-xl border p-2.5 text-center transition-all ${
                        active
                          ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#EBF6F1] dark:bg-[#142721] ring-2 ring-[#10B981]/30'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] hover:border-[#10B981]/60'
                      }`}
                    >
                      <span className="flex items-center -space-x-1.5">
                        <span
                          className="h-5 w-5 rounded-full border-2 border-white dark:border-[#0E1C18] shadow-xs"
                          style={{ backgroundColor: opt.primarySwatch }}
                        />
                        <span
                          className="h-5 w-5 rounded-full border-2 border-white dark:border-[#0E1C18] shadow-xs"
                          style={{ backgroundColor: opt.secondarySwatch }}
                        />
                      </span>
                      <span className="text-[11px] font-bold leading-tight text-[#0F172A] dark:text-[#ECFDF5]">
                        {t(opt.label)}
                      </span>
                      {active && (
                        <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0B4F3A] dark:bg-[#34D399] text-white dark:text-[#052219]">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 2. Reading & Accessibility */}
          <section className="space-y-3 border-t border-[#DDE9E3] dark:border-[#1F3B32] pt-5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B4F3A] dark:text-[#34D399]">
              <Type className="h-3.5 w-3.5" />
              <span>{t(SETTINGS_TEXT.sections.reading)}</span>
            </div>

            {/* Font Size Stepper + Live Preview */}
            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/80 dark:bg-[#142721]/80 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(SETTINGS_TEXT.fontLabel)}
                </span>
                <span className="font-mono text-[11px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                  {FONT_OPTIONS.find((f) => f.value === settings.fontScale)?.pct}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {FONT_OPTIONS.map((opt) => {
                  const active = settings.fontScale === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFontScale(opt.value)}
                      className={`rounded-lg border py-2 text-center transition-all ${
                        active
                          ? 'eco-accent-btn border-transparent shadow-xs'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981]'
                      }`}
                    >
                      <div className="font-mono text-xs font-extrabold">{opt.short}</div>
                      <div className="text-[10px] opacity-80">{opt.pct}</div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5 rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] px-3 py-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {t(SETTINGS_TEXT.fontPreviewLabel)}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(SETTINGS_TEXT.fontPreviewSample)}
                </p>
              </div>
            </div>

            <ToggleRow
              icon={Contrast}
              title={t(SETTINGS_TEXT.highContrast.title)}
              description={t(SETTINGS_TEXT.highContrast.desc)}
              checked={settings.highContrast}
              onChange={setHighContrast}
            />

            <ToggleRow
              icon={Sparkles}
              title={t(SETTINGS_TEXT.reduceMotion.title)}
              description={t(SETTINGS_TEXT.reduceMotion.desc)}
              checked={settings.reduceMotion}
              onChange={setReduceMotion}
            />

            <ToggleRow
              icon={Eye}
              title={t(SETTINGS_TEXT.readingProgress.title)}
              description={t(SETTINGS_TEXT.readingProgress.desc)}
              checked={settings.showReadingProgress}
              onChange={setShowReadingProgress}
            />
          </section>

          {/* 3. Classroom, Audio & Language */}
          <section className="space-y-3 border-t border-[#DDE9E3] dark:border-[#1F3B32] pt-5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B4F3A] dark:text-[#34D399]">
              <Projector className="h-3.5 w-3.5" />
              <span>{t(SETTINGS_TEXT.sections.classroom)}</span>
            </div>

            {/* 1-Click Classroom Projector Preset Card */}
            <div className="rounded-xl border border-[#FDE047] dark:border-[#FBBF24]/40 bg-[#FEF9C3]/65 dark:bg-[#FBBF24]/10 p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAB308] text-[#0F172A]">
                    <Projector className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-extrabold text-[#854D0E] dark:text-[#FDE68A]">
                      {t(SETTINGS_TEXT.projector.title)}
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#713F12] dark:text-[#FDE68A]/80">
                      {t(SETTINGS_TEXT.projector.desc)}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={applyProjectorPreset}
                className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-extrabold transition-all ${
                  isProjectorPresetActive
                    ? 'bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219]'
                    : 'bg-[#EAB308] text-[#0F172A] hover:bg-[#CA8A04] hover:text-white'
                }`}
              >
                {isProjectorPresetActive ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>{t(SETTINGS_TEXT.projector.active)}</span>
                  </>
                ) : (
                  <>
                    <Projector className="h-3.5 w-3.5" />
                    <span>{t(SETTINGS_TEXT.projector.apply)}</span>
                  </>
                )}
              </button>
            </div>

            <ToggleRow
              icon={settings.soundEnabled ? Volume2 : VolumeX}
              title={t(SETTINGS_TEXT.sound.title)}
              description={t(SETTINGS_TEXT.sound.desc)}
              checked={settings.soundEnabled}
              onChange={setSoundEnabled}
            />

            {/* Trilingual Language Selector */}
            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/80 dark:bg-[#142721]/80 p-3">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                <Globe className="h-3.5 w-3.5 text-[#0B4F3A] dark:text-[#34D399]" />
                <span>{t(SETTINGS_TEXT.languageLabel)}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {LANG_CHOICES.map((opt) => {
                  const active = lang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLang(opt.code)}
                      className={`rounded-lg border py-2 text-xs font-bold transition-all ${
                        active
                          ? 'eco-accent-btn border-transparent shadow-xs'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#475569] dark:text-[#CBD5E1] hover:border-[#10B981]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] px-5 py-3.5">
          <span className="inline-flex items-center rounded-full border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] px-2.5 py-1 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
            {summaryParts.join(' • ')}
          </span>

          <button
            type="button"
            onClick={resetSettings}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#142721] px-3 py-1.5 text-xs font-bold text-[#475569] dark:text-[#CBD5E1] transition-colors hover:border-red-400 hover:text-red-600 dark:hover:text-red-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t(SETTINGS_TEXT.reset)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

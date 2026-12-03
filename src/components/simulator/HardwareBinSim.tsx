import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Gauge,
  Keyboard,
  Lock,
  Radio,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Unlock,
  Volume2,
  Waves,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SIM_TEXT } from './simI18n';
import {
  BinFsmState,
  censorPhone,
  formatPhoneSlots,
  HardwareTelemetry,
  MAX_BIN_CAPACITY,
  POINTS_PER_BOTTLE,
  VILLAGE_GOAL_TARGET,
} from './simState';

export interface HardwareBinSimProps {
  binState: BinFsmState;
  phoneBuffer: string;
  activePhone: string | null;
  sessionBottles: number;
  binCount: number;
  villageGoal: number;
  antiCheatActive: boolean;
  antiCheatProgress: number;
  droppingBottleAnim: boolean;
  telemetry: HardwareTelemetry;
  errorHint: string | null;
  highlighted?: boolean;
  compact?: boolean;
  onKeyPress: (key: string) => void;
  onQuickFill: (phone: string) => void;
  onQuickAdminReset: () => void;
  onDropBottle: () => void;
  onJumpNearFull: () => void;
  onTestWelcomeAudio: () => void;
}

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'] as const;

export const HardwareBinSim: React.FC<HardwareBinSimProps> = ({
  binState,
  phoneBuffer,
  activePhone,
  sessionBottles,
  binCount,
  villageGoal,
  antiCheatActive,
  antiCheatProgress,
  droppingBottleAnim,
  telemetry,
  errorHint,
  highlighted = false,
  compact = false,
  onKeyPress,
  onQuickFill,
  onQuickAdminReset,
  onDropBottle,
  onJumpNearFull,
  onTestWelcomeAudio,
}) => {
  const { t } = useLanguage();
  const [keyboardCapture, setKeyboardCapture] = useState(false);
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  // Optional physical keyboard capture (never interferes with text inputs or Ctrl/Meta/Arrows)
  useEffect(() => {
    if (!keyboardCapture) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      let mapped: string | null = null;
      if (/^[0-9]$/.test(e.key)) mapped = e.key;
      else if (e.key === '*' || e.key === 'Enter') mapped = '*';
      else if (e.key === '#' || e.key === 'Backspace' || e.key === 'Escape') mapped = '#';

      if (mapped) {
        e.preventDefault();
        setPressedKey(mapped);
        onKeyPress(mapped);
        window.setTimeout(() => setPressedKey(null), 140);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboardCapture, onKeyPress]);

  const handleVirtualKey = (key: string) => {
    setPressedKey(key);
    onKeyPress(key);
    window.setTimeout(() => setPressedKey(null), 140);
  };

  const lidOpen = binState === 'ACTIVE' && !antiCheatActive && binCount < MAX_BIN_CAPACITY;
  const canDropBottle = lidOpen && !droppingBottleAnim;
  const capacityPct = Math.min(100, Math.round((binCount / MAX_BIN_CAPACITY) * 100));
  const villagePct = Math.min(100, Math.round((villageGoal / VILLAGE_GOAL_TARGET) * 100));
  const isNearFull = binCount >= 135 && binCount < MAX_BIN_CAPACITY;
  const isFull = binState === 'FULL' || binCount >= MAX_BIN_CAPACITY;
  const readyToConfirm =
    (binState === 'IDLE' || binState === 'ERROR') &&
    (phoneBuffer.length === 10 || phoneBuffer === '#9999');

  const rgbDotClass: Record<HardwareTelemetry['rgbColor'], string> = {
    cyan: 'bg-cyan-400 shadow-[0_0_10px_#22d3ee]',
    emerald: 'bg-emerald-400 shadow-[0_0_10px_#34d399]',
    amber: 'bg-amber-400 shadow-[0_0_10px_#fbbf24]',
    red: 'bg-red-500 shadow-[0_0_10px_#ef4444]',
    blue: 'bg-sky-400 shadow-[0_0_10px_#38bdf8]',
  };

  return (
    <div
      className={`eco-card overflow-hidden transition-all duration-300 ${
        highlighted
          ? 'ring-2 ring-[#EAB308] dark:ring-[#FBBF24] ring-offset-2 ring-offset-[#F7FAF8] dark:ring-offset-[#07120F]'
          : 'border-[#DDE9E3] dark:border-[#1F3B32]'
      }`}
    >
      {/* Yellow Real-World Smart Bin Enclosure Header */}
      <div className="bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#D97706] px-4 py-3 text-[#0F172A]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#FACC15] shadow-sm">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#0F172A]/90 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#FACC15]">
                  PANEL 1 • HARDWARE
                </span>
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${rgbDotClass[telemetry.rgbColor]}`}
                  title="GPIO48 NeoPixel RGB"
                />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold leading-tight text-[#0F172A]">
                {t(SIM_TEXT.hardware.panelTitle)}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onTestWelcomeAudio}
              className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A]/10 px-2.5 py-1.5 text-[11px] font-bold text-[#0F172A] transition hover:bg-[#0F172A]/20"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>{t(SIM_TEXT.hardware.testWelcome)}</span>
            </button>
            <button
              type="button"
              onClick={onJumpNearFull}
              className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1.5 text-[11px] font-bold text-[#FEF08A] transition hover:bg-[#1E293B]"
            >
              <AlertTriangle className="h-3.5 w-3.5 text-[#FACC15]" />
              <span>{t(SIM_TEXT.hardware.jumpNearFull)}</span>
            </button>
          </div>
        </div>
        <p className="mt-1 text-[11px] font-medium text-[#0F172A]/80">
          {t(SIM_TEXT.hardware.panelSubtitle)}
        </p>
      </div>

      {/* Main Bin Chassis Body */}
      <div className="p-4 sm:p-5 bg-gradient-to-b from-[#FFFBEB]/60 via-white to-[#F8FAFC] dark:from-[#1B190D]/70 dark:via-[#0E1C18] dark:to-[#0A1612] space-y-4">
        {/* Top Row: ILI9341 TFT LCD Screen + Mechanical Servo/IR Chute */}
        <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-12'}`}>
          {/* ILI9341 240x320 TFT LCD Display Bezel */}
          <div className={compact ? '' : 'md:col-span-7'}>
            <div className="rounded-2xl border-4 border-[#1E293B] bg-[#0B1120] p-2 shadow-inner">
              {/* Hardware PCB Silkscreen Top Strip */}
              <div className="mb-1.5 flex items-center justify-between px-1 font-mono text-[9px] text-slate-400">
                <span>ILI9341 2.8&quot; SPI TFT</span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>FSM: {binState}</span>
                </span>
              </div>

              {/* Actual LCD Viewport */}
              <div
                className={`relative min-h-[212px] overflow-hidden rounded-lg border border-cyan-500/30 font-mono transition-colors duration-300 ${
                  binState === 'SAVING'
                    ? 'bg-[#0284C7] text-[#051B2C]'
                    : binState === 'FULL'
                      ? 'bg-[#2A080C] text-red-100'
                      : binState === 'RESETTING'
                        ? 'bg-[#042F2E] text-emerald-100'
                        : 'bg-[#06112C] text-white'
                }`}
              >
                {/* Subtle LCD scanline overlay */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 1px, transparent 1px, transparent 3px)',
                  }}
                />

                {/* STATE: IDLE / STANDBY (Matches Fig. 3.33) */}
                {(binState === 'IDLE' || binState === 'ERROR') && (
                  <div className="relative z-10 flex h-full min-h-[212px] flex-col justify-between p-3.5">
                    <div className="text-center text-sm sm:text-base font-extrabold tracking-widest text-white drop-shadow-[0_0_6px_rgba(56,189,248,0.5)]">
                      BANG KHIAN ECO-HUB
                    </div>

                    <div className="my-2 overflow-hidden rounded-xl border-2 border-[#38BDF8] bg-[#0B2252]/90">
                      <div className="bg-[#1D4ED8]/80 px-3 py-1 text-[10px] font-bold tracking-wider text-cyan-100">
                        {binState === 'ERROR'
                          ? 'ERROR: MEMBER NOT REGISTERED'
                          : 'IDENTIFICATION REQUIRED'}
                      </div>
                      <div className="px-3 py-2.5 text-center">
                        <div
                          className={`text-base sm:text-lg font-bold tracking-[0.18em] ${
                            binState === 'ERROR' ? 'text-rose-300' : 'text-cyan-200'
                          }`}
                        >
                          {phoneBuffer.startsWith('#')
                            ? `${phoneBuffer}_`
                            : formatPhoneSlots(phoneBuffer)}
                        </div>
                        {binState === 'ERROR' && (
                          <div className="mt-1 text-[10px] font-semibold text-amber-300">
                            REGISTER ON LINE OA FIRST
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-bold tracking-wider text-cyan-200">
                        <span>
                          VILLAGE GOAL: {villageGoal}/{VILLAGE_GOAL_TARGET}
                        </span>
                        <span>{villagePct}%</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full border border-cyan-300/80 bg-[#040B1C] p-0.5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] transition-all duration-500"
                          style={{ width: `${villagePct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-2 border-t border-cyan-500/20 pt-1.5 text-center text-[10px] font-bold tracking-wider text-cyan-300">
                      {readyToConfirm
                        ? 'PRESS [*] TO VERIFY NOW'
                        : 'PRESS NUMBER TO START SESSION'}
                    </div>
                  </div>
                )}

                {/* STATE: VERIFYING */}
                {binState === 'VERIFYING' && (
                  <div className="relative z-10 flex min-h-[212px] flex-col items-center justify-center gap-3 p-4 text-center">
                    <div className="h-9 w-9 animate-spin rounded-full border-4 border-cyan-400/30 border-t-cyan-300" />
                    <div className="text-sm font-extrabold tracking-widest text-cyan-200">
                      VERIFYING MEMBER...
                    </div>
                    <div className="rounded-lg border border-cyan-400/40 bg-[#0B2252] px-3 py-1 text-xs font-bold tracking-widest text-white">
                      {formatPhoneSlots(phoneBuffer)}
                    </div>
                    <div className="text-[10px] text-cyan-300/80">
                      CORE 0 → HTTPS GAS API → SHEETS DB
                    </div>
                  </div>
                )}

                {/* STATE: ACTIVE (Matches Fig. 3.34) */}
                {binState === 'ACTIVE' && (
                  <div className="relative z-10 flex min-h-[212px] flex-col justify-between">
                    <div className="bg-[#00D4FF] px-3 py-1.5 text-center text-xs sm:text-sm font-extrabold tracking-widest text-[#06112C]">
                      HERO SESSION ACTIVE
                    </div>

                    <div className="mx-3 my-2 flex-1 rounded-xl border-2 border-[#22D3EE] bg-[#08173B]/90 px-3 py-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px] font-bold text-cyan-200">
                        <span>RECYCLER ID: {activePhone ? censorPhone(activePhone) : '---'}</span>
                        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
                          +{sessionBottles * POINTS_PER_BOTTLE} PTS
                        </span>
                      </div>

                      <div className="my-2 text-center">
                        <div className="text-2xl sm:text-3xl font-black tracking-widest text-white drop-shadow-[0_0_8px_rgba(34,211,238,0.45)]">
                          BOTTLES:{sessionBottles}
                        </div>
                        {antiCheatActive && (
                          <div className="mt-1 inline-flex items-center gap-1 rounded bg-amber-500/25 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                            <Lock className="h-3 w-3" />
                            <span>PWM ANTI-CHEAT LOCK...</span>
                          </div>
                        )}
                      </div>

                      <div className="text-[9px] text-cyan-300/80 flex justify-between">
                        <span>BIN: {binCount}/{MAX_BIN_CAPACITY}</span>
                        <span>SERVO: {telemetry.servoAngle}°</span>
                      </div>
                    </div>

                    <div className="pb-2 text-center text-[10px] font-bold tracking-wider text-[#22D3EE]">
                      INSERT BOTTLES NOW | [*] FINISH
                    </div>
                  </div>
                )}

                {/* STATE: SAVING (Matches Fig. 3.36) */}
                {binState === 'SAVING' && (
                  <div className="relative z-10 flex min-h-[212px] flex-col items-center justify-center gap-2 p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-black tracking-[0.18em] text-[#051B2C] animate-pulse">
                      SAVING...
                    </div>
                    <div className="text-[11px] font-bold text-[#051B2C]/80">
                      +{sessionBottles} BOTTLES → +{sessionBottles * POINTS_PER_BOTTLE} PTS
                    </div>
                    <div className="text-[10px] font-semibold text-[#051B2C]/75">
                      GOOGLE SHEETS + LINE OA PUSH
                    </div>
                  </div>
                )}

                {/* STATE: FULL (150/150) */}
                {binState === 'FULL' && (
                  <div className="relative z-10 flex min-h-[212px] flex-col justify-between">
                    <div className="bg-red-600 px-3 py-1.5 text-center text-xs font-extrabold tracking-wider text-white flex items-center justify-center gap-1.5">
                      <ShieldAlert className="h-4 w-4" />
                      <span>BIN FULL ({binCount}/{MAX_BIN_CAPACITY})</span>
                    </div>

                    <div className="px-3 py-3 text-center space-y-2">
                      <div className="text-sm font-extrabold tracking-widest text-red-300">
                        OUT OF SERVICE
                      </div>
                      <div className="rounded-lg border border-red-400/40 bg-red-950/80 px-2.5 py-1.5 text-[10px] text-red-200">
                        LINE NOTIFY SENT TO ADMIN
                      </div>
                      <div className="text-[10px] font-bold text-amber-300">
                        ADMIN PIN: {phoneBuffer || '#9999* / 0000000000*'}
                      </div>
                    </div>

                    <div className="bg-red-950/90 px-2 py-1.5 text-center text-[9px] font-bold tracking-wider text-red-200">
                      EMPTY BIN &amp; ENTER ADMIN RESET CODE
                    </div>
                  </div>
                )}

                {/* STATE: RESETTING */}
                {binState === 'RESETTING' && (
                  <div className="relative z-10 flex min-h-[212px] flex-col items-center justify-center gap-2 p-4 text-center">
                    <RotateCcw className="h-8 w-8 animate-spin text-emerald-300" />
                    <div className="text-sm font-extrabold tracking-widest text-emerald-200">
                      RESETTING BIN COUNTER...
                    </div>
                    <div className="text-[10px] text-emerald-300/80">
                      NVS FLASH → 0/{MAX_BIN_CAPACITY} • LINE NOTIFY SENT
                    </div>
                  </div>
                )}
              </div>
            </div>

            {errorHint && (
              <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-500/40 dark:bg-amber-500/15 px-3 py-2 text-xs font-medium text-amber-900 dark:text-amber-200">
                {errorHint}
              </div>
            )}
          </div>

          {/* Animated Servo Lid + IR Chute + Capacity Gauge */}
          <div className={compact ? '' : 'md:col-span-5 flex flex-col justify-between gap-3'}>
            {/* Mechanical Chute Chamber */}
            <div className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-slate-900 p-3 text-white shadow-sm">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="flex items-center gap-1.5 text-slate-200">
                  {lidOpen ? (
                    <Unlock className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-amber-400" />
                  )}
                  <span>
                    {antiCheatActive
                      ? t(SIM_TEXT.hardware.antiCheatActive)
                      : lidOpen
                        ? t(SIM_TEXT.hardware.lidOpen)
                        : t(SIM_TEXT.hardware.lidClosed)}
                  </span>
                </span>
                <span className="font-mono text-[10px] text-cyan-300">{telemetry.servoAngle}°</span>
              </div>

              {/* Visual Chute & Rotating Servo Lid */}
              <div className="relative mt-2.5 h-28 overflow-hidden rounded-lg border border-slate-700 bg-gradient-to-b from-slate-950 to-slate-900 px-3 py-2">
                {/* Chute Left/Right Guides */}
                <div className="absolute left-1/2 top-7 h-20 w-24 -translate-x-1/2 border-x-2 border-dashed border-slate-600/80 bg-slate-800/30" />

                {/* Hinged Servo Lid Arm */}
                <div className="relative z-20 mx-auto mt-1 flex w-28 items-center">
                  <div className="h-3 w-3 rounded-full border-2 border-amber-400 bg-slate-800 shadow" />
                  <div
                    className={`h-2.5 flex-1 origin-left rounded-r-full transition-transform duration-500 ease-out ${
                      lidOpen
                        ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                        : antiCheatActive
                          ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                          : isFull
                            ? 'bg-gradient-to-r from-red-500 to-rose-400'
                            : 'bg-gradient-to-r from-slate-400 to-slate-500'
                    }`}
                    style={{
                      transform: lidOpen ? 'rotate(-52deg)' : 'rotate(0deg)',
                    }}
                  />
                </div>

                {/* Falling PET Bottle Animation */}
                {droppingBottleAnim && (
                  <div className="pointer-events-none absolute left-1/2 top-3 z-10 -translate-x-1/2 animate-bounce">
                    <svg
                      width="28"
                      height="44"
                      viewBox="0 0 28 44"
                      fill="none"
                      aria-hidden="true"
                      className="drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]"
                    >
                      <rect x="10" y="2" width="8" height="5" rx="1.5" fill="#06B6D4" />
                      <path
                        d="M9 7H19L22 14V38C22 40.2 20.2 42 18 42H10C7.8 42 6 40.2 6 38V14L9 7Z"
                        fill="#38BDF8"
                        fillOpacity="0.85"
                        stroke="#E0F2FE"
                        strokeWidth="1.5"
                      />
                      <rect x="7" y="19" width="14" height="8" fill="#10B981" fillOpacity="0.85" />
                    </svg>
                  </div>
                )}

                {/* IR Optical Sensor Beam (GPIO7) */}
                <div className="absolute inset-x-3 bottom-5 flex items-center justify-between">
                  <span className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[8px] text-slate-300">
                    IR TX
                  </span>
                  <div
                    className={`mx-1 h-0.5 flex-1 transition-all duration-150 ${
                      telemetry.irPulse
                        ? 'bg-red-500 shadow-[0_0_12px_#ef4444] h-1'
                        : 'border-t-2 border-dashed border-cyan-400/60'
                    }`}
                  />
                  <span className="rounded bg-slate-800 px-1 py-0.5 font-mono text-[8px] text-slate-300">
                    GPIO7
                  </span>
                </div>

                <div className="absolute inset-x-2 bottom-1 text-center font-mono text-[9px]">
                  <span className={telemetry.irPulse ? 'font-bold text-red-400' : 'text-slate-400'}>
                    {telemetry.irPulse
                      ? t(SIM_TEXT.hardware.irBeamTriggered)
                      : t(SIM_TEXT.hardware.irBeamClear)}
                  </span>
                </div>
              </div>

              {/* Anti-Cheat Processing Delay Bar */}
              {antiCheatActive && (
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between font-mono text-[10px] text-amber-300">
                    <span>PWM LOCK (15° → 85°)</span>
                    <span>{antiCheatProgress}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-100"
                      style={{ width: `${antiCheatProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Primary Bottle Drop / Finish CTA */}
              <div className="mt-2.5 flex flex-col gap-1.5">
                <button
                  type="button"
                  disabled={!canDropBottle}
                  onClick={onDropBottle}
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-extrabold transition ${
                    canDropBottle
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.98]'
                      : 'cursor-not-allowed bg-slate-800 text-slate-500'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t(SIM_TEXT.hardware.dropBottleBtn)}</span>
                </button>

                {binState === 'ACTIVE' && (
                  <button
                    type="button"
                    onClick={() => handleVirtualKey('*')}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-cyan-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{t(SIM_TEXT.hardware.finishSessionBtn)}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Bin Capacity Meter */}
            <div className="rounded-xl border border-[#DDE9E3] bg-white dark:border-[#1F3B32] dark:bg-[#142721] p-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                <span className="flex items-center gap-1.5">
                  <Gauge className="h-3.5 w-3.5 text-[#0B4F3A] dark:text-[#34D399]" />
                  <span>{t(SIM_TEXT.hardware.capacityLabel)}</span>
                </span>
                <span
                  className={`font-mono text-xs font-extrabold ${
                    isFull
                      ? 'text-red-600 dark:text-rose-400'
                      : isNearFull
                        ? 'text-amber-600 dark:text-amber-300'
                        : 'text-[#0B4F3A] dark:text-[#34D399]'
                  }`}
                >
                  {binCount} / {MAX_BIN_CAPACITY} {t(SIM_TEXT.hardware.bottlesUnit)}
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#07120F]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isFull
                      ? 'bg-red-500'
                      : isNearFull
                        ? 'bg-amber-500'
                        : 'bg-gradient-to-r from-[#0B4F3A] to-[#10B981] dark:from-[#10B981] dark:to-[#34D399]'
                  }`}
                  style={{ width: `${capacityPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Presenter Quick-Fill Bar & 4x3 Membrane Matrix Keypad */}
        <div className="rounded-xl border border-[#DDE9E3] bg-white dark:border-[#1F3B32] dark:bg-[#142721] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-[#1F3B32]">
            <div className="flex items-center gap-2">
              <Keyboard className="h-4 w-4 text-[#0B4F3A] dark:text-[#34D399]" />
              <span className="text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                {t(SIM_TEXT.hardware.keypadTitle)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setKeyboardCapture((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
                keyboardCapture
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-400/60 dark:bg-emerald-500/15 dark:text-emerald-200'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-[#2E5649] dark:bg-[#0A1612] dark:text-[#94A3B8] dark:hover:text-[#ECFDF5]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  keyboardCapture ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                }`}
              />
              <span>
                {keyboardCapture
                  ? t(SIM_TEXT.hardware.keyboardCaptureOn)
                  : t(SIM_TEXT.hardware.keyboardCaptureOff)}
              </span>
            </button>
          </div>

          {/* Quick-Fill Chips */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-[#94A3B8]">
              {t(SIM_TEXT.hardware.quickFillLabel)}
            </span>
            {!isFull ? (
              <>
                <button
                  type="button"
                  onClick={() => onQuickFill('0844369102')}
                  disabled={binState === 'ACTIVE' || binState === 'SAVING' || binState === 'VERIFYING'}
                  className="inline-flex items-center gap-1 rounded-full border border-[#C2D9CE] bg-[#EBF6F1] px-2.5 py-1 text-[11px] font-bold text-[#0B4F3A] transition hover:bg-[#D4EDE2] dark:border-[#2E5649] dark:bg-[#0B291F] dark:text-[#6EE7B7] dark:hover:bg-[#133A2C] disabled:opacity-45"
                >
                  <Zap className="h-3 w-3 text-[#10B981] dark:text-[#34D399]" />
                  <span>{t(SIM_TEXT.hardware.quickFillPrimary)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onQuickFill('0922720633')}
                  disabled={binState === 'ACTIVE' || binState === 'SAVING' || binState === 'VERIFYING'}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700 transition hover:bg-slate-100 dark:border-[#2E5649] dark:bg-[#0A1612] dark:text-[#CBD5E1] dark:hover:bg-[#1A332A] disabled:opacity-45"
                >
                  {t(SIM_TEXT.hardware.quickFillSecond)}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onQuickAdminReset}
                className="inline-flex items-center gap-1 rounded-full border border-red-300 bg-red-50 px-3 py-1 text-[11px] font-extrabold text-red-700 transition hover:bg-red-100 dark:border-rose-500/50 dark:bg-rose-500/20 dark:text-rose-200 dark:hover:bg-rose-500/30 animate-pulse"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{t(SIM_TEXT.hardware.quickAdminReset)}</span>
              </button>
            )}
          </div>

          {/* 4x3 Physical Membrane Matrix Keypad */}
          <div className="mt-3 grid grid-cols-3 gap-2 max-w-[300px] mx-auto rounded-xl border-2 border-slate-800 bg-slate-900 p-2.5 shadow-inner">
            {KEYPAD_KEYS.map((key) => {
              const isStar = key === '*';
              const isHash = key === '#';
              const isPressed = pressedKey === key;
              const shouldPulseStar = isStar && (readyToConfirm || binState === 'ACTIVE');

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleVirtualKey(key)}
                  className={`relative flex flex-col items-center justify-center rounded-lg border py-2 font-mono transition-all select-none ${
                    isPressed ? 'scale-95 brightness-110' : 'active:scale-95'
                  } ${
                    isStar
                      ? shouldPulseStar
                        ? 'border-emerald-300 bg-emerald-600 text-white shadow-[0_0_12px_rgba(16,185,129,0.75)] ring-2 ring-emerald-300/70'
                        : 'border-emerald-600/60 bg-emerald-700/80 text-white hover:bg-emerald-600'
                      : isHash
                        ? 'border-rose-600/60 bg-rose-700/80 text-white hover:bg-rose-600'
                        : 'border-sky-500/40 bg-slate-800 text-sky-100 hover:bg-slate-700'
                  }`}
                >
                  <span className="text-base font-extrabold leading-none">{key}</span>
                  {isStar && (
                    <span className="mt-0.5 text-[8px] font-sans font-bold uppercase tracking-wider text-emerald-100">
                      {binState === 'ACTIVE' ? 'FINISH' : 'OK'}
                    </span>
                  )}
                  {isHash && (
                    <span className="mt-0.5 text-[8px] font-sans font-bold uppercase tracking-wider text-rose-100">
                      CLR
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-2 text-center text-[10px] font-medium text-slate-500 dark:text-[#94A3B8]">
            {t(SIM_TEXT.hardware.keypadHint)}
          </p>
        </div>

        {/* Live Hardware Telemetry Strip (ESP-NOW Audio + GPIO Pulses) */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <Radio className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t(SIM_TEXT.hardware.telemetryTitle)}</span>
            </div>

            {telemetry.commandId !== null && telemetry.filename ? (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-cyan-950/70 px-2.5 py-0.5 font-mono text-[10px] font-bold text-cyan-200">
                <Waves className="h-3 w-3 text-cyan-400 animate-pulse" />
                <span>
                  CMD {telemetry.commandId}: {telemetry.filename}
                </span>
                <span className="rounded bg-slate-800 px-1 text-[9px] text-emerald-300">
                  {telemetry.source === 'mp3'
                    ? t(SIM_TEXT.hardware.audioSourceMp3)
                    : telemetry.source === 'synth'
                      ? t(SIM_TEXT.hardware.audioSourceSynth)
                      : t(SIM_TEXT.hardware.audioSourceMuted)}
                </span>
              </div>
            ) : (
              <span className="font-mono text-[10px] text-slate-500">ESP-NOW STANDBY</span>
            )}
          </div>

          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5 font-mono text-[10px]">
            <div
              className={`flex items-center justify-between rounded-md border px-2 py-1 ${
                telemetry.irPulse
                  ? 'border-red-500/70 bg-red-950/70 text-red-200'
                  : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              <span>GPIO7 IR</span>
              <span className={telemetry.irPulse ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                {telemetry.irPulse ? 'LOW' : 'HIGH'}
              </span>
            </div>
            <div
              className={`flex items-center justify-between rounded-md border px-2 py-1 ${
                lidOpen
                  ? 'border-emerald-500/50 bg-emerald-950/50 text-emerald-200'
                  : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              <span>GPIO6 PWM</span>
              <span className="font-bold text-cyan-300">{telemetry.servoAngle}°</span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-900 px-2 py-1 text-slate-300">
              <span>SPI LCD</span>
              <span className="font-bold text-sky-400">ILI9341</span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-900 px-2 py-1 text-slate-300">
              <span>I2S AUDIO</span>
              <span className="font-bold text-amber-300">SPIFFS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Columns3,
  Cpu,
  LayoutGrid,
  Radio,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { LocalizedText } from '../types/content';
import { SectionHeader } from './SectionHeader';
import { SIM_TEXT } from './simulator/simI18n';
import { EspNowAudioKey, soundEngine } from './simulator/soundEngine';
import {
  AdminRole,
  BinFsmState,
  COUPON_POINT_COST,
  COUPON_VALUE_THB,
  createInitialInviteKeys,
  createInitialLogs,
  createInitialMessages,
  createInitialShops,
  createInitialUsers,
  formatDateTimeNow,
  formatPhoneDashed,
  formatTimeNow,
  generateCouponCode,
  generateInviteKeyCode,
  generateLineId,
  HardwareTelemetry,
  LineChatMessage,
  MAX_BIN_CAPACITY,
  POINTS_PER_BOTTLE,
  SimCoupon,
  SimInviteKey,
  SimShop,
  SimUser,
  SyncPulseEvent,
  SystemLogEntry,
} from './simulator/simState';
import { HardwareBinSim } from './simulator/HardwareBinSim';
import { LineOaMode, LineOaSim } from './simulator/LineOaSim';
import { AdminDashboardSim, AdminSubTab } from './simulator/AdminDashboardSim';

type LayoutMode = 'studio' | 'three-col' | 'focused';
type FocusedPanel = 'hardware' | 'line' | 'admin';
type GuidedStep = 1 | 2 | 3 | 4 | null;

const INITIAL_BIN_COUNT = 146;
const INITIAL_VILLAGE_GOAL = 850;

const INITIAL_TELEMETRY: HardwareTelemetry = {
  lastCommand: null,
  commandId: null,
  filename: null,
  source: null,
  irPulse: false,
  servoAngle: 15,
  lcdActive: true,
  rgbColor: 'cyan',
};

export const SimulatorSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { settings, setSoundEnabled } = useSettings();
  const muted = !settings.soundEnabled;

  // Shared Synchronized Ecosystem State
  const [users, setUsers] = useState<SimUser[]>(createInitialUsers);
  const [shops, setShops] = useState<SimShop[]>(createInitialShops);
  const [coupons, setCoupons] = useState<SimCoupon[]>([]);
  const [inviteKeys, setInviteKeys] = useState<SimInviteKey[]>(createInitialInviteKeys);
  const [messages, setMessages] = useState<LineChatMessage[]>(createInitialMessages);
  const [logs, setLogs] = useState<SystemLogEntry[]>(createInitialLogs);

  // Panel 1: Hardware Bin FSM & Mechanics
  const [binState, setBinState] = useState<BinFsmState>('IDLE');
  const [phoneBuffer, setPhoneBuffer] = useState('');
  const [activeBinPhone, setActiveBinPhone] = useState<string | null>(null);
  const [sessionBottles, setSessionBottles] = useState(0);
  const [binCount, setBinCount] = useState(INITIAL_BIN_COUNT);
  const [villageGoal, setVillageGoal] = useState(INITIAL_VILLAGE_GOAL);
  const [antiCheatActive, setAntiCheatActive] = useState(false);
  const [antiCheatProgress, setAntiCheatProgress] = useState(0);
  const [droppingBottleAnim, setDroppingBottleAnim] = useState(false);
  const [errorHint, setErrorHint] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState<HardwareTelemetry>(INITIAL_TELEMETRY);

  // Panel 2: LINE OA State
  const [lineMode, setLineMode] = useState<LineOaMode>('resident');
  const [scannerOpen, setScannerOpen] = useState(false);
  const [activeLinePhone, setActiveLinePhone] = useState<string>('0844369102');

  // Panel 3: Admin Dashboard State
  const [adminRole, setAdminRole] = useState<AdminRole>('Admin');
  const [adminTab, setAdminTab] = useState<AdminSubTab>('dashboard');

  // Global Simulator Controls (Audio synced bi-directionally with SettingsContext)
  const [syncPulse, setSyncPulse] = useState<SyncPulseEvent | null>(null);
  const [guidedStep, setGuidedStep] = useState<GuidedStep>(1);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('studio');
  const [focusedPanel, setFocusedPanel] = useState<FocusedPanel>('hardware');

  // Stop any playing MP3 immediately if muted via Settings Drawer or Ribbon
  useEffect(() => {
    if (!settings.soundEnabled) {
      soundEngine.stop();
    }
  }, [settings.soundEnabled]);

  // Refs for fresh values inside timers & safe cleanup
  const usersRef = useRef(users);
  usersRef.current = users;
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const binStateRef = useRef(binState);
  binStateRef.current = binState;
  const binCountRef = useRef(binCount);
  binCountRef.current = binCount;
  const sessionBottlesRef = useRef(sessionBottles);
  sessionBottlesRef.current = sessionBottles;
  const activeBinPhoneRef = useRef(activeBinPhone);
  activeBinPhoneRef.current = activeBinPhone;

  const timeoutsRef = useRef<number[]>([]);
  const intervalsRef = useRef<number[]>([]);
  const pulseCounterRef = useRef(1);
  const msgCounterRef = useRef(10);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timeoutsRef.current = timeoutsRef.current.filter((tId) => tId !== id);
      fn();
    }, ms);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  const clearAllTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    intervalsRef.current.forEach((id) => window.clearInterval(id));
    timeoutsRef.current = [];
    intervalsRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
      soundEngine.stop();
    };
  }, [clearAllTimers]);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${Date.now()}-${msgCounterRef.current}`;
  };

  const triggerSyncPulse = useCallback(
    (channel: SyncPulseEvent['channel'], label: LocalizedText) => {
      pulseCounterRef.current += 1;
      const pulseId = pulseCounterRef.current;
      setSyncPulse({ id: pulseId, channel, label });
      scheduleTimeout(() => {
        setSyncPulse((curr) => (curr && curr.id === pulseId ? null : curr));
      }, 2400);
    },
    [scheduleTimeout]
  );

  const appendLog = useCallback(
    (type: SystemLogEntry['type'], message: LocalizedText) => {
      setLogs((prev) => [
        {
          id: nextId('log'),
          time: formatTimeNow(),
          type,
          message,
        },
        ...prev.slice(0, 29),
      ]);
    },
    []
  );

  const appendMessages = useCallback((items: Omit<LineChatMessage, 'id' | 'time'>[]) => {
    const time = formatTimeNow();
    setMessages((prev) => [
      ...prev.slice(-40),
      ...items.map((item) => ({
        ...item,
        id: nextId('msg'),
        time,
      })),
    ]);
  }, []);

  const dispatchAudio = useCallback(
    (key: EspNowAudioKey) => {
      void soundEngine.play(key, mutedRef.current).then((res) => {
        setTelemetry((prev) => ({
          ...prev,
          lastCommand: res.spec.key,
          commandId: res.spec.commandId,
          filename: res.spec.filename,
          source: res.source,
        }));
      });
    },
    []
  );

  // Trigger Full Alert (150/150) across Hardware, LINE Notify, and Admin Dashboard
  const triggerFullLock = useCallback(
    (finalCount: number) => {
      setBinCount(finalCount);
      setBinState('FULL');
      setActiveBinPhone(null);
      setSessionBottles(0);
      setPhoneBuffer('');
      setAntiCheatActive(false);
      setAntiCheatProgress(0);
      setErrorHint(null);
      setTelemetry((prev) => ({
        ...prev,
        servoAngle: 15,
        rgbColor: 'red',
      }));
      dispatchAudio('error');
      triggerSyncPulse('LINE-API', {
        th: 'แจ้งเตือน LINE Notify: ถังเต็ม 150/150!',
        en: 'LINE Notify Push: Bin FULL (150/150)!',
        jp: 'LINE Notify送信: 回収箱満杯 (150/150)!',
      });
      appendMessages([
        {
          sender: 'notify',
          kind: 'alert-full',
          binCount: finalCount,
          maxCapacity: MAX_BIN_CAPACITY,
        },
      ]);
      appendLog('bin-full', {
        th: `ถังรับขวดเต็มความจุ (${finalCount}/${MAX_BIN_CAPACITY} ขวด) — ส่งแจ้งเตือน LINE Notify ถึงแอดมินแล้ว`,
        en: `Eco-Bottle Bin reached full capacity (${finalCount}/${MAX_BIN_CAPACITY}) — LINE Notify alert sent to Admin.`,
        jp: `回収箱が満杯（${finalCount}/${MAX_BIN_CAPACITY}本）に到達 — 管理者へLINE Notify通知を送信しました。`,
      });
    },
    [appendLog, appendMessages, dispatchAudio, triggerSyncPulse]
  );

  // Finish Active Hardware Session -> Save to Google Sheets & Push to LINE OA
  const finishActiveSession = useCallback(
    (forceFullAfterSave = false) => {
      // Cancel any in-flight anti-cheat interval so manual [*] press never races with cooldown end
      intervalsRef.current.forEach((id) => window.clearInterval(id));
      intervalsRef.current = [];

      const phone = activeBinPhoneRef.current;
      const dropped = sessionBottlesRef.current;

      setAntiCheatActive(false);
      setAntiCheatProgress(0);
      setTelemetry((prev) => ({
        ...prev,
        servoAngle: 15,
        rgbColor: 'blue',
      }));

      if (dropped <= 0 && !forceFullAfterSave) {
        setBinState('IDLE');
        setActiveBinPhone(null);
        setPhoneBuffer('');
        setTelemetry((prev) => ({ ...prev, servoAngle: 15, rgbColor: 'cyan' }));
        return;
      }

      setBinState('SAVING');
      dispatchAudio('finish');
      triggerSyncPulse('GAS-SHEETS', {
        th: `กำลังบันทึก +${dropped} ขวด (+${dropped * POINTS_PER_BOTTLE} pt) ลง Google Sheets`,
        en: `Syncing +${dropped} bottles (+${dropped * POINTS_PER_BOTTLE} pts) to Google Sheets`,
        jp: `+${dropped}本（+${dropped * POINTS_PER_BOTTLE}pt）をGoogleスプレッドシートへ同期中`,
      });

      scheduleTimeout(() => {
        if (phone && dropped > 0) {
          const earnedPoints = dropped * POINTS_PER_BOTTLE;
          const nowStamp = formatDateTimeNow();
          const currentUser = usersRef.current.find((u) => u.phone === phone);
          const updatedBalance = (currentUser?.points ?? 0) + earnedPoints;

          setUsers((prev) =>
            prev.map((u) =>
              u.phone === phone
                ? {
                    ...u,
                    points: u.points + earnedPoints,
                    bottles: u.bottles + dropped,
                    lastActive: nowStamp,
                  }
                : u
            )
          );

          setActiveLinePhone(phone);

          // Push real-time deposit notification to LINE OA
          appendMessages([
            {
              sender: 'bot',
              kind: 'deposit-sync',
              phone,
              deltaBottles: dropped,
              deltaPoints: earnedPoints,
              points: updatedBalance,
            },
          ]);

          appendLog('deposit', {
            th: `สมาชิก ${phone} หยอดขวด ${dropped} ขวด (+${earnedPoints} คะแนน → รวม ${updatedBalance} pt)`,
            en: `Member ${phone} deposited ${dropped} bottles (+${earnedPoints} pts → balance ${updatedBalance} pt).`,
            jp: `会員 ${phone} が ${dropped} 本投入（+${earnedPoints}pt → 残高 ${updatedBalance}pt）。`,
          });

          triggerSyncPulse('LINE-API', {
            th: `อัปเดตคะแนน LINE OA & แดชบอร์ดเรียลไทม์ (+${earnedPoints} pt)`,
            en: `Synced +${earnedPoints} pts to LINE OA & Admin Dashboard`,
            jp: `LINE OAと管理ダッシュボードへ +${earnedPoints}pt を同期完了`,
          });
        }

        setActiveBinPhone(null);
        setSessionBottles(0);
        setPhoneBuffer('');

        if (forceFullAfterSave || binCountRef.current >= MAX_BIN_CAPACITY) {
          triggerFullLock(MAX_BIN_CAPACITY);
        } else {
          setBinState('IDLE');
          setTelemetry((prev) => ({
            ...prev,
            servoAngle: 15,
            rgbColor: 'cyan',
          }));
        }
      }, 950);
    },
    [appendLog, appendMessages, dispatchAudio, scheduleTimeout, triggerFullLock, triggerSyncPulse]
  );

  // Admin Bin Reset (via Keypad #9999* / 0000000000* OR Remote Admin Dashboard)
  const runAdminBinReset = useCallback(
    (source: 'keypad' | 'admin-web') => {
      clearAllTimers();
      setBinState('RESETTING');
      setPhoneBuffer('');
      setActiveBinPhone(null);
      setSessionBottles(0);
      setAntiCheatActive(false);
      setAntiCheatProgress(0);
      setErrorHint(null);
      setTelemetry((prev) => ({
        ...prev,
        servoAngle: 15,
        rgbColor: 'emerald',
      }));
      dispatchAudio('success');
      triggerSyncPulse('ESP-NOW', {
        th: 'กำลังรีเซ็ตความจุถังเป็น 0/150 (NVS Flash)...',
        en: 'Resetting Bin NVS Counter to 0/150...',
        jp: '回収箱カウンターを 0/150 にリセット中...',
      });

      scheduleTimeout(() => {
        setBinCount(0);
        setBinState('IDLE');
        setTelemetry((prev) => ({
          ...prev,
          servoAngle: 15,
          rgbColor: 'cyan',
        }));

        appendMessages([
          {
            sender: 'notify',
            kind: 'alert-reset',
          },
        ]);

        appendLog('bin-reset', {
          th:
            source === 'keypad'
              ? 'รีเซ็ตความจุถังเป็น 0/150 ผ่านรหัสแอดมินบนแป้นพิมพ์ และส่งแจ้งเตือน LINE Notify แล้ว'
              : 'ผู้ดูแลระบบ (STF-003) สั่งรีเซ็ตความจุถังเป็น 0/150 ผ่าน Command Center แล้ว',
          en:
            source === 'keypad'
              ? 'Bin counter reset to 0/150 via Hardware Admin Keypad PIN & LINE Notify dispatched.'
              : 'Admin (STF-003) remotely reset bin capacity to 0/150 via Eco-Hub Command Center.',
          jp:
            source === 'keypad'
              ? '本体の管理者キーパッド操作で容量を 0/150 にリセットし、LINE Notifyへ通知しました。'
              : '管理者（STF-003）がダッシュボードから回収箱を 0/150 へ遠隔リセットしました。',
        });

        triggerSyncPulse('LINE-API', {
          th: 'รีเซ็ตถังสำเร็จ (0/150) — พร้อมใช้งานแล้ว',
          en: 'Bin Reset Complete (0/150) — Back Online',
          jp: 'リセット完了（0/150）— 稼働再開',
        });
      }, 850);
    },
    [appendLog, appendMessages, clearAllTimers, dispatchAudio, scheduleTimeout, triggerSyncPulse]
  );

  // Verify Member Phone against Shared Live Users Database
  const verifyPhoneBuffer = useCallback(
    (dialed: string) => {
      if (dialed === '#9999' || dialed === '0000000000') {
        runAdminBinReset('keypad');
        return;
      }

      if (dialed === '8888888888') {
        triggerFullLock(MAX_BIN_CAPACITY);
        return;
      }

      if (binStateRef.current === 'FULL') {
        dispatchAudio('error');
        setPhoneBuffer('');
        return;
      }

      if (dialed.length !== 10) {
        dispatchAudio('error');
        return;
      }

      setErrorHint(null);
      setBinState('VERIFYING');
      setTelemetry((prev) => ({ ...prev, rgbColor: 'amber' }));
      dispatchAudio('verify');
      triggerSyncPulse('GAS-SHEETS', {
        th: `ตรวจสอบเบอร์ ${formatPhoneDashed(dialed)} ผ่าน Google Apps Script`,
        en: `Verifying ${formatPhoneDashed(dialed)} via Google Apps Script`,
        jp: `GAS API経由で ${formatPhoneDashed(dialed)} を認証中`,
      });

      scheduleTimeout(() => {
        const matched = usersRef.current.find((u) => u.phone === dialed);
        if (matched) {
          setActiveBinPhone(matched.phone);
          setActiveLinePhone(matched.phone);
          setSessionBottles(0);
          setBinState('ACTIVE');
          setTelemetry((prev) => ({
            ...prev,
            servoAngle: 85,
            rgbColor: 'emerald',
          }));
          dispatchAudio('success');
          triggerSyncPulse('ESP-NOW', {
            th: 'ยืนยันสมาชิกสำเร็จ! เปิดฝา Servo (85°) • CMD 2: success.mp3',
            en: 'Member Verified! Servo Lid Open (85°) • CMD 2: success.mp3',
            jp: '会員認証成功！サーボ蓋開放 (85°) • CMD 2: success.mp3',
          });
        } else {
          setBinState('ERROR');
          setErrorHint(t(SIM_TEXT.hardware.unregisteredHint));
          setTelemetry((prev) => ({
            ...prev,
            servoAngle: 15,
            rgbColor: 'red',
          }));
          dispatchAudio('error');
        }
      }, 650);
    },
    [dispatchAudio, runAdminBinReset, scheduleTimeout, t, triggerFullLock, triggerSyncPulse]
  );

  // Keypad Handler (Panel 1)
  const handleKeyPress = useCallback(
    (key: string) => {
      soundEngine.playKeyBeep(key, mutedRef.current);

      const currState = binStateRef.current;
      if (currState === 'VERIFYING' || currState === 'SAVING' || currState === 'RESETTING') {
        return;
      }

      if (currState === 'ACTIVE') {
        if (key === '*') {
          finishActiveSession(false);
        } else if (key === '#') {
          finishActiveSession(false);
        }
        return;
      }

      if (currState === 'FULL') {
        if (key === '#') {
          setPhoneBuffer((prev) => (prev === '' ? '#' : ''));
        } else if (key === '*') {
          verifyPhoneBuffer(phoneBuffer);
        } else if (/^[0-9]$/.test(key)) {
          setPhoneBuffer((prev) => {
            const maxLen = prev.startsWith('#') ? 5 : 10;
            return prev.length < maxLen ? prev + key : prev;
          });
        }
        return;
      }

      // IDLE or ERROR state
      if (key === '#') {
        if (phoneBuffer === '') {
          setPhoneBuffer('#');
        } else {
          setPhoneBuffer('');
          setErrorHint(null);
          if (currState === 'ERROR') {
            setBinState('IDLE');
            setTelemetry((prev) => ({ ...prev, rgbColor: 'cyan' }));
          }
        }
        return;
      }

      if (key === '*') {
        verifyPhoneBuffer(phoneBuffer);
        return;
      }

      if (/^[0-9]$/.test(key)) {
        if (currState === 'ERROR') {
          setBinState('IDLE');
          setErrorHint(null);
          setTelemetry((prev) => ({ ...prev, rgbColor: 'cyan' }));
          setPhoneBuffer(key);
          return;
        }
        setPhoneBuffer((prev) => {
          const maxLen = prev.startsWith('#') ? 5 : 10;
          return prev.length < maxLen ? prev + key : prev;
        });
      }
    },
    [finishActiveSession, phoneBuffer, verifyPhoneBuffer]
  );

  // Presenter Quick-Fill Phone (fills buffer immediately; clicking when already filled triggers verify!)
  const handleQuickFill = useCallback(
    (phone: string) => {
      if (binStateRef.current === 'ACTIVE' || binStateRef.current === 'VERIFYING' || binStateRef.current === 'SAVING') {
        return;
      }
      soundEngine.playKeyBeep('5', mutedRef.current);
      setErrorHint(null);
      setBinState('IDLE');
      setPhoneBuffer(phone);
      // Immediately start verification for smooth 1-click live demo!
      verifyPhoneBuffer(phone);
    },
    [verifyPhoneBuffer]
  );

  // Drop PET Bottle Action (IR Sensor + ESP-NOW drop.mp3 + Anti-Cheat PWM Lock)
  const handleDropBottle = useCallback(() => {
    if (
      binStateRef.current !== 'ACTIVE' ||
      antiCheatActive ||
      binCountRef.current >= MAX_BIN_CAPACITY
    ) {
      return;
    }

    const nextBinCount = Math.min(MAX_BIN_CAPACITY, binCountRef.current + 1);
    const nextSessionBottles = sessionBottlesRef.current + 1;

    setSessionBottles(nextSessionBottles);
    setBinCount(nextBinCount);
    setVillageGoal((prev) => prev + 1);

    // Visual IR sensor pulse + falling PET bottle
    setDroppingBottleAnim(true);
    setTelemetry((prev) => ({
      ...prev,
      irPulse: true,
      servoAngle: 15, // Anti-cheat sweep closes lid right after detection
      rgbColor: 'amber',
    }));

    dispatchAudio('drop');
    triggerSyncPulse('ESP-NOW', {
      th: `เซนเซอร์ IR (GPIO7) นับขวดที่ ${nextSessionBottles} • CMD 3: drop.mp3`,
      en: `IR Sensor (GPIO7) counted bottle #${nextSessionBottles} • CMD 3: drop.mp3`,
      jp: `IRセンサー(GPIO7)で${nextSessionBottles}本目を検知 • CMD 3: drop.mp3`,
    });

    scheduleTimeout(() => {
      setTelemetry((prev) => ({ ...prev, irPulse: false }));
      setDroppingBottleAnim(false);
    }, 440);

    // Anti-cheat PWM lock countdown (~1.35s smooth presenter pace)
    setAntiCheatActive(true);
    setAntiCheatProgress(8);

    const startedAt = Date.now();
    const lockDurationMs = 1350;
    const intervalId = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const pct = Math.min(100, Math.round((elapsed / lockDurationMs) * 100));
      setAntiCheatProgress(pct);

      if (elapsed >= lockDurationMs) {
        window.clearInterval(intervalId);
        intervalsRef.current = intervalsRef.current.filter((id) => id !== intervalId);
        setAntiCheatActive(false);
        setAntiCheatProgress(0);

        if (nextBinCount >= MAX_BIN_CAPACITY) {
          finishActiveSession(true);
        } else if (binStateRef.current === 'ACTIVE') {
          setTelemetry((prev) => ({
            ...prev,
            servoAngle: 85,
            rgbColor: 'emerald',
          }));
        }
      }
    }, 60);
    intervalsRef.current.push(intervalId);
  }, [antiCheatActive, dispatchAudio, finishActiveSession, scheduleTimeout, triggerSyncPulse]);

  // Presenter Shortcut: Jump to 148/150
  const handleJumpNearFull = useCallback(() => {
    clearAllTimers();
    setBinCount(148);
    setAntiCheatActive(false);
    setAntiCheatProgress(0);
    if (binStateRef.current === 'FULL') {
      setBinState('IDLE');
      setTelemetry((prev) => ({ ...prev, servoAngle: 15, rgbColor: 'cyan' }));
    }
    triggerSyncPulse('ESP-NOW', {
      th: 'ตั้งความจุถังเป็น 148/150 — หยอดอีก 2 ขวดเพื่อทดสอบถังเต็ม!',
      en: 'Bin set to 148/150 — drop 2 more bottles to trigger Full Alert!',
      jp: '回収箱を 148/150 に設定 — あと2本投入で満杯通知をテスト可能！',
    });
  }, [clearAllTimers, triggerSyncPulse]);

  // LINE OA Handlers (Panel 2)
  const handleCheckPoints = useCallback(() => {
    const user = usersRef.current.find((u) => u.phone === activeLinePhone) ?? usersRef.current[0];
    if (!user) return;
    appendMessages([
      { sender: 'user', kind: 'text', text: SIM_TEXT.line.menuCheckPoints },
      {
        sender: 'bot',
        kind: 'points',
        phone: user.phone,
        points: user.points,
        bottles: user.bottles,
      },
    ]);
    triggerSyncPulse('GAS-SHEETS', {
      th: `เช็คคะแนน ${user.phone}: ${user.points} คะแนน`,
      en: `Queried points for ${user.phone}: ${user.points} pts`,
      jp: `${user.phone} の残高照会: ${user.points} pt`,
    });
  }, [activeLinePhone, appendMessages, triggerSyncPulse]);

  const handleRedeemCoupon = useCallback(() => {
    const user = usersRef.current.find((u) => u.phone === activeLinePhone) ?? usersRef.current[0];
    if (!user) return;

    if (user.points < COUPON_POINT_COST) {
      const needed = COUPON_POINT_COST - user.points;
      appendMessages([
        { sender: 'user', kind: 'text', text: SIM_TEXT.line.menuRedeem },
        {
          sender: 'bot',
          kind: 'text',
          text: {
            th: `คะแนนของคุณยังไม่เพียงพอ (ปัจจุบันมี ${user.points} คะแนน ต้องการอีก ${needed} คะแนน เพื่อให้ครบ 100 คะแนนสำหรับแลกคูปองส่วนลด 5 บาท)`,
            en: `Insufficient points! You currently have ${user.points} pts — collect ${needed} more pts to reach 100 pts for a 5 THB QR Coupon.`,
            jp: `ポイントが不足しています（現在 ${user.points}pt・5バーツクーポン交換にはあと ${needed}pt 必要です）。`,
          },
        },
      ]);
      dispatchAudio('error');
      return;
    }

    const existingCodes = new Set(coupons.map((c) => c.code));
    const code = generateCouponCode(existingCodes);
    const nowStamp = formatDateTimeNow();

    setUsers((prev) =>
      prev.map((u) =>
        u.phone === user.phone
          ? { ...u, points: u.points - COUPON_POINT_COST, lastActive: nowStamp }
          : u
      )
    );

    const newCoupon: SimCoupon = {
      code,
      phone: user.phone,
      valueThb: COUPON_VALUE_THB,
      pointsCost: COUPON_POINT_COST,
      status: 'ACTIVE',
      createdAt: nowStamp,
    };
    setCoupons((prev) => [newCoupon, ...prev]);

    appendMessages([
      { sender: 'user', kind: 'text', text: SIM_TEXT.line.menuRedeem },
      {
        sender: 'bot',
        kind: 'coupon',
        phone: user.phone,
        couponCode: code,
      },
    ]);

    appendLog('coupon-issue', {
      th: `สมาชิก ${user.phone} แลกคูปองส่วนลด 5 บาท สำเร็จ (${code}, หัก 100 pt)`,
      en: `Member ${user.phone} redeemed 100 pts for 5 THB QR Coupon ${code} (ACTIVE).`,
      jp: `会員 ${user.phone} が100ptで5バーツQRクーポン ${code} を発行（ACTIVE）。`,
    });

    dispatchAudio('success');
    triggerSyncPulse('LINE-API', {
      th: `สร้างคูปอง QR จริง ${code} (-100 pt) สำเร็จ!`,
      en: `Issued live QR Coupon ${code} (-100 pts)!`,
      jp: `実QRクーポン ${code}（-100pt）を発行しました！`,
    });
  }, [activeLinePhone, appendLog, appendMessages, coupons, dispatchAudio, triggerSyncPulse]);

  const handleShowLeaderboard = useCallback(() => {
    appendMessages([
      { sender: 'user', kind: 'text', text: SIM_TEXT.line.menuLeaderboard },
      { sender: 'bot', kind: 'leaderboard' },
    ]);
  }, [appendMessages]);

  const handleShowRegisterGuide = useCallback(() => {
    appendMessages([
      { sender: 'user', kind: 'text', text: SIM_TEXT.line.menuRegister },
      { sender: 'bot', kind: 'register-guide' },
    ]);
  }, [appendMessages]);

  const handleShowShopGuide = useCallback(() => {
    appendMessages([
      { sender: 'user', kind: 'text', text: SIM_TEXT.line.menuShopGuide },
      { sender: 'bot', kind: 'shop-guide' },
    ]);
  }, [appendMessages]);

  const handleRegisterNewUser = useCallback(
    (rawPhone: string): { ok: boolean; reason?: string } => {
      const clean = rawPhone.replace(/\D/g, '');
      if (clean.length !== 10 || !clean.startsWith('0')) {
        appendMessages([
          {
            sender: 'bot',
            kind: 'text',
            text: {
              th: 'รูปแบบเบอร์โทรไม่ถูกต้อง กรุณาระบุเบอร์มือถือ 10 หลักที่ขึ้นต้นด้วย 0 (เช่น 0895551234)',
              en: 'Invalid phone number. Please enter a 10-digit Thai mobile number starting with 0 (e.g. 0895551234).',
              jp: '電話番号の形式が正しくありません。0から始まる10桁の番号を入力してください（例: 0895551234）。',
            },
          },
        ]);
        return { ok: false, reason: 'invalid' };
      }

      const exists = usersRef.current.some((u) => u.phone === clean);
      if (exists) {
        setActiveLinePhone(clean);
        appendMessages([
          {
            sender: 'bot',
            kind: 'text',
            text: {
              th: `เบอร์ ${formatPhoneDashed(clean)} มีอยู่ในระบบแล้ว! เปลี่ยนบัญชี LINE เป็นเบอร์นี้ให้เรียบร้อย`,
              en: `Phone ${formatPhoneDashed(clean)} is already registered! Switched active LINE session to this account.`,
              jp: `${formatPhoneDashed(clean)} はすでに登録済みです。操作アカウントを切り替えました。`,
            },
          },
        ]);
        return { ok: false, reason: 'duplicate' };
      }

      const newUser: SimUser = {
        phone: clean,
        lineId: generateLineId(),
        points: 0,
        bottles: 0,
        lastActive: formatDateTimeNow(),
      };
      setUsers((prev) => [newUser, ...prev]);
      setActiveLinePhone(clean);

      appendMessages([
        {
          sender: 'user',
          kind: 'text',
          text: {
            th: `ลงทะเบียน ${clean}`,
            en: `register ${clean}`,
            jp: `登録 ${clean}`,
          },
        },
        {
          sender: 'bot',
          kind: 'text',
          text: {
            th: `ลงทะเบียนสมาชิกใหม่ ${formatPhoneDashed(clean)} สำเร็จ! คุณสามารถนำเบอร์นี้ไปกดยืนยันตัวตนที่ตู้รับขวดอัจฉริยะ (Panel 1) ได้ทันที`,
            en: `Successfully registered ${formatPhoneDashed(clean)}! You can now dial this number on Panel 1 (Hardware Bin) immediately.`,
            jp: `新規登録 ${formatPhoneDashed(clean)} が完了しました！パネル1（回収機）で今すぐ認証・投入できます。`,
          },
        },
      ]);

      appendLog('register', {
        th: `ลงทะเบียนสมาชิกใหม่ผ่าน LINE OA: ${clean} (LINE ID: ${newUser.lineId.slice(0, 12)}...)`,
        en: `New resident registered via LINE OA: ${clean} (LINE ID: ${newUser.lineId.slice(0, 12)}...)`,
        jp: `LINE OAより新規住民登録: ${clean}`,
      });

      triggerSyncPulse('GAS-SHEETS', {
        th: `เพิ่มสมาชิกใหม่ ${clean} ลงฐานข้อมูลเรียลไทม์`,
        en: `Added new resident ${clean} to live database`,
        jp: `新規住民 ${clean} をデータベースへ即時登録`,
      });
      return { ok: true };
    },
    [appendLog, appendMessages, triggerSyncPulse]
  );

  const handleConfirmShopRedeem = useCallback(
    (
      rawCode: string,
      shopId: string
    ): { status: 'redeemed' | 'already-used' | 'not-found'; coupon?: SimCoupon } => {
      const code = rawCode.trim().toUpperCase();
      const target = coupons.find((c) => c.code.toUpperCase() === code);
      if (!target) {
        return { status: 'not-found' };
      }
      if (target.status === 'USED') {
        dispatchAudio('error');
        return { status: 'already-used', coupon: target };
      }

      const nowStamp = formatDateTimeNow();
      const updatedCoupon: SimCoupon = {
        ...target,
        status: 'USED',
        usedAt: nowStamp,
        redeemedShopId: shopId,
      };

      setCoupons((prev) =>
        prev.map((c) => (c.code === target.code ? updatedCoupon : c))
      );
      setShops((prev) =>
        prev.map((s) =>
          s.id === shopId ? { ...s, redeemedCount: s.redeemedCount + 1 } : s
        )
      );

      const shopObj = shops.find((s) => s.id === shopId);
      const shopLabelTh = shopObj?.name.th ?? shopId;
      const shopLabelEn = shopObj?.name.en ?? shopId;
      const shopLabelJp = shopObj?.name.jp ?? shopId;

      appendMessages([
        {
          sender: 'user',
          kind: 'text',
          text: {
            th: `รับสิทธิ์ ${target.code}`,
            en: `รับสิทธิ์ ${target.code}`,
            jp: `รับสิทธิ์ ${target.code}`,
          },
        },
        {
          sender: 'bot',
          kind: 'text',
          text: {
            th: `ยืนยันรับสิทธิ์คูปอง ${target.code} (ส่วนลด ${target.valueThb} บาท) ที่ ${shopLabelTh} สำเร็จ! เปลี่ยนสถานะเป็น USED แล้ว`,
            en: `Coupon ${target.code} (${target.valueThb} THB discount) redeemed at ${shopLabelEn}! Permanently marked USED.`,
            jp: `クーポン ${target.code}（${target.valueThb}バーツ割引）を ${shopLabelJp} で利用確定しました（USED）。`,
          },
        },
      ]);

      appendLog('coupon-redeem', {
        th: `ร้านค้า ${shopLabelTh} สแกนรับสิทธิ์คูปอง ${target.code} (${target.valueThb} บาท) สำเร็จ`,
        en: `${shopLabelEn} scanned & redeemed coupon ${target.code} (${target.valueThb} THB).`,
        jp: `${shopLabelJp} がクーポン ${target.code}（${target.valueThb}バーツ）をスキャン・利用確定。`,
      });

      dispatchAudio('success');
      triggerSyncPulse('LINE-API', {
        th: `ร้านค้ารับสิทธิ์คูปอง ${target.code} → สถานะ USED`,
        en: `Shop redeemed ${target.code} → Status USED`,
        jp: `加盟店で ${target.code} 利用確定 → USED`,
      });

      return { status: 'redeemed', coupon: updatedCoupon };
    },
    [appendLog, appendMessages, coupons, dispatchAudio, shops, triggerSyncPulse]
  );

  const handleSendRawChat = useCallback(
    (rawText: string) => {
      const regMatch = rawText.match(/(?:ลงทะเบียน|register|登録)\s*(0\d{9})/i);
      if (regMatch) {
        handleRegisterNewUser(regMatch[1]);
        return;
      }

      const redeemMatch = rawText.match(/(?:รับสิทธิ์|redeem)\s*(ECO-CPN-\d{4})/i);
      if (redeemMatch) {
        const res = handleConfirmShopRedeem(redeemMatch[1], shops[0]?.id ?? 'SHP-01');
        if (res.status === 'already-used') {
          appendMessages([
            { sender: 'user', kind: 'text', text: { th: rawText, en: rawText, jp: rawText } },
            { sender: 'bot', kind: 'text', text: SIM_TEXT.line.scannerDoubleUseBlocked },
          ]);
        } else if (res.status === 'not-found') {
          appendMessages([
            { sender: 'user', kind: 'text', text: { th: rawText, en: rawText, jp: rawText } },
            { sender: 'bot', kind: 'text', text: SIM_TEXT.line.scannerNotFound },
          ]);
        }
        return;
      }

      appendMessages([
        { sender: 'user', kind: 'text', text: { th: rawText, en: rawText, jp: rawText } },
        {
          sender: 'bot',
          kind: 'text',
          text: {
            th: 'ลองใช้เมนูด้านล่าง หรือพิมพ์ "ลงทะเบียน 0891234567" เพื่อสมัครสมาชิกใหม่ได้เลยครับ',
            en: 'Use the Rich Menu below, or type "register 0891234567" to register a new resident!',
            jp: '下部のリッチメニューを使うか、「登録 0891234567」と送信して新規登録できます。',
          },
        },
      ]);
    },
    [appendMessages, handleConfirmShopRedeem, handleRegisterNewUser, shops]
  );

  const handleChangeLineMode = useCallback(
    (nextMode: LineOaMode) => {
      setLineMode(nextMode);
      appendMessages([
        {
          sender: 'user',
          kind: 'text',
          text:
            nextMode === 'shop' ? SIM_TEXT.line.menuShopMode : SIM_TEXT.line.menuResidentMode,
        },
        {
          sender: 'bot',
          kind: 'text',
          text:
            nextMode === 'shop'
              ? {
                  th: 'เข้าสู่ [โหมดร้านค้า] เรียบร้อยครับ พร้อมสแกนคูปอง QR Code',
                  en: 'Switched to [Partner Shop Mode]. Ready to scan resident QR coupons.',
                  jp: '［加盟店モード］に切り替えました。QRクーポンのスキャンが可能です。',
                }
              : {
                  th: 'กลับสู่ [โหมดชาวบ้าน] เรียบร้อยครับ',
                  en: 'Switched back to [Resident Mode].',
                  jp: '［住民モード］に戻りました。',
                },
        },
      ]);
    },
    [appendMessages]
  );

  // Admin Dashboard Handlers (Panel 3)
  const handleAdjustPoints = useCallback(
    (phone: string, delta: number) => {
      const nowStamp = formatDateTimeNow();
      setUsers((prev) =>
        prev.map((u) =>
          u.phone === phone
            ? { ...u, points: Math.max(0, u.points + delta), lastActive: nowStamp }
            : u
        )
      );
      appendLog('admin', {
        th: `${adminRole} ปรับคะแนนบัญชี ${phone} (${delta > 0 ? `+${delta}` : delta} pt)`,
        en: `${adminRole} adjusted points for ${phone} (${delta > 0 ? `+${delta}` : delta} pt).`,
        jp: `${adminRole} が ${phone} のポイントを調整（${delta > 0 ? `+${delta}` : delta} pt）。`,
      });
      triggerSyncPulse('RBAC-DB', {
        th: `ปรับคะแนน ${phone} (${delta > 0 ? `+${delta}` : delta} pt) ซิงก์ทุกหน้าจอแล้ว`,
        en: `Adjusted ${phone} (${delta > 0 ? `+${delta}` : delta} pt) across all 3 panels`,
        jp: `${phone} のポイント調整（${delta > 0 ? `+${delta}` : delta}pt）を全画面同期`,
      });
    },
    [adminRole, appendLog, triggerSyncPulse]
  );

  const handleDeleteUser = useCallback(
    (phone: string) => {
      if (adminRole !== 'Admin') return;
      setUsers((prev) => {
        const next = prev.filter((u) => u.phone !== phone);
        if (activeLinePhone === phone && next.length > 0) {
          setActiveLinePhone(next[0].phone);
        }
        return next;
      });
      appendLog('admin', {
        th: `Admin (STF-003) ลบบัญชีผู้ใช้งาน ${phone} ออกจากระบบแล้ว`,
        en: `Admin (STF-003) deleted user account ${phone} from database.`,
        jp: `Admin (STF-003) がユーザー ${phone} をデータベースから削除しました。`,
      });
      triggerSyncPulse('RBAC-DB', {
        th: `ลบบัญชี ${phone} สำเร็จ (Admin RBAC)`,
        en: `Deleted user ${phone} (Admin RBAC)`,
        jp: `ユーザー ${phone} を削除（Admin RBAC）`,
      });
    },
    [activeLinePhone, adminRole, appendLog, triggerSyncPulse]
  );

  const handleGenerateInviteKey = useCallback(
    (targetRole: AdminRole) => {
      if (adminRole !== 'Admin') return;
      const existing = new Set(inviteKeys.map((k) => k.key));
      const key = generateInviteKeyCode(existing);
      const entry: SimInviteKey = {
        key,
        role: targetRole,
        status: 'ACTIVE',
        createdAt: formatDateTimeNow(),
      };
      setInviteKeys((prev) => [entry, ...prev]);
      appendLog('admin', {
        th: `สร้าง Invite Key ใหม่ ${key} สำหรับบทบาท ${targetRole}`,
        en: `Generated new one-time Invite Key ${key} for ${targetRole} onboarding.`,
        jp: `${targetRole} 用ワンタイム招待キー ${key} を発行しました。`,
      });
      triggerSyncPulse('RBAC-DB', {
        th: `สร้างรหัสเชิญ ${key} (${targetRole})`,
        en: `Created Invite Key ${key} (${targetRole})`,
        jp: `招待キー ${key}（${targetRole}）を発行`,
      });
    },
    [adminRole, appendLog, inviteKeys, triggerSyncPulse]
  );

  const handleVerifyInviteKey = useCallback(
    (keyCode: string): { ok: boolean; status: 'verified' | 'used' | 'invalid' } => {
      const target = inviteKeys.find((k) => k.key.toUpperCase() === keyCode.toUpperCase());
      if (!target) return { ok: false, status: 'invalid' };
      if (target.status === 'USED') return { ok: false, status: 'used' };

      setInviteKeys((prev) =>
        prev.map((k) =>
          k.key === target.key
            ? { ...k, status: 'USED', usedBy: `${target.role} (Verified)` }
            : k
        )
      );
      appendLog('admin', {
        th: `ยืนยัน Invite Key ${target.key} (${target.role}) สำเร็จ → เปลี่ยนเป็น USED`,
        en: `Verified Invite Key ${target.key} (${target.role}) → marked USED.`,
        jp: `招待キー ${target.key}（${target.role}）を認証 → USEDへ更新。`,
      });
      return { ok: true, status: 'verified' };
    },
    [appendLog, inviteKeys]
  );

  // Guided Scenario Ribbon Actions
  const handleSelectGuidedStep = (step: 1 | 2 | 3 | 4) => {
    setGuidedStep(step);
    if (step === 1) {
      setFocusedPanel('hardware');
      if (binState === 'FULL') {
        runAdminBinReset('admin-web');
      }
    } else if (step === 2) {
      setFocusedPanel('line');
      setLineMode('resident');
      setScannerOpen(false);
      // Ensure selected resident has >= 100 pts if default user exists
      const hero = users.find((u) => u.phone === '0844369102');
      if (hero) setActiveLinePhone(hero.phone);
    } else if (step === 3) {
      setFocusedPanel('line');
      setLineMode('shop');
      setScannerOpen(true);
    } else if (step === 4) {
      setFocusedPanel('hardware');
      if (binCount < 148) {
        handleJumpNearFull();
      }
      setAdminTab('admin-system');
      setAdminRole('Admin');
    }
  };

  // Full Demo Reset
  const handleResetDemo = () => {
    clearAllTimers();
    soundEngine.stop();
    setUsers(createInitialUsers());
    setShops(createInitialShops());
    setCoupons([]);
    setInviteKeys(createInitialInviteKeys());
    setMessages(createInitialMessages());
    setLogs(createInitialLogs());
    setBinState('IDLE');
    setPhoneBuffer('');
    setActiveBinPhone(null);
    setSessionBottles(0);
    setBinCount(INITIAL_BIN_COUNT);
    setVillageGoal(INITIAL_VILLAGE_GOAL);
    setAntiCheatActive(false);
    setAntiCheatProgress(0);
    setDroppingBottleAnim(false);
    setErrorHint(null);
    setTelemetry(INITIAL_TELEMETRY);
    setLineMode('resident');
    setScannerOpen(false);
    setActiveLinePhone('0844369102');
    setAdminRole('Admin');
    setAdminTab('dashboard');
    setGuidedStep(1);
    triggerSyncPulse('GAS-SHEETS', {
      th: 'รีเซ็ตข้อมูลจำลองทั้ง 3 หน้าจอกลับสู่ค่าเริ่มต้นเรียบร้อยแล้ว',
      en: 'Reset all 3 synchronized panels to initial community pilot dataset.',
      jp: '全3画面のデータを初期パイロット状態にリセットしました。',
    });
  };

  const guidedHintText: LocalizedText | null =
    guidedStep === 1
      ? SIM_TEXT.ribbon.step1Hint
      : guidedStep === 2
        ? SIM_TEXT.ribbon.step2Hint
        : guidedStep === 3
          ? SIM_TEXT.ribbon.step3Hint
          : guidedStep === 4
            ? SIM_TEXT.ribbon.step4Hint
            : null;

  return (
    <section id="simulator" data-section-anchor className="scroll-mt-24">
      <SectionHeader
        id="simulator"
        numberBadge="LIVE"
        chapterLabel={SIM_TEXT.header.chapterLabel}
        title={SIM_TEXT.header.title}
        subtitle={SIM_TEXT.header.subtitle}
        accent="line"
      />

      {/* ====================================================================
          GUIDED DEMO SCENARIO RIBBON + AUDIO + SYNC TELEMETRY + LAYOUT MODE
         ==================================================================== */}
      <div className="eco-card mb-6 overflow-hidden border-[#C2D9CE] dark:border-[#1F3B32]">
        <div className="bg-gradient-to-r from-[#0B4F3A] via-[#0E5E45] to-[#0B4F3A] dark:from-[#0C2B22] dark:via-[#113D30] dark:to-[#0C2B22] dark:border-b dark:border-[#1F3B32] px-4 py-3 text-white sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#FACC15]" />
              <span className="text-xs sm:text-sm font-extrabold tracking-tight">
                {t(SIM_TEXT.ribbon.title)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Live ESP-NOW / Google Sheets Sync Pulse Indicator */}
              <div
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all ${
                  syncPulse
                    ? 'border-emerald-300 bg-emerald-500/25 text-emerald-100 shadow-[0_0_12px_rgba(16,185,129,0.45)]'
                    : 'border-white/20 bg-white/10 text-white/85'
                }`}
              >
                <Radio
                  className={`h-3.5 w-3.5 ${
                    syncPulse ? 'text-[#FACC15] animate-ping' : 'text-emerald-300'
                  }`}
                />
                <span className="font-mono text-[10px]">
                  {syncPulse ? syncPulse.channel : 'SYNC'}
                </span>
                <span className="hidden md:inline max-w-[260px] truncate">
                  {syncPulse ? t(syncPulse.label) : t(SIM_TEXT.ribbon.syncIdle)}
                </span>
              </div>

              {/* Audio Mute / Unmute Toggle (synced with Settings Drawer) */}
              <button
                type="button"
                onClick={() => {
                  const nextSoundEnabled = !settings.soundEnabled;
                  if (!nextSoundEnabled) soundEngine.stop();
                  setSoundEnabled(nextSoundEnabled);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                  muted
                    ? 'border-rose-300/60 bg-rose-500/20 text-rose-100'
                    : 'border-emerald-300/60 bg-emerald-500/20 text-emerald-50 hover:bg-emerald-500/30'
                }`}
              >
                {muted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-[#FACC15]" />
                )}
                <span>
                  {muted ? t(SIM_TEXT.ribbon.audioOff) : t(SIM_TEXT.ribbon.audioOn)}
                </span>
              </button>

              {/* Reset Demo Button */}
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold text-white transition hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t(SIM_TEXT.ribbon.resetDemo)}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Step Quick-Hint Pills + Desktop Layout Switcher */}
        <div className="bg-white dark:bg-[#0E1C18] px-4 py-3 sm:px-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 1 as const, label: SIM_TEXT.ribbon.step1 },
                  { id: 2 as const, label: SIM_TEXT.ribbon.step2 },
                  { id: 3 as const, label: SIM_TEXT.ribbon.step3 },
                  { id: 4 as const, label: SIM_TEXT.ribbon.step4 },
                ] as const
              ).map((item) => {
                const active = guidedStep === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectGuidedStep(item.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-[#0B4F3A] bg-[#EBF6F1] text-[#0B4F3A] shadow-xs dark:border-[#34D399]/60 dark:bg-[#142721] dark:text-[#6EE7B7]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-[#C2D9CE] hover:bg-[#F7FAF8] dark:border-[#1F3B32] dark:bg-[#0A1612] dark:text-[#94A3B8] dark:hover:border-[#2E5649] dark:hover:bg-[#142721] dark:hover:text-[#ECFDF5]'
                    }`}
                  >
                    {t(item.label)}
                  </button>
                );
              })}
            </div>

            {/* Desktop Layout Switcher (hidden on small screens where tabs are automatic) */}
            <div className="hidden lg:inline-flex items-center rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] dark:border-[#1F3B32] dark:bg-[#0A1612] p-0.5">
              <button
                type="button"
                onClick={() => setLayoutMode('studio')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  layoutMode === 'studio'
                    ? 'bg-[#0B4F3A] text-white dark:bg-[#10B981] dark:text-[#052219]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#ECFDF5]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{t(SIM_TEXT.ribbon.layoutStudio)}</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('three-col')}
                className={`hidden xl:inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  layoutMode === 'three-col'
                    ? 'bg-[#0B4F3A] text-white dark:bg-[#10B981] dark:text-[#052219]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#ECFDF5]'
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" />
                <span>{t(SIM_TEXT.ribbon.layoutThreeCol)}</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('focused')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  layoutMode === 'focused'
                    ? 'bg-[#0B4F3A] text-white dark:bg-[#10B981] dark:text-[#052219]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#ECFDF5]'
                }`}
              >
                <Square className="h-3.5 w-3.5" />
                <span>{t(SIM_TEXT.ribbon.layoutFocused)}</span>
              </button>
            </div>
          </div>

          {/* Active Guided Hint Strip */}
          {guidedHintText && (
            <div className="flex items-start gap-2 rounded-xl border border-[#D4EDE2] bg-[#F2FBF6] dark:border-[#1F3B32] dark:bg-[#122922] px-3.5 py-2 text-xs font-medium text-[#0B4F3A] dark:text-[#A7F3D0]">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B4F3A] dark:bg-[#34D399] font-mono text-[10px] font-black text-white dark:text-[#052219]">
                {guidedStep}
              </span>
              <span className="leading-relaxed">{t(guidedHintText)}</span>
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          MOBILE / TABLET & FOCUSED-MODE PANEL TAB SWITCHER
         ==================================================================== */}
      <div
        className={`mb-4 grid grid-cols-3 gap-2 ${
          layoutMode === 'focused' ? '' : 'lg:hidden'
        }`}
      >
        <button
          type="button"
          onClick={() => setFocusedPanel('hardware')}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-extrabold transition ${
            focusedPanel === 'hardware'
              ? 'border-[#EAB308] bg-[#FEF9C3] text-[#854D0E] shadow-xs dark:border-[#FBBF24]/60 dark:bg-[#FBBF24]/15 dark:text-[#FDE68A]'
              : 'border-[#DDE9E3] bg-white text-slate-600 hover:bg-slate-50 dark:border-[#1F3B32] dark:bg-[#0E1C18] dark:text-[#94A3B8] dark:hover:bg-[#142721]'
          }`}
        >
          <Cpu className="h-4 w-4 shrink-0" />
          <span className="truncate">{t(SIM_TEXT.ribbon.tabHardware)}</span>
        </button>

        <button
          type="button"
          onClick={() => setFocusedPanel('line')}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-extrabold transition ${
            focusedPanel === 'line'
              ? 'border-[#06C755] bg-[#E8FAEE] text-[#057A34] shadow-xs dark:border-[#06C755]/60 dark:bg-[#06C755]/15 dark:text-[#4ADE80]'
              : 'border-[#DDE9E3] bg-white text-slate-600 hover:bg-slate-50 dark:border-[#1F3B32] dark:bg-[#0E1C18] dark:text-[#94A3B8] dark:hover:bg-[#142721]'
          }`}
        >
          <Smartphone className="h-4 w-4 shrink-0" />
          <span className="truncate">{t(SIM_TEXT.ribbon.tabLine)}</span>
        </button>

        <button
          type="button"
          onClick={() => setFocusedPanel('admin')}
          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-extrabold transition ${
            focusedPanel === 'admin'
              ? 'border-[#0B4F3A] bg-[#EBF6F1] text-[#0B4F3A] shadow-xs dark:border-[#34D399]/60 dark:bg-[#142721] dark:text-[#6EE7B7]'
              : 'border-[#DDE9E3] bg-white text-slate-600 hover:bg-slate-50 dark:border-[#1F3B32] dark:bg-[#0E1C18] dark:text-[#94A3B8] dark:hover:bg-[#142721]'
          }`}
        >
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span className="truncate">{t(SIM_TEXT.ribbon.tabAdmin)}</span>
        </button>
      </div>

      {/* ====================================================================
          SYNCHRONIZED 3-PANEL WORKSPACE
         ==================================================================== */}
      {layoutMode === 'focused' ? (
        <div>
          {focusedPanel === 'hardware' && (
            <HardwareBinSim
              binState={binState}
              phoneBuffer={phoneBuffer}
              activePhone={activeBinPhone}
              sessionBottles={sessionBottles}
              binCount={binCount}
              villageGoal={villageGoal}
              antiCheatActive={antiCheatActive}
              antiCheatProgress={antiCheatProgress}
              droppingBottleAnim={droppingBottleAnim}
              telemetry={telemetry}
              errorHint={errorHint}
              highlighted={guidedStep === 1 || guidedStep === 4}
              onKeyPress={handleKeyPress}
              onQuickFill={handleQuickFill}
              onQuickAdminReset={() => runAdminBinReset('keypad')}
              onDropBottle={handleDropBottle}
              onJumpNearFull={handleJumpNearFull}
              onTestWelcomeAudio={() => dispatchAudio('welcome')}
            />
          )}
          {focusedPanel === 'line' && (
            <LineOaSim
              mode={lineMode}
              scannerOpen={scannerOpen}
              users={users}
              shops={shops}
              activePhone={activeLinePhone}
              coupons={coupons}
              messages={messages}
              highlighted={guidedStep === 2 || guidedStep === 3}
              onChangeMode={handleChangeLineMode}
              onSetScannerOpen={setScannerOpen}
              onSelectActivePhone={setActiveLinePhone}
              onCheckPoints={handleCheckPoints}
              onRedeemCoupon={handleRedeemCoupon}
              onShowLeaderboard={handleShowLeaderboard}
              onShowRegisterGuide={handleShowRegisterGuide}
              onShowShopGuide={handleShowShopGuide}
              onRegisterNewUser={handleRegisterNewUser}
              onConfirmShopRedeem={handleConfirmShopRedeem}
              onSendRawChat={handleSendRawChat}
            />
          )}
          {focusedPanel === 'admin' && (
            <AdminDashboardSim
              role={adminRole}
              activeTab={adminTab}
              users={users}
              shops={shops}
              coupons={coupons}
              inviteKeys={inviteKeys}
              logs={logs}
              binCount={binCount}
              binState={binState}
              villageGoal={villageGoal}
              highlighted={guidedStep === 4}
              onChangeRole={setAdminRole}
              onChangeTab={setAdminTab}
              onAdjustPoints={handleAdjustPoints}
              onDeleteUser={handleDeleteUser}
              onGenerateInviteKey={handleGenerateInviteKey}
              onVerifyInviteKey={handleVerifyInviteKey}
              onRemoteResetBin={() => runAdminBinReset('admin-web')}
            />
          )}
        </div>
      ) : (
        <div
          className={
            layoutMode === 'three-col'
              ? 'grid grid-cols-1 gap-5 xl:grid-cols-12 items-start'
              : 'grid grid-cols-1 gap-6 lg:grid-cols-12 items-start'
          }
        >
          {/* PANEL 1: HARDWARE BIN */}
          <div
            className={`${
              focusedPanel === 'hardware' ? 'block' : 'hidden lg:block'
            } ${layoutMode === 'three-col' ? 'xl:col-span-4' : 'lg:col-span-6'}`}
          >
            <HardwareBinSim
              binState={binState}
              phoneBuffer={phoneBuffer}
              activePhone={activeBinPhone}
              sessionBottles={sessionBottles}
              binCount={binCount}
              villageGoal={villageGoal}
              antiCheatActive={antiCheatActive}
              antiCheatProgress={antiCheatProgress}
              droppingBottleAnim={droppingBottleAnim}
              telemetry={telemetry}
              errorHint={errorHint}
              highlighted={guidedStep === 1 || guidedStep === 4}
              compact={layoutMode === 'three-col'}
              onKeyPress={handleKeyPress}
              onQuickFill={handleQuickFill}
              onQuickAdminReset={() => runAdminBinReset('keypad')}
              onDropBottle={handleDropBottle}
              onJumpNearFull={handleJumpNearFull}
              onTestWelcomeAudio={() => dispatchAudio('welcome')}
            />
          </div>

          {/* PANEL 2: LINE OA SMARTPHONE */}
          <div
            className={`${
              focusedPanel === 'line' ? 'block' : 'hidden lg:block'
            } ${layoutMode === 'three-col' ? 'xl:col-span-4' : 'lg:col-span-6'}`}
          >
            <LineOaSim
              mode={lineMode}
              scannerOpen={scannerOpen}
              users={users}
              shops={shops}
              activePhone={activeLinePhone}
              coupons={coupons}
              messages={messages}
              highlighted={guidedStep === 2 || guidedStep === 3}
              onChangeMode={handleChangeLineMode}
              onSetScannerOpen={setScannerOpen}
              onSelectActivePhone={setActiveLinePhone}
              onCheckPoints={handleCheckPoints}
              onRedeemCoupon={handleRedeemCoupon}
              onShowLeaderboard={handleShowLeaderboard}
              onShowRegisterGuide={handleShowRegisterGuide}
              onShowShopGuide={handleShowShopGuide}
              onRegisterNewUser={handleRegisterNewUser}
              onConfirmShopRedeem={handleConfirmShopRedeem}
              onSendRawChat={handleSendRawChat}
            />
          </div>

          {/* PANEL 3: ADMIN COMMAND CENTER */}
          <div
            className={`${
              focusedPanel === 'admin' ? 'block' : 'hidden lg:block'
            } ${layoutMode === 'three-col' ? 'xl:col-span-4' : 'lg:col-span-12'}`}
          >
            <AdminDashboardSim
              role={adminRole}
              activeTab={adminTab}
              users={users}
              shops={shops}
              coupons={coupons}
              inviteKeys={inviteKeys}
              logs={logs}
              binCount={binCount}
              binState={binState}
              villageGoal={villageGoal}
              highlighted={guidedStep === 4}
              compact={layoutMode === 'three-col'}
              onChangeRole={setAdminRole}
              onChangeTab={setAdminTab}
              onAdjustPoints={handleAdjustPoints}
              onDeleteUser={handleDeleteUser}
              onGenerateInviteKey={handleGenerateInviteKey}
              onVerifyInviteKey={handleVerifyInviteKey}
              onRemoteResetBin={() => runAdminBinReset('admin-web')}
            />
          </div>
        </div>
      )}

      {/* Subtle Synchronized Architecture Footnote */}
      <p className="mt-4 text-center text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
        {lang === 'th'
          ? 'ทุกการกระทำในทั้ง 3 หน้าจอเชื่อมโยงกันบน State เดียวแบบเรียลไทม์ — ลองหยอดขวด แลกคูปอง QR สแกนฝั่งร้านค้า และสลับสิทธิ์ Admin/Moderator ได้ทันที'
          : lang === 'jp'
            ? '3つのパネルはすべて単一のライブ状態に同期されています。ボトル投入・QR交換・加盟店スキャン・RBAC切替をリアルタイムでお試しください。'
            : 'All 3 panels share one live synchronized state — try dropping bottles, redeeming a real QR coupon, scanning as a partner shop, and toggling Admin/Moderator RBAC.'}
      </p>
    </section>
  );
};

export default SimulatorSection;

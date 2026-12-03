import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CircuitBoard,
  Cloud,
  Cpu,
  HardDrive,
  Monitor,
  Play,
  Radio,
  Server,
  Shield,
  Square,
  User,
  Volume2,
  VolumeX,
  Wifi,
  Zap,
} from 'lucide-react';
import { LightboxImage, LocalizedText } from '../../types/content';
import { useLanguage } from '../../i18n/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { BlockDiagramNode, GpioPinMapping, blockDiagram, schematics } from '../../data/chapter3';
import { FigureCard } from './FigureCard';
import { getAudioPath } from './figurePaths';

export interface HardwareSchematicsProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

type PinFilter = 'all' | 'display' | 'keypad' | 'sensor' | 'actuator' | 'audio';
type BoardTab = 'main' | 'audio';

interface EnrichedPin extends GpioPinMapping {
  board: BoardTab;
}

const LABELS = {
  subBadge: {
    th: '3.4 – 3.5 สถาปัตยกรรมระบบและแผนผังวงจรฮาร์ดแวร์ ESP32 คู่',
    en: '3.4 – 3.5 System Architecture & Dual-Board ESP32 Schematics',
    jp: '3.4 – 3.5 システム構成およびデュアルESP32回路設計',
  },
  dualBoardChip: {
    th: 'ESP32-S3 Main ↔ ESP-NOW 2.4GHz ↔ ESP32 Audio (I2S)',
    en: 'ESP32-S3 Main ↔ ESP-NOW 2.4GHz ↔ ESP32 Audio (I2S)',
    jp: 'ESP32-S3メイン ↔ ESP-NOW 2.4GHz ↔ ESP32音声（I2S）',
  },
  nodeExplorerTitle: {
    th: 'สำรวจสถาปัตยกรรม 10 โหนดแบบโต้ตอบ (คลิกโหนดเพื่อดูเส้นทางสัญญาณ)',
    en: 'Interactive 10-Node Architecture Breakdown (Click any node to trace signals)',
    jp: '10ノード対話型アーキテクチャ解析（各ノードをクリックして信号経路を確認）',
  },
  layerLabels: {
    user: { th: 'ชั้นผู้ใช้งาน', en: 'User Layer', jp: '利用者層' },
    edge: { th: 'ชั้นฮาร์ดแวร์ IoT', en: 'Edge IoT Layer', jp: 'エッジIoT層' },
    network: { th: 'ชั้นเครือข่าย', en: 'Network Layer', jp: 'ネットワーク層' },
    cloud: { th: 'ชั้นคลาวด์ & API', en: 'Cloud & API Layer', jp: 'クラウド・API層' },
    admin: { th: 'ชั้นผู้ดูแลระบบ', en: 'Admin Layer', jp: '管理者層' },
  } as Record<BlockDiagramNode['layer'], LocalizedText>,
  incomingLabel: { th: 'สัญญาณขาเข้า', en: 'Incoming Signals', jp: '入力信号' },
  outgoingLabel: { th: 'ส่งต่อสัญญาณไปยัง', en: 'Outgoing Signals', jp: '出力先・信号' },
  terminalNodeNote: {
    th: 'โหนดปลายทางแสดงผล / แอคทูเอเตอร์',
    en: 'Terminal Output / Actuator Node',
    jp: '末端出力・アクチュエータノード',
  },
  entryNodeNote: {
    th: 'จุดเริ่มต้นการโต้ตอบจากผู้ใช้',
    en: 'Primary User Interaction Entry',
    jp: '利用者操作の起点ノード',
  },
  tabMainBoard: {
    th: 'บอร์ดหลัก: ESP32-S3 DEVKIT',
    en: 'Main Board: ESP32-S3 DEVKIT',
    jp: 'メイン基板：ESP32-S3 DEVKIT',
  },
  tabAudioBoard: {
    th: 'บอร์ดเสียง: ESP32 Receiver (ESP-NOW)',
    en: 'Audio Board: ESP32 Receiver (ESP-NOW)',
    jp: '音声基板：ESP32 Receiver（ESP-NOW）',
  },
  powerSpecLabel: { th: 'ระบบไฟเลี้ยง', en: 'Power Architecture', jp: '電源構成' },
  storageLabel: { th: 'หน่วยความจำเสียง', en: 'Audio Storage', jp: '音声ストレージ' },
  mcuWirelessLabel: { th: 'หน่วยประมวลผล / ไร้สาย', en: 'MCU / Wireless', jp: 'マイコン・無線構成' },
  mainPinMeta: { th: '16 ขา / การเชื่อมต่อ', en: '16 GPIO / Links', jp: '16 GPIO・接続' },
  audioPinMeta: { th: 'I2S + SPIFFS (6 ไฟล์ MP3)', en: 'I2S + SPIFFS (6 MP3)', jp: 'I2S + SPIFFS（6件のMP3）' },
  pinsUnit: { th: 'ขา', en: 'pins', jp: 'ピン' },
  workflowTitle: {
    th: 'ลำดับการทำงานของสัญญาณบอร์ดหลัก → บอร์ดเสียง',
    en: 'Main Board → Audio Board Hardware Signal Flow',
    jp: 'メイン基板 → 音声基板 信号処理シーケンス',
  },
  pinoutTitle: {
    th: 'ตัวตรวจสอบขา GPIO แบบกรองตามระบบย่อย (GPIO Pinout Inspector)',
    en: 'Interactive GPIO Pinout Inspector (Filter by Subsystem)',
    jp: 'サブシステム別 GPIOピン配置インスペクタ',
  },
  pinoutSub: {
    th: 'ตรวจสอบการเชื่อมต่อขาสัญญาณจริงทั้งบอร์ดหลัก ESP32-S3 และภาคขยายเสียง I2S พร้อมแรงดันไฟเลี้ยง',
    en: 'Inspect exact pin assignments, ESP32 GPIOs, power rails (3.3V / 5V Type-C), and functions across both boards.',
    jp: 'メイン基板と音声基板の正確なGPIO割り当て、電源ライン（3.3V / 5V Type-C）、信号役割を確認できます。',
  },
  filters: {
    all: { th: 'ทั้งหมด', en: 'All', jp: 'すべて' },
    display: { th: 'TFT SPI', en: 'TFT SPI', jp: 'TFT SPI' },
    keypad: { th: 'Keypad 4×3', en: '4×3 Keypad', jp: '4×3 キーパッド' },
    sensor: { th: 'IR Sensor', en: 'IR Sensor', jp: 'IRセンサ' },
    actuator: { th: 'Servo', en: 'Servo', jp: 'サーボ' },
    audio: { th: 'I2S Audio & ESP-NOW', en: 'I2S Audio', jp: 'I2S音声' },
  } as Record<PinFilter, LocalizedText>,
  boardTagMain: { th: 'บอร์ดหลัก ESP32-S3', en: 'Main ESP32-S3', jp: 'メイン ESP32-S3' },
  boardTagAudio: { th: 'บอร์ดเสียง ESP32', en: 'Audio ESP32', jp: '音声 ESP32' },
  colBoard: { th: 'บอร์ด', en: 'Board', jp: '基板' },
  colComponent: { th: 'อุปกรณ์ / โมดูล', en: 'Component / Module', jp: '部品・モジュール' },
  colCompPin: { th: 'ขาอุปกรณ์', en: 'Module Pin', jp: '部品ピン' },
  colEspPin: { th: 'ขา ESP32', en: 'ESP32 GPIO', jp: 'ESP32 GPIO' },
  colPower: { th: 'ไฟเลี้ยง', en: 'Power Rail', jp: '電源' },
  colRole: { th: 'โปรโตคอล / หน้าที่', en: 'Protocol / Role', jp: 'プロトコル・役割' },
  soundboardTitle: {
    th: 'แผงทดสอบเสียงคำสั่ง ESP-NOW จริง (Interactive Audio Board Tester)',
    en: 'Interactive ESP-NOW Audio Command Soundboard (Real MP3 Prompts)',
    jp: 'ESP-NOW 音声コマンド実機テストボード（実MP3再生）',
  },
  soundboardSub: {
    th: 'คลิกแต่ละปุ่มคำสั่งเพื่อฟังไฟล์เสียง MP3 จริงที่ติดตั้งอยู่ใน SPIFFS ของบอร์ดเสียงตู้รับขวดอัจฉริยะ',
    en: 'Click any command below to play the authentic SPIFFS MP3 voice prompts shipped on the Smart Bin Audio Board.',
    jp: '各コマンドボタンをクリックすると、実機のSPIFFSフラッシュに収録された本物のMP3音声ガイドを再生できます。',
  },
  playingNow: { th: 'กำลังเล่นเสียง...', en: 'Playing MP3...', jp: '再生中...' },
  clickToPlay: { th: 'กดเพื่อทดสอบเสียง', en: 'Click to test audio', jp: 'クリックで再生' },
  mutedHint: { th: 'ปิดเสียงอยู่ (กดเปิดเสียงเพื่อฟัง)', en: 'Muted (Unmute to play)', jp: '消音中（ミュート解除で再生）' },
  stopAudio: { th: 'หยุดเสียง', en: 'Stop', jp: '停止' },
  soundOn: { th: 'เสียง: เปิด', en: 'Sound: On', jp: '音声：オン' },
  soundMuted: { th: 'เสียง: ปิด', en: 'Sound: Muted', jp: '音声：ミュート' },
  mutedBanner: {
    th: 'ระบบเสียงเอฟเฟกต์ถูกปิดอยู่ในการตั้งค่า (Settings) — เปิดเสียงเพื่อทดสอบไฟล์ MP3 จริง',
    en: 'Global sound effects are muted in Settings — enable audio to preview real MP3 prompts.',
    jp: '設定（Settings）で効果音がミュートになっています。MP3音声を再生するには音声を有効にしてください。',
  },
  enableSoundBtn: {
    th: 'เปิดเสียง',
    en: 'Enable Sound',
    jp: '音声をオンにする',
  },
  espNowPacket: { th: 'แพ็กเก็ตไร้สาย ESP-NOW', en: 'ESP-NOW Dispatch Packet', jp: 'ESP-NOW送信パケット' },
  audioErrorNote: {
    th: 'ไม่สามารถเล่นไฟล์เสียงได้ในเบราว์เซอร์ขณะนี้',
    en: 'Unable to play audio file in this browser session.',
    jp: '現在のブラウザ環境では音声を再生できませんでした。',
  },
} as const;

const LAYER_STYLES: Record<
  BlockDiagramNode['layer'],
  { bg: string; text: string; border: string; icon: React.ComponentType<{ className?: string }> }
> = {
  user: {
    bg: 'bg-[#EBF6F1] dark:bg-[#10B981]/15',
    text: 'text-[#0B4F3A] dark:text-[#34D399]',
    border: 'border-[#10B981]/50 dark:border-[#34D399]/35',
    icon: User,
  },
  edge: {
    bg: 'bg-[#FEF9C3]/70 dark:bg-[#FBBF24]/15',
    text: 'text-[#854D0E] dark:text-[#FDE68A]',
    border: 'border-[#FDE047] dark:border-[#FBBF24]/35',
    icon: Cpu,
  },
  network: {
    bg: 'bg-sky-50 dark:bg-sky-500/15',
    text: 'text-sky-800 dark:text-sky-200',
    border: 'border-sky-200 dark:border-sky-400/35',
    icon: Wifi,
  },
  cloud: {
    bg: 'bg-[#E8FAEE] dark:bg-[#06C755]/15',
    text: 'text-[#057A34] dark:text-[#4ADE80]',
    border: 'border-[#9AE6B4] dark:border-[#06C755]/40',
    icon: Cloud,
  },
  admin: {
    bg: 'bg-slate-100 dark:bg-slate-700/40',
    text: 'text-slate-800 dark:text-slate-200',
    border: 'border-slate-300 dark:border-slate-500/40',
    icon: Shield,
  },
};

const GROUP_BADGE_COLORS: Record<GpioPinMapping['group'], string> = {
  display: 'bg-sky-100 dark:bg-sky-500/20 text-sky-900 dark:text-sky-200 border-sky-200 dark:border-sky-400/35',
  keypad: 'bg-violet-100 dark:bg-violet-500/20 text-violet-900 dark:text-violet-200 border-violet-200 dark:border-violet-400/35',
  sensor: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-400/35',
  actuator: 'bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-400/35',
  audio: 'bg-rose-100 dark:bg-rose-500/20 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-400/35',
  wireless: 'bg-teal-100 dark:bg-teal-500/20 text-teal-900 dark:text-teal-200 border-teal-200 dark:border-teal-400/35',
};

export const HardwareSchematics: React.FC<HardwareSchematicsProps> = ({ onOpenLightbox }) => {
  const { t } = useLanguage();
  const { settings, setSoundEnabled } = useSettings();
  const [selectedNodeId, setSelectedNodeId] = useState<string>('esp32-main');
  const [activeBoard, setActiveBoard] = useState<BoardTab>('main');
  const [pinFilter, setPinFilter] = useState<PinFilter>('all');
  const [playingCmdId, setPlayingCmdId] = useState<number | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Cleanup audio cleanly on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
    };
  }, []);

  // Sync with Global Sound setting: immediately stop active playback if muted in Settings Drawer
  useEffect(() => {
    if (!settings.soundEnabled && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlayingCmdId(null);
    }
  }, [settings.soundEnabled]);

  const selectedNode = useMemo(
    () => blockDiagram.nodes.find((n) => n.id === selectedNodeId) ?? blockDiagram.nodes[0],
    [selectedNodeId]
  );

  const incomingConnections = useMemo(() => {
    return blockDiagram.nodes.flatMap((n) =>
      n.connectsTo
        .filter((edge) => edge.targetId === selectedNode.id)
        .map((edge) => ({ sourceNode: n, signal: edge.signal }))
    );
  }, [selectedNode.id]);

  const connectedIds = useMemo(() => {
    const ids = new Set<string>();
    selectedNode.connectsTo.forEach((e) => ids.add(e.targetId));
    incomingConnections.forEach((e) => ids.add(e.sourceNode.id));
    return ids;
  }, [selectedNode, incomingConnections]);

  const allPins = useMemo<EnrichedPin[]>(() => {
    const mainPins: EnrichedPin[] = schematics.mainBoard.pinout.map((p) => ({
      ...p,
      board: 'main',
    }));
    const audioPins: EnrichedPin[] = schematics.audioBoard.pinout.map((p) => ({
      ...p,
      board: 'audio',
    }));
    return [...mainPins, ...audioPins];
  }, []);

  const filterMatches = (pin: EnrichedPin, filter: PinFilter): boolean => {
    if (filter === 'all') return true;
    if (filter === 'audio') return pin.group === 'audio' || pin.group === 'wireless';
    return pin.group === filter;
  };

  const filteredPins = useMemo(
    () => allPins.filter((pin) => filterMatches(pin, pinFilter)),
    [allPins, pinFilter]
  );

  const filterCounts = useMemo(() => {
    const keys: PinFilter[] = ['all', 'display', 'keypad', 'sensor', 'actuator', 'audio'];
    return keys.reduce<Record<PinFilter, number>>((acc, key) => {
      acc[key] = allPins.filter((pin) => filterMatches(pin, key)).length;
      return acc;
    }, {} as Record<PinFilter, number>);
  }, [allPins]);

  const handleStopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingCmdId(null);
  };

  const handlePlayAudio = async (commandId: number, filename: string) => {
    setAudioError(null);

    if (!settings.soundEnabled) {
      return;
    }

    if (playingCmdId === commandId) {
      handleStopAudio();
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const src = getAudioPath(filename);
    const audio = new Audio(src);
    audioRef.current = audio;

    audio.onended = () => {
      setPlayingCmdId((current) => (current === commandId ? null : current));
    };
    audio.onerror = () => {
      setPlayingCmdId(null);
      setAudioError(`${t(LABELS.audioErrorNote)} (${filename})`);
    };

    try {
      setPlayingCmdId(commandId);
      await audio.play();
    } catch {
      setPlayingCmdId(null);
      setAudioError(`${t(LABELS.audioErrorNote)} (${filename})`);
    }
  };

  const activeBoardMeta = activeBoard === 'main' ? schematics.mainBoard : schematics.audioBoard;

  return (
    <div id="chapter-3-hardware" data-section-anchor className="scroll-mt-24 space-y-8">
      {/* Sub-anchor Editorial Divider */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE9E3] dark:border-[#1F3B32] pb-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1] dark:bg-[#122922] px-3 py-1 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
          <CircuitBoard className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
          {t(LABELS.subBadge)}
        </span>
        <span className="font-mono text-[11px] font-bold text-[#475569] dark:text-[#94A3B8]">
          {t(LABELS.dualBoardChip)}
        </span>
      </div>

      {/* ====================================================================
          3.4 SYSTEM BLOCK DIAGRAM & 10-NODE INTERACTIVE ARCHITECTURE FLOW
         ==================================================================== */}
      <div className="eco-card p-5 sm:p-7 space-y-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
              {blockDiagram.sectionNo}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
              {t(blockDiagram.title)}
            </h3>
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {t(blockDiagram.description)}
          </p>
        </div>

        {/* Zoomable Block Diagram Fig 3.8 */}
        <FigureCard
          figureKey={blockDiagram.figureKey}
          figureNo={blockDiagram.figureNo}
          caption={blockDiagram.caption}
          onOpenLightbox={onOpenLightbox}
          maxHeightClass="max-h-[440px]"
        />

        {/* Interactive 10-Node Flow Explorer */}
        <div className="rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#0A1612] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-[#0B4F3A] dark:text-[#34D399]">
              {t(LABELS.nodeExplorerTitle)}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {(['user', 'edge', 'network', 'cloud', 'admin'] as const).map((layer) => {
                const st = LAYER_STYLES[layer];
                return (
                  <span
                    key={layer}
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${st.bg} ${st.text} ${st.border}`}
                  >
                    {t(LABELS.layerLabels[layer])}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* 10 Clickable Architecture Nodes */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-7">
              {blockDiagram.nodes.map((node, idx) => {
                const st = LAYER_STYLES[node.layer];
                const LayerIcon = st.icon;
                const isSelected = node.id === selectedNode.id;
                const isNeighbor = connectedIds.has(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`flex items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#12362A] text-white shadow-md ring-2 ring-[#10B981]/40'
                        : isNeighbor
                          ? 'border-[#10B981] dark:border-[#34D399]/60 bg-[#EBF6F1] dark:bg-[#142721] text-[#0F172A] dark:text-[#ECFDF5] shadow-2xs'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981]/60 dark:hover:border-[#34D399]/60'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        isSelected
                          ? 'border-emerald-400/40 bg-white/15 text-[#EAB308] dark:text-[#FBBF24]'
                          : `${st.bg} ${st.text} ${st.border}`
                      }`}
                    >
                      <LayerIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] font-bold ${
                            isSelected
                              ? 'text-emerald-200 dark:text-[#6EE7B7]'
                              : 'text-[#64748B] dark:text-[#94A3B8]'
                          }`}
                        >
                          #{String(idx + 1).padStart(2, '0')} • {t(LABELS.layerLabels[node.layer])}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-xs font-bold">{t(node.title)}</div>
                      <div
                        className={`truncate text-[11px] ${
                          isSelected
                            ? 'text-emerald-100/80'
                            : 'text-[#64748B] dark:text-[#94A3B8]'
                        }`}
                      >
                        {t(node.subtitle)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Node Signal Inspector */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-4 sm:p-5 lg:col-span-5 space-y-4">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${LAYER_STYLES[selectedNode.layer].bg} ${LAYER_STYLES[selectedNode.layer].text} ${LAYER_STYLES[selectedNode.layer].border}`}
                  >
                    {t(LABELS.layerLabels[selectedNode.layer])}
                  </span>
                </div>
                <h5 className="mt-2 text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(selectedNode.title)}
                </h5>
                <div className="text-xs font-semibold text-[#059669] dark:text-[#34D399]">
                  {t(selectedNode.subtitle)}
                </div>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(selectedNode.role)}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#DDE9E3] dark:border-[#1F3B32] pt-3.5">
                {/* Incoming */}
                <div>
                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                    {t(LABELS.incomingLabel)}
                  </div>
                  {incomingConnections.length > 0 ? (
                    <div className="space-y-1.5">
                      {incomingConnections.map(({ sourceNode, signal }) => (
                        <button
                          key={sourceNode.id}
                          type="button"
                          onClick={() => setSelectedNodeId(sourceNode.id)}
                          className="flex w-full items-center justify-between gap-2 rounded-lg border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] px-3 py-2 text-left text-xs transition-colors hover:border-[#10B981] dark:hover:border-[#34D399]"
                        >
                          <span className="font-bold text-[#0B4F3A] dark:text-[#34D399]">
                            {t(sourceNode.title)}
                          </span>
                          <span className="rounded-md bg-white dark:bg-[#0E1C18] px-2 py-0.5 text-[10px] font-semibold text-[#475569] dark:text-[#CBD5E1]">
                            {t(signal)}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-lg bg-[#F7FAF8] dark:bg-[#142721] px-3 py-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {t(LABELS.entryNodeNote)}
                    </div>
                  )}
                </div>

                {/* Outgoing */}
                <div>
                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                    {t(LABELS.outgoingLabel)}
                  </div>
                  {selectedNode.connectsTo.length > 0 ? (
                    <div className="space-y-1.5">
                      {selectedNode.connectsTo.map((edge) => {
                        const target = blockDiagram.nodes.find((n) => n.id === edge.targetId);
                        if (!target) return null;
                        return (
                          <button
                            key={edge.targetId}
                            type="button"
                            onClick={() => setSelectedNodeId(target.id)}
                            className="flex w-full items-center justify-between gap-2 rounded-lg border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/70 dark:bg-[#10B981]/15 px-3 py-2 text-left text-xs transition-colors hover:bg-[#EBF6F1] dark:hover:bg-[#10B981]/25"
                          >
                            <span className="inline-flex items-center gap-1.5 font-bold text-[#0B4F3A] dark:text-[#34D399]">
                              <ArrowRight className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                              {t(target.title)}
                            </span>
                            <span className="rounded-md bg-white dark:bg-[#0E1C18] px-2 py-0.5 text-[10px] font-semibold text-[#0B4F3A] dark:text-[#CBD5E1]">
                              {t(edge.signal)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-lg bg-[#F7FAF8] dark:bg-[#142721] px-3 py-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {t(LABELS.terminalNodeNote)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          3.5 DUAL-BOARD SCHEMATICS SWITCHER (MAIN vs AUDIO)
         ==================================================================== */}
      <div className="eco-card p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-2.5 py-0.5 font-mono text-xs font-bold text-white dark:text-[#052219]">
                {schematics.sectionNo}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                {t(schematics.title)}
              </h3>
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {t(schematics.intro)}
            </p>
          </div>
        </div>

        {/* Dual-Board Switcher Pills */}
        <div className="no-print grid grid-cols-1 gap-3 sm:grid-cols-2" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeBoard === 'main'}
            onClick={() => setActiveBoard('main')}
            className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
              activeBoard === 'main'
                ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#12362A] text-white shadow-md'
                : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399]'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  activeBoard === 'main'
                    ? 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]'
                    : 'bg-[#EBF6F1] dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]'
                }`}
              >
                <Cpu className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs sm:text-sm font-extrabold">{t(LABELS.tabMainBoard)}</div>
                <div
                  className={`font-mono text-[11px] ${
                    activeBoard === 'main'
                      ? 'text-emerald-200 dark:text-[#6EE7B7]'
                      : 'text-[#64748B] dark:text-[#94A3B8]'
                  }`}
                >
                  {t(schematics.mainBoard.figureNo)} • {t(LABELS.mainPinMeta)}
                </div>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                activeBoard === 'main'
                  ? 'bg-white/15 text-white'
                  : 'bg-white dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]'
              }`}
            >
              TX / CORE
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeBoard === 'audio'}
            onClick={() => setActiveBoard('audio')}
            className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
              activeBoard === 'audio'
                ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#12362A] text-white shadow-md'
                : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] text-[#0F172A] dark:text-[#ECFDF5] hover:border-[#10B981] dark:hover:border-[#34D399]'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  activeBoard === 'audio'
                    ? 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]'
                    : 'bg-[#EBF6F1] dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]'
                }`}
              >
                <Volume2 className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs sm:text-sm font-extrabold">{t(LABELS.tabAudioBoard)}</div>
                <div
                  className={`font-mono text-[11px] ${
                    activeBoard === 'audio'
                      ? 'text-emerald-200 dark:text-[#6EE7B7]'
                      : 'text-[#64748B] dark:text-[#94A3B8]'
                  }`}
                >
                  {t(schematics.audioBoard.figureNo)} • {t(LABELS.audioPinMeta)}
                </div>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                activeBoard === 'audio'
                  ? 'bg-white/15 text-white'
                  : 'bg-white dark:bg-[#0E1C18] text-[#0B4F3A] dark:text-[#34D399]'
              }`}
            >
              RX / I2S
            </span>
          </button>
        </div>

        {/* Active Board Schematic + Specs */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="space-y-4 lg:col-span-7">
            <FigureCard
              figureKey={activeBoardMeta.figureKey}
              figureNo={activeBoardMeta.figureNo}
              caption={activeBoardMeta.caption}
              onOpenLightbox={onOpenLightbox}
              maxHeightClass="max-h-[420px]"
            />

            {/* Power & Storage Spec Strip */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#FDE047] dark:border-[#FBBF24]/35 bg-[#FEF9C3]/40 dark:bg-[#FBBF24]/10 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#854D0E] dark:text-[#FDE68A]">
                  <Zap className="h-3.5 w-3.5 text-[#EAB308] dark:text-[#FBBF24]" />
                  <span>{t(LABELS.powerSpecLabel)}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(activeBoardMeta.powerSpec)}
                </p>
              </div>

              <div className="rounded-xl border border-[#C2D9CE] dark:border-[#2E5649] bg-[#EBF6F1]/60 dark:bg-[#142721] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#0B4F3A] dark:text-[#34D399]">
                  {activeBoard === 'audio' ? (
                    <HardDrive className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                  ) : (
                    <Server className="h-3.5 w-3.5 text-[#10B981] dark:text-[#34D399]" />
                  )}
                  <span>
                    {activeBoard === 'audio' ? t(LABELS.storageLabel) : t(LABELS.mcuWirelessLabel)}
                  </span>
                </div>
                <div className="mt-1 font-mono text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                  {activeBoard === 'audio'
                    ? schematics.audioBoard.storage
                    : `${schematics.mainBoard.boardModel} • Wi-Fi + ESP-NOW`}
                </div>
                <p className="mt-1 text-[11px] text-[#475569] dark:text-[#94A3B8]">
                  {activeBoard === 'audio'
                    ? 'LRC→GPIO4 • BCLK→GPIO5 • DOUT→GPIO6'
                    : 'SPI TFT (9–14) • Keypad (4×3) • IR (7) • Servo (6)'}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Subsystem Descriptions */}
          <div className="space-y-2.5 lg:col-span-5">
            {activeBoardMeta.subsystemDescriptions.map((sub) => (
              <div
                key={sub.sectionNo}
                className="rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-3.5 transition-colors hover:border-[#10B981] dark:hover:border-[#34D399]"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#0B4F3A] dark:bg-[#10B981] px-2 py-0.5 font-mono text-[10px] font-bold text-white dark:text-[#052219]">
                    {sub.sectionNo}
                  </span>
                  <span className="text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(sub.name)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(sub.detail)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Board 5-Step Hardware Workflow Strip */}
        <div className="rounded-2xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#0A1612] p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
            <Radio className="h-4 w-4 text-[#10B981] dark:text-[#34D399]" />
            <span>{t(LABELS.workflowTitle)}</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
            {schematics.mainBoard.workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="relative flex flex-col rounded-xl border border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] p-3"
              >
                <span className="mb-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0B4F3A] dark:bg-[#10B981] font-mono text-[10px] font-bold text-white dark:text-[#052219]">
                  {idx + 1}
                </span>
                <span className="text-[11px] font-semibold leading-snug text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(step)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ====================================================================
            INTERACTIVE FILTERABLE GPIO PINOUT INSPECTOR
           ==================================================================== */}
        <div className="rounded-2xl border border-[#C2D9CE] dark:border-[#2E5649] bg-white dark:bg-[#0E1C18] overflow-hidden">
          <div className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8] dark:bg-[#142721] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  <Monitor className="h-4 w-4 text-[#0B4F3A] dark:text-[#34D399]" />
                  <span>{t(LABELS.pinoutTitle)}</span>
                </h4>
                <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
                  {t(LABELS.pinoutSub)}
                </p>
              </div>
              <span className="rounded-full bg-[#EBF6F1] dark:bg-[#10B981]/20 px-3 py-1 font-mono text-xs font-bold text-[#0B4F3A] dark:text-[#34D399]">
                {filteredPins.length} / {allPins.length} {t(LABELS.pinsUnit)}
              </span>
            </div>

            {/* Subsystem Filter Pills */}
            <div className="no-print flex flex-wrap gap-2">
              {(['all', 'display', 'keypad', 'sensor', 'actuator', 'audio'] as PinFilter[]).map(
                (key) => {
                  const isActive = pinFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPinFilter(key)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                        isActive
                          ? 'border-[#0B4F3A] dark:border-[#34D399] bg-[#0B4F3A] dark:bg-[#10B981] text-white dark:text-[#052219] shadow-2xs'
                          : 'border-[#DDE9E3] dark:border-[#1F3B32] bg-white dark:bg-[#0E1C18] text-[#475569] dark:text-[#CBD5E1] hover:border-[#10B981] dark:hover:border-[#34D399] hover:text-[#0B4F3A] dark:hover:text-[#34D399]'
                      }`}
                    >
                      <span>{t(LABELS.filters[key])}</span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                          isActive
                            ? 'bg-white/15 dark:bg-black/15 text-emerald-100 dark:text-[#052219]'
                            : 'bg-[#F7FAF8] dark:bg-[#142721] text-[#64748B] dark:text-[#94A3B8]'
                        }`}
                      >
                        {filterCounts[key]}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DDE9E3] dark:border-[#1F3B32] bg-[#F7FAF8]/70 dark:bg-[#0A1612] text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                <tr>
                  <th className="px-4 py-2.5">{t(LABELS.colBoard)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.colComponent)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.colCompPin)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.colEspPin)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.colPower)}</th>
                  <th className="px-4 py-2.5">{t(LABELS.colRole)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE9E3]/70 dark:divide-[#1F3B32] bg-white dark:bg-[#0E1C18]">
                {filteredPins.map((pin, idx) => {
                  const is5V = pin.voltage.includes('5V');
                  const isWireless = pin.voltage.toLowerCase().includes('wireless');
                  return (
                    <tr
                      key={`${pin.board}-${pin.componentPin}-${idx}`}
                      className="hover:bg-[#F7FAF8] dark:hover:bg-[#142721]/60"
                    >
                      <td className="whitespace-nowrap px-4 py-2.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                            pin.board === 'main'
                              ? 'bg-[#EBF6F1] dark:bg-[#10B981]/20 text-[#0B4F3A] dark:text-[#34D399]'
                              : 'bg-[#FEF9C3] dark:bg-[#FBBF24]/20 text-[#854D0E] dark:text-[#FDE68A]'
                          }`}
                        >
                          {pin.board === 'main' ? t(LABELS.boardTagMain) : t(LABELS.boardTagAudio)}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-[#0F172A] dark:text-[#ECFDF5]">
                        {t(pin.component)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5">
                        <span className="rounded-md border border-[#DDE9E3] dark:border-[#2E5649] bg-[#F7FAF8] dark:bg-[#142721] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                          {pin.componentPin}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5">
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[11px] font-extrabold ${GROUP_BADGE_COLORS[pin.group]}`}
                        >
                          {pin.espPin}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5">
                        <span
                          className={`inline-flex rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                            is5V
                              ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200'
                              : isWireless
                                ? 'bg-sky-100 dark:bg-sky-500/20 text-sky-900 dark:text-sky-200'
                                : 'bg-emerald-50 dark:bg-emerald-500/20 text-[#0B4F3A] dark:text-emerald-200'
                          }`}
                        >
                          {pin.voltage}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                        {t(pin.protocolOrRole)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ====================================================================
            INTERACTIVE ESP-NOW AUDIO COMMAND SOUNDBOARD (6 REAL MP3 FILES)
           ==================================================================== */}
        <div className="rounded-2xl border border-[#0B4F3A]/20 dark:border-[#2E5649] bg-gradient-to-br from-[#0B4F3A] via-[#0E5942] to-[#083D2D] dark:from-[#091F18] dark:via-[#0F2C22] dark:to-[#071611] p-5 sm:p-6 text-white shadow-md space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-white/10 px-3 py-0.5 font-mono text-[11px] font-bold text-emerald-200">
                <Radio className="h-3.5 w-3.5 text-[#EAB308] dark:text-[#FBBF24]" />
                <span>ESP-NOW → SPIFFS Flash → I2S MAX98357A</span>
              </div>
              <h4 className="mt-2 text-base sm:text-lg font-extrabold tracking-tight">
                {t(LABELS.soundboardTitle)}
              </h4>
              <p className="mt-1 text-xs text-emerald-100/85">{t(LABELS.soundboardSub)}</p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              {/* Synced Global Sound Toggle */}
              <button
                type="button"
                onClick={() => setSoundEnabled(!settings.soundEnabled)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                  settings.soundEnabled
                    ? 'border-emerald-300/40 bg-white/10 text-emerald-100 hover:bg-white/20'
                    : 'border-amber-300/60 bg-amber-500/25 text-amber-100 hover:bg-amber-500/35'
                }`}
              >
                {settings.soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#34D399]" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-[#FBBF24]" />
                )}
                <span>{settings.soundEnabled ? t(LABELS.soundOn) : t(LABELS.soundMuted)}</span>
              </button>

              {playingCmdId !== null && (
                <button
                  type="button"
                  onClick={handleStopAudio}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300/60 bg-rose-500/20 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-rose-500/40"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>{t(LABELS.stopAudio)}</span>
                </button>
              )}
            </div>
          </div>

          {/* Global Muted Notice Banner (Synced with Settings Drawer) */}
          {!settings.soundEnabled && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300/50 bg-amber-500/15 px-4 py-2.5 text-xs text-amber-100">
              <div className="flex items-center gap-2 font-medium">
                <VolumeX className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                <span>{t(LABELS.mutedBanner)}</span>
              </div>
              <button
                type="button"
                onClick={() => setSoundEnabled(true)}
                className="shrink-0 rounded-lg bg-[#FBBF24] px-3 py-1 text-xs font-extrabold text-[#0F172A] transition-colors hover:bg-[#FDE047]"
              >
                {t(LABELS.enableSoundBtn)}
              </button>
            </div>
          )}

          {/* Live ESP-NOW Telemetry Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 font-mono text-xs">
            <span className="text-emerald-200/90">{t(LABELS.espNowPacket)}:</span>
            <code className="font-bold text-[#FEF08A]">
              {!settings.soundEnabled
                ? 'esp_now_send(audioMAC, { muted: true }) // MUTED'
                : playingCmdId !== null
                  ? `esp_now_send(audioMAC, { command: ${playingCmdId} }) // PLAYING`
                  : 'esp_now_send(audioMAC, { command: <1|2|3|4|5|10> }) // IDLE'}
            </code>
          </div>

          {audioError && (
            <div className="rounded-xl border border-amber-300/60 bg-amber-500/20 px-3.5 py-2 text-xs font-medium text-amber-100">
              {audioError}
            </div>
          )}

          {/* 6 Clickable MP3 Soundboard Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {schematics.audioBoard.audioCommands.map((cmd) => {
              const isPlaying = playingCmdId === cmd.commandId;
              const isMuted = !settings.soundEnabled;
              return (
                <button
                  key={cmd.commandId}
                  type="button"
                  disabled={isMuted}
                  onClick={() => void handlePlayAudio(cmd.commandId, cmd.filename)}
                  className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                    isMuted
                      ? 'cursor-not-allowed border-white/10 bg-white/5 text-white/60'
                      : isPlaying
                        ? 'border-[#EAB308] bg-white dark:bg-[#142721] text-[#0F172A] dark:text-[#ECFDF5] shadow-lg ring-2 ring-[#EAB308]/50'
                        : 'border-white/15 bg-white/10 text-white hover:border-[#34D399] hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-black ${
                            isPlaying
                              ? 'bg-[#0B4F3A] dark:bg-[#10B981] text-[#FEF08A] dark:text-[#052219]'
                              : 'bg-[#EAB308] dark:bg-[#FBBF24] text-[#0F172A]'
                          }`}
                        >
                          CMD {cmd.commandId}
                        </span>
                        <span
                          className={`font-mono text-xs font-bold ${
                            isPlaying
                              ? 'text-[#059669] dark:text-[#34D399]'
                              : 'text-emerald-200'
                          }`}
                        >
                          {cmd.filename}
                        </span>
                      </div>
                      <div className="mt-2 text-sm font-extrabold">{t(cmd.label)}</div>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform ${
                        isMuted
                          ? 'bg-white/10 text-white/50'
                          : isPlaying
                            ? 'bg-[#0B4F3A] dark:bg-[#10B981] text-[#EAB308] dark:text-[#052219] scale-105'
                            : 'bg-white/15 text-white group-hover:bg-[#10B981] group-hover:scale-105'
                      }`}
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : isPlaying ? (
                        <Square className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                      )}
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-[11px] leading-relaxed ${
                      isPlaying
                        ? 'text-[#475569] dark:text-[#CBD5E1]'
                        : 'text-emerald-100/80'
                    }`}
                  >
                    {t(cmd.triggerEvent)}
                  </p>

                  {/* Animated Playing Equalizer / Status Bar */}
                  <div
                    className={`mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] font-bold ${
                      isPlaying
                        ? 'border-[#DDE9E3] dark:border-[#2E5649] text-[#0B4F3A] dark:text-[#34D399]'
                        : 'border-white/10 text-emerald-200/90'
                    }`}
                  >
                    <span>
                      {isMuted
                        ? t(LABELS.mutedHint)
                        : isPlaying
                          ? t(LABELS.playingNow)
                          : t(LABELS.clickToPlay)}
                    </span>
                    {isPlaying ? (
                      <span className="inline-flex h-4 items-end gap-0.5" aria-hidden="true">
                        <span className="w-1 animate-bounce rounded-full bg-[#10B981] h-3 [animation-delay:0ms]" />
                        <span className="w-1 animate-bounce rounded-full bg-[#0B4F3A] dark:bg-[#34D399] h-4 [animation-delay:120ms]" />
                        <span className="w-1 animate-bounce rounded-full bg-[#EAB308] dark:bg-[#FBBF24] h-2.5 [animation-delay:240ms]" />
                        <span className="w-1 animate-bounce rounded-full bg-[#10B981] h-3.5 [animation-delay:80ms]" />
                      </span>
                    ) : isMuted ? (
                      <VolumeX className="h-3.5 w-3.5 opacity-60" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5 opacity-80" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

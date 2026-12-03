import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  BellRing,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  KeyRound,
  Layers,
  Lightbulb,
  MapPin,
  Maximize2,
  MessageSquare,
  Monitor,
  Network,
  Radio,
  Recycle,
  Repeat,
  ScanLine,
  Server,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Store,
  Terminal,
  Users,
  Volume2,
  Wrench,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LightboxImage, LocalizedText } from '../types/content';
import { useLanguage } from '../i18n/LanguageContext';
import {
  chapter2Data,
  HardwareTechItem,
  IotLayer,
  TamNode,
} from '../data/chapter2';
import { SectionHeader } from './SectionHeader';

export interface Chapter2SectionProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

const FIGURE_PATHS: Record<string, string> = {
  'fig-2-1': 'assets/pdf/fig-2-1-tam.png',
  'fig-2-2': 'assets/pdf/fig-2-2-esp32.png',
  'fig-2-3': 'assets/pdf/fig-2-3-ir-sensor.png',
  'fig-2-4': 'assets/pdf/fig-2-4-servo.png',
  'fig-2-5': 'assets/pdf/fig-2-5-keypad.png',
  'fig-2-6': 'assets/pdf/fig-2-6-tft-lcd.png',
  'fig-2-7': 'assets/pdf/fig-2-7-i2s-audio.png',
};

const SUB_NAV_ITEMS: { id: string; code: string; label: LocalizedText }[] = [
  { id: 'ch2-community', code: '2.1.1', label: { th: 'ชุมชนบางเคียน', en: 'Community', jp: '地域概況' } },
  { id: 'ch2-theories', code: '2.1.2–3', label: { th: 'เศรษฐกิจหมุนเวียน & เกมฯ', en: 'Circular & Gamification', jp: '循環・報酬' } },
  { id: 'ch2-tam', code: '2.1.4–6', label: { th: 'TAM • IoT • LINE OA', en: 'TAM • IoT • LINE OA', jp: 'TAM・IoT・LINE' } },
  { id: 'ch2-research', code: '2.1.7', label: { th: 'งานวิจัยที่เกี่ยวข้อง', en: 'Research', jp: '先行研究' } },
  { id: 'ch2-hardware', code: '2.2.1–7', label: { th: 'ฮาร์ดแวร์ IoT', en: 'Hardware Stack', jp: 'ハードウェア' } },
  { id: 'ch2-software', code: '2.2.8–11', label: { th: 'คลาวด์ & แดชบอร์ด', en: 'Cloud & Dev Stack', jp: 'クラウド・開発' } },
];

type HardwareCategory = 'all' | 'core' | 'sensing' | 'interface';

const HARDWARE_CATEGORY_MAP: Record<string, Exclude<HardwareCategory, 'all'>> = {
  'tech-iot': 'core',
  'tech-esp32': 'core',
  'tech-ir-sensor': 'sensing',
  'tech-servo': 'sensing',
  'tech-keypad': 'interface',
  'tech-tft': 'interface',
  'tech-i2s-audio': 'interface',
};

const CH2_UI = {
  areaBadge: { th: 'พื้นที่ ~18.91 ตร.กม.', en: '~18.91 km² Area', jp: '面積 約18.91 km²' },
  sourcePrefix: { th: 'ที่มา', en: 'Source', jp: '出典' },
  demoChartTitle: {
    th: 'เปรียบเทียบจำนวนประชากรและครัวเรือนตามระดับพื้นที่',
    en: 'Population & Household Comparison Across Administrative Tiers',
    jp: '行政区分別の人口・世帯数比較',
  },
  demoViewAll: { th: 'ทั้ง 3 ระดับพื้นที่', en: 'All 3 Tiers', jp: '全3区分' },
  demoViewFocus: { th: 'โฟกัสชุมชน (หมู่ 7–10 & หมู่ 9)', en: 'Community Focus (Moo 7–10 & Moo 9)', jp: '地域詳細（第7〜10村・第9村）' },
  populationLabel: { th: 'ประชากร (คน)', en: 'Population', jp: '人口（名）' },
  householdsLabel: { th: 'ครัวเรือน (หลัง)', en: 'Households', jp: '世帯数（世帯）' },
  personsPerHh: { th: 'คน/ครัวเรือน', en: 'persons/hh', jp: '人/世帯' },
  moo9DonutTitle: {
    th: 'สัดส่วนประชากรพื้นที่นำร่อง หมู่ที่ 9',
    en: 'Pilot Area Moo 9 Gender Breakdown',
    jp: '実証エリア第9村 男女別構成',
  },
  moo9Subtitle: {
    th: '250 คน • 94 ครัวเรือน (ซอย 9)',
    en: '250 Residents • 94 Households (Soi 9)',
    jp: '住民250名 • 94世帯（ソイ9）',
  },
  maleLabel: { th: 'ชาย', en: 'Male', jp: '男性' },
  femaleLabel: { th: 'หญิง', en: 'Female', jp: '女性' },
  totalLabel: { th: 'รวม', en: 'Total', jp: '合計' },
  tierShortNames: {
    'bang-krasan': { th: 'ต.บางกระสั้น', en: 'Bang Krasan', jp: 'バーンクラサン' },
    'ban-bang-khian': { th: 'บ้านบางเคียน (ม.7–10)', en: 'Moo 7–10', jp: '第7〜10村' },
    'moo-9': { th: 'หมู่ 9 (ซอย 9)', en: 'Moo 9 Pilot', jp: '第9村(実証)' },
  } as Record<string, LocalizedText>,
  linearModel: { th: 'รูปแบบเดิม: ผลิต → ใช้ → ทิ้ง (Linear)', en: 'Linear Model: Produce → Use → Dispose', jp: '従来型：生産 → 消費 → 廃棄' },
  circularModel: { th: 'เศรษฐกิจหมุนเวียน: คัดแยกต้นทาง → ตู้ Eco-Bottle → รีไซเคิล → Zero Waste', en: 'Circular Model: Source Sort → Eco-Bottle Bin → Recycle → Zero Waste', jp: '循環型：発生源分別 → 回収機 → 再資源化 → Zero Waste' },
  gamificationLoopTitle: {
    th: 'วงจรแรงจูงใจ 4 ขั้นตอนของ Eco-Bottle',
    en: '4-Step Eco-Bottle Gamification Reward Loop',
    jp: 'Eco-Bottle 4ステップ報酬ループ',
  },
  calcTitle: { th: 'ทดลองคำนวณคะแนนและคูปองส่วนลด', en: 'Interactive Point & Coupon Estimator', jp: 'ポイント・クーポン試算スライダー' },
  calcBottles: { th: 'จำนวนขวด PET ที่หยอด', en: 'PET Bottles Deposited', jp: '投入PETボトル本数' },
  calcBottleUnit: { th: 'ขวด', en: 'bottles', jp: '本' },
  calcPoints: { th: 'คะแนนสะสม', en: 'Reward Points', jp: '獲得ポイント' },
  calcCoupons: { th: 'คูปอง QR 5 บาท', en: '5 THB QR Coupons', jp: '5バーツQRクーポン' },
  calcValue: { th: 'มูลค่าส่วนลด', en: 'Discount Value', jp: '割引総額' },
  calcThb: { th: 'บาท', en: 'THB', jp: 'バーツ' },
  calcNextCoupon: { th: 'อีก', en: 'Need', jp: '次のクーポンまであと' },
  calcPtsToNext: { th: 'คะแนนเพื่อรับคูปองใบถัดไป', en: 'pts for next coupon', jp: 'pt' },
  tamInteractiveHint: {
    th: 'คลิกที่แต่ละองค์ประกอบของแผนภาพ TAM เพื่อดูทฤษฎี Davis (1989) และการประยุกต์ใช้ในตู้ Eco-Bottle',
    en: 'Click any TAM node below to inspect Davis (1989) theory and how Eco-Bottle applies it',
    jp: '下のTAM各ノードをクリックすると、Davis (1989) の理論とEco-Bottleへの適用方法を確認できます',
  },
  tamTheoryHeading: { th: 'กรอบทฤษฎี Davis (1989)', en: 'Davis (1989) Theoretical Concept', jp: 'Davis (1989) 理論概要' },
  tamAppliedHeading: { th: 'การประยุกต์ใช้ในระบบ Eco-Bottle', en: 'How Eco-Bottle Applies It', jp: 'Eco-Bottleでの実装・適用' },
  tamPrev: { th: 'ก่อนหน้า', en: 'Prev Node', jp: '前の要素' },
  tamNext: { th: 'ถัดไป', en: 'Next Node', jp: '次の要素' },
  zoomFigure: { th: 'คลิกเพื่อขยายภาพจากรายงาน', en: 'Click to zoom report figure', jp: 'クリックして報告書図版を拡大' },
  figureFallback: { th: 'ภาพประกอบจากรายงานโครงงาน', en: 'Academic Report Figure', jp: '研究報告書 図版' },
  iotStackHint: {
    th: 'คลิกเลือกแต่ละชั้นสถาปัตยกรรมเพื่อดูบทบาทเชิงทฤษฎีและอุปกรณ์จริงในระบบ Eco-Bottle',
    en: 'Click any layer in the 3-tier stack to inspect its theoretical role and Eco-Bottle components',
    jp: '3層アーキテクチャの各層をクリックして、理論上の役割と実機コンポーネントを確認できます',
  },
  iotTheoryLabel: { th: 'บทบาทตามทฤษฎี IoT', en: 'IoT Architecture Role', jp: 'IoT理論上の役割' },
  iotEcoLabel: { th: 'การทำงานในตู้ Eco-Bottle', en: 'Eco-Bottle Implementation', jp: 'Eco-Bottleでの動作' },
  iotComponentsLabel: { th: 'อุปกรณ์ / ซอฟต์แวร์ในชั้นนี้', en: 'Components in This Layer', jp: 'この層の構成要素' },
  lineZeroDownload: { th: 'ไม่ต้องดาวน์โหลดแอปเพิ่ม • สื่อสารสองทาง', en: 'Zero-Download • Two-Way Messaging API', jp: 'アプリ導入不要 • 双方向Messaging API' },
  lineModeResident: { th: 'โหมดชาวบ้าน: ลงทะเบียน • เช็คแต้ม • คูปอง QR', en: 'Resident Mode: Register • Points • QR Coupon', jp: '住民モード：登録・ポイント・QRクーポン' },
  lineModeShop: { th: 'โหมดร้านค้า: กล้องสแกน QR • ตัดสิทธิ์ทันที', en: 'Shop Mode: Camera QR Scan • Instant Redeem', jp: '店舗モード：QRスキャン・即時消込' },
  researchObjective: { th: 'วัตถุประสงค์', en: 'Objective', jp: '目的' },
  researchMethod: { th: 'วิธีดำเนินงาน', en: 'Methodology', jp: '手法' },
  researchTransfer: { th: 'การนำมาประยุกต์ใช้กับ Eco-Bottle', en: 'Direct Design Transfer to Eco-Bottle', jp: 'Eco-Bottle設計への直接応用' },
  hwFilters: [
    { id: 'all' as HardwareCategory, label: { th: 'ทั้งหมด (7)', en: 'All Components (7)', jp: 'すべて (7)' } },
    { id: 'core' as HardwareCategory, label: { th: 'แกนหลัก & MCU (2)', en: 'Core & MCU (2)', jp: '中核・MCU (2)' } },
    { id: 'sensing' as HardwareCategory, label: { th: 'เซนเซอร์ & กลไก (2)', en: 'Sensors & Actuators (2)', jp: 'センサー・駆動 (2)' } },
    { id: 'interface' as HardwareCategory, label: { th: 'หน้าจอ ปุ่มกด & เสียง (3)', en: 'UI, Keypad & Audio (3)', jp: '表示・入力・音声 (3)' } },
  ],
  hwRoleLabel: { th: 'บทบาทในตู้ Eco-Bottle', en: 'Role in Eco-Bottle Bin', jp: '回収機内での役割' },
  hwSpecsLabel: { th: 'คุณสมบัติและพินสำคัญ', en: 'Key Specifications', jp: '主要仕様・ピン構成' },
  hwAntiCheatBadge: { th: 'กลไก Delay กันโกง', en: 'Anti-Cheat Delay', jp: '不正防止遅延制御' },
  cloudFlowSteps: [
    { th: 'ESP32-S3 (HTTPS)', en: 'ESP32-S3 (HTTPS)', jp: 'ESP32-S3 (HTTPS)' },
    { th: 'Google Apps Script (API)', en: 'Google Apps Script (API)', jp: 'Google Apps Script (API)' },
    { th: 'Google Sheets (Cloud DB)', en: 'Google Sheets (Cloud DB)', jp: 'GoogleスプレッドシートDB' },
  ],
  alert150Title: { th: 'แจ้งเตือนตู้เต็มอัตโนมัติที่ 150 ขวด', en: '150-Bottle Automatic Capacity Alert', jp: '満杯150本 自動アラート通知' },
  alert150Sub: { th: 'แจ้งเตือนผู้ดูแลทันทีเมื่อเต็ม และยืนยันซ้ำเมื่อกดรีเซ็ตหน้าตู้', en: 'Instant admin alert at 150/150 bottles + reset confirmation', jp: '150本到達時に即通知＋本体リセット完了通知' },
  adminClickHint: { th: '5 โมดูลหลักของเว็บแอปผู้ดูแลระบบ', en: '5 Core Admin Dashboard Modules', jp: '管理者Webアプリの5大モジュール' },
  devStackAll: { th: 'ทั้งหมด', en: 'All Stack', jp: 'すべて' },
  subNavAria: { th: 'หัวข้อย่อยของบทที่ 2', en: 'Chapter 2 subsections', jp: '第2章のサブセクション' },
  hwFilterAria: { th: 'ตัวกรองกลุ่มอุปกรณ์ฮาร์ดแวร์', en: 'Filter hardware components', jp: 'ハードウェア種別フィルタ' },
  pilotBadge: { th: 'พื้นที่นำร่อง • หมู่ที่ 9', en: 'PILOT SITE • MOO 9', jp: '実証エリア・第9村' },
  tierBadge: { th: 'ระดับพื้นที่', en: 'TIER', jp: '区分' },
  petPlasticTag: { th: 'พลาสติกใช้ครั้งเดียว (PET)', en: 'PET / Single-Use Plastic', jp: '使い捨てプラスチック（PET）' },
  layerTag: { th: 'ชั้นที่', en: 'Layer', jp: '層' },
  studyTag: { th: 'งานวิจัยที่', en: 'STUDY', jp: '先行研究' },
  backboneTag: { th: 'สถาปัตยกรรมหลัก', en: 'ARCHITECTURE BACKBONE', jp: '中核アーキテクチャ' },
  saasBadge: { th: 'คลาวด์ไร้เซิร์ฟเวอร์ (SaaS)', en: 'SaaS Serverless', jp: 'SaaS サーバーレス' },
  alert150Badge: { th: 'แจ้งเตือนเต็ม 150 ขวด', en: '150-Bottle Alert', jp: '満杯150本通知' },
};

function renderAdminIcon(icon: string) {
  switch (icon) {
    case 'BarChart3':
      return <BarChart3 className="h-5 w-5" />;
    case 'Users':
      return <Users className="h-5 w-5" />;
    case 'Activity':
      return <Activity className="h-5 w-5" />;
    case 'ShieldCheck':
      return <ShieldCheck className="h-5 w-5" />;
    case 'FileSpreadsheet':
    default:
      return <FileSpreadsheet className="h-5 w-5" />;
  }
}

function renderHardwareIcon(id: string) {
  switch (id) {
    case 'tech-iot':
      return <Network className="h-5 w-5" />;
    case 'tech-esp32':
      return <Cpu className="h-5 w-5" />;
    case 'tech-ir-sensor':
      return <ScanLine className="h-5 w-5" />;
    case 'tech-servo':
      return <Wrench className="h-5 w-5" />;
    case 'tech-keypad':
      return <KeyRound className="h-5 w-5" />;
    case 'tech-tft':
      return <Monitor className="h-5 w-5" />;
    case 'tech-i2s-audio':
    default:
      return <Volume2 className="h-5 w-5" />;
  }
}

function renderIotLayerIcon(id: IotLayer['id']) {
  if (id === 'perception') return <Radio className="h-5 w-5" />;
  if (id === 'network') return <Network className="h-5 w-5" />;
  return <Cloud className="h-5 w-5" />;
}

interface DemoTooltipPayloadItem {
  name?: string;
  value?: number;
  color?: string;
  payload?: {
    fullName?: string;
    note?: string;
    ratio?: string;
  };
}

interface DemoTooltipProps {
  active?: boolean;
  payload?: DemoTooltipPayloadItem[];
  personsPerHhLabel: string;
}

const DemographicTooltip: React.FC<DemoTooltipProps> = ({
  active,
  payload,
  personsPerHhLabel,
}) => {
  if (!active || !payload || payload.length === 0) return null;
  const meta = payload[0]?.payload;
  return (
    <div className="rounded-xl border border-[#C2D9CE] bg-white/95 p-3 shadow-lg backdrop-blur-xs text-xs">
      <div className="font-extrabold text-[#0F172A]">{meta?.fullName}</div>
      <div className="mt-1.5 space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#475569]">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: entry.color ?? '#0B4F3A' }}
              />
              {entry.name}
            </span>
            <span className="font-mono font-extrabold text-[#0F172A]">
              {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
            </span>
          </div>
        ))}
      </div>
      {meta?.ratio && (
        <div className="mt-2 border-t border-[#DDE9E3] pt-1.5 font-mono text-[11px] font-bold text-[#0B4F3A]">
          ≈ {meta.ratio} {personsPerHhLabel}
        </div>
      )}
      {meta?.note && <p className="mt-1 max-w-[220px] text-[11px] text-[#64748B]">{meta.note}</p>}
    </div>
  );
};

export const Chapter2Section: React.FC<Chapter2SectionProps> = ({ onOpenLightbox }) => {
  const { t } = useLanguage();

  // 2.1.1 Community demographic state
  const [demoView, setDemoView] = useState<'all' | 'focus'>('all');
  const [selectedTierId, setSelectedTierId] = useState<string>('moo-9');

  // 2.1.3 Mini gamification calculator state
  const [simBottles, setSimBottles] = useState<number>(50);

  // 2.1.4 TAM interactive node state
  const [selectedTamId, setSelectedTamId] = useState<TamNode['id']>('pu');

  // 2.1.5 IoT 3-layer stack state
  const [selectedLayerId, setSelectedLayerId] = useState<IotLayer['id']>('perception');

  // 2.2.1–2.2.7 Hardware explorer filter & selection state
  const [hwCategory, setHwCategory] = useState<HardwareCategory>('all');
  const [selectedHwId, setSelectedHwId] = useState<string>('tech-esp32');

  // 2.2.10 Admin module highlight & 2.2.11 Dev stack tab
  const [selectedAdminModId, setSelectedAdminModId] = useState<string>('mod-dataviz');
  const [activeDevStackTab, setActiveDevStackTab] = useState<string>('all');

  // Track broken figure images cleanly per key
  const [failedFigures, setFailedFigures] = useState<Record<string, boolean>>({});

  const markFigureFailed = (key: string) => {
    setFailedFigures((prev) => ({ ...prev, [key]: true }));
  };

  // Recharts bar chart dataset
  const demographicBarData = useMemo(() => {
    const tiers =
      demoView === 'all'
        ? chapter2Data.communityProfile.tiers
        : chapter2Data.communityProfile.tiers.filter((tier) => tier.id !== 'bang-krasan');

    return tiers.map((tier) => ({
      id: tier.id,
      shortName: t(CH2_UI.tierShortNames[tier.id] ?? tier.areaName),
      fullName: t(tier.areaName),
      population: tier.population,
      households: tier.households,
      ratio: (tier.population / tier.households).toFixed(2),
      note: t(tier.extraNote),
    }));
  }, [demoView, t]);

  // Recharts donut dataset for Pilot Area Moo 9
  const moo9GenderData = useMemo(
    () => [
      {
        name: t(CH2_UI.maleLabel),
        value: chapter2Data.communityProfile.moo9Gender.male,
        pct: '42.8%',
        color: '#0B4F3A',
      },
      {
        name: t(CH2_UI.femaleLabel),
        value: chapter2Data.communityProfile.moo9Gender.female,
        pct: '57.2%',
        color: '#10B981',
      },
    ],
    [t]
  );

  // Gamification calculator derived metrics
  const calcPoints = simBottles * 2;
  const calcCoupons = Math.floor(calcPoints / 100);
  const calcValueThb = calcCoupons * 5;
  const calcRemainder = calcPoints % 100;
  const calcPtsNeeded = calcRemainder === 0 ? 100 : 100 - calcRemainder;

  // TAM active node + stepper index
  const activeTamIndex = useMemo(
    () => Math.max(0, chapter2Data.tamModel.nodes.findIndex((n) => n.id === selectedTamId)),
    [selectedTamId]
  );
  const activeTamNode = chapter2Data.tamModel.nodes[activeTamIndex] ?? chapter2Data.tamModel.nodes[0];

  const activeIotLayer = useMemo(
    () =>
      chapter2Data.iotArchitecture.layers.find((l) => l.id === selectedLayerId) ??
      chapter2Data.iotArchitecture.layers[0],
    [selectedLayerId]
  );

  const filteredHardware = useMemo(() => {
    if (hwCategory === 'all') return chapter2Data.hardwareTech;
    return chapter2Data.hardwareTech.filter((item) => HARDWARE_CATEGORY_MAP[item.id] === hwCategory);
  }, [hwCategory]);

  const filteredDevCategories = useMemo(() => {
    if (activeDevStackTab === 'all') return chapter2Data.softwareTech.devStack.categories;
    return chapter2Data.softwareTech.devStack.categories.filter((c) => c.id === activeDevStackTab);
  }, [activeDevStackTab]);

  const handleOpenFigure = (figureKey: string, figureNo: LocalizedText | undefined, caption: LocalizedText) => {
    const src = FIGURE_PATHS[figureKey];
    if (!src) return;
    onOpenLightbox({
      src,
      figureNo: figureNo ? t(figureNo) : figureKey.toUpperCase(),
      caption,
    });
  };

  const renderTamNodeButton = (node: TamNode, tone: 'primary' | 'accent' | 'amber' | 'line') => {
    const isSelected = node.id === selectedTamId;
    const toneClasses =
      tone === 'primary'
        ? isSelected
          ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white shadow-md ring-4 ring-[#0B4F3A]/15'
          : 'border-[#C2D9CE] bg-[#EBF6F1]/70 text-[#0B4F3A] hover:border-[#0B4F3A] hover:bg-[#EBF6F1]'
        : tone === 'accent'
          ? isSelected
            ? 'border-[#059669] bg-[#059669] text-white shadow-md ring-4 ring-[#10B981]/20'
            : 'border-emerald-200 bg-emerald-50/80 text-emerald-900 hover:border-[#10B981]'
          : tone === 'amber'
            ? isSelected
              ? 'border-[#B45309] bg-[#EAB308] text-[#0F172A] shadow-md ring-4 ring-[#EAB308]/25'
              : 'border-[#FDE047] bg-[#FEF9C3]/75 text-[#854D0E] hover:border-[#EAB308]'
            : isSelected
              ? 'border-[#057A34] bg-[#06C755] text-white shadow-md ring-4 ring-[#06C755]/20'
              : 'border-[#9AE6B4] bg-[#E8FAEE]/80 text-[#057A34] hover:border-[#06C755]';

    return (
      <button
        type="button"
        onClick={() => setSelectedTamId(node.id)}
        aria-pressed={isSelected}
        className={`w-full rounded-xl border-2 px-3.5 py-3 text-left transition-all cursor-pointer ${toneClasses}`}
      >
        <div
          className={`font-mono text-[10px] font-extrabold uppercase tracking-wider ${
            isSelected
              ? tone === 'amber'
                ? 'text-[#0F172A]/75'
                : 'text-white/80'
              : 'opacity-75'
          }`}
        >
          {node.englishCode}
        </div>
        <div className="mt-1 text-xs sm:text-[13px] font-extrabold leading-snug">
          {t(node.title)}
        </div>
      </button>
    );
  };

  const tamPu = chapter2Data.tamModel.nodes[0];
  const tamPeu = chapter2Data.tamModel.nodes[1];
  const tamAttitude = chapter2Data.tamModel.nodes[2];
  const tamIntention = chapter2Data.tamModel.nodes[3];
  const tamActual = chapter2Data.tamModel.nodes[4];

  return (
    <section id="chapter-2" data-section-anchor className="scroll-mt-24 space-y-14">
      <div>
        <SectionHeader
          id="chapter-2"
          numberBadge="02"
          chapterLabel={{ th: 'บทที่ 2', en: 'Chapter 2', jp: '第2章' }}
          title={chapter2Data.title}
          subtitle={chapter2Data.subtitle}
          accent="emerald"
        />

        {/* Quick Chapter 2 Sub-navigation */}
        <nav
          aria-label={t(CH2_UI.subNavAria)}
          className="no-print -mt-3 flex flex-wrap items-center gap-2"
        >
          {SUB_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE9E3] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] shadow-2xs transition-colors hover:border-[#0B4F3A] hover:bg-[#EBF6F1] hover:text-[#0B4F3A]"
            >
              <span className="font-mono text-[11px] font-bold text-[#10B981]">{item.code}</span>
              <span>{t(item.label)}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* ====================================================================
          2.1.1 BANG KHIAN COMMUNITY PROFILE & DEMOGRAPHIC RECHARTS
         ==================================================================== */}
      <div id="ch2-community" data-section-anchor className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
            {chapter2Data.communityProfile.code}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
            {t(chapter2Data.communityProfile.title)}
          </h3>
        </div>

        {/* Community Context Summary Card */}
        <div className="eco-card p-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2D9CE] bg-[#EBF6F1] px-3 py-1 text-xs font-bold text-[#0B4F3A]">
              <MapPin className="h-3.5 w-3.5" />
              {t(CH2_UI.areaBadge)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE9E3] bg-[#F7FAF8] px-3 py-1 text-xs font-semibold text-[#475569]">
              <Users className="h-3.5 w-3.5 text-[#10B981]" />
              {t(chapter2Data.communityProfile.registryDate)}
            </span>
            <span className="inline-flex items-center rounded-full border border-[#DDE9E3] bg-white px-3 py-1 text-xs font-semibold text-[#64748B]">
              {t(CH2_UI.sourcePrefix)}: {t(chapter2Data.communityProfile.citation)}
            </span>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#334155]">
            {t(chapter2Data.communityProfile.summary)}
          </p>
        </div>

        {/* Interactive Recharts Row: 3-Tier BarChart + Moo 9 Gender Donut */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 8 cols: 3-Tier Population & Households BarChart */}
          <div className="eco-card lg:col-span-8 p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
              <div>
                <h4 className="text-base font-extrabold text-[#0F172A]">
                  {t(CH2_UI.demoChartTitle)}
                </h4>
                <p className="text-xs text-[#64748B]">
                  {t(chapter2Data.communityProfile.registryDate)}
                </p>
              </div>
              <div className="no-print inline-flex rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] p-1">
                <button
                  type="button"
                  onClick={() => setDemoView('all')}
                  aria-pressed={demoView === 'all'}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    demoView === 'all'
                      ? 'bg-[#0B4F3A] text-white shadow-2xs'
                      : 'text-[#475569] hover:text-[#0B4F3A]'
                  }`}
                >
                  {t(CH2_UI.demoViewAll)}
                </button>
                <button
                  type="button"
                  onClick={() => setDemoView('focus')}
                  aria-pressed={demoView === 'focus'}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    demoView === 'focus'
                      ? 'bg-[#0B4F3A] text-white shadow-2xs'
                      : 'text-[#475569] hover:text-[#0B4F3A]'
                  }`}
                >
                  {t(CH2_UI.demoViewFocus)}
                </button>
              </div>
            </div>

            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={demographicBarData}
                  margin={{ top: 10, right: 16, left: 4, bottom: 8 }}
                  barGap={8}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2ECE7" vertical={false} />
                  <XAxis
                    dataKey="shortName"
                    tick={{ fill: '#334155', fontSize: 12, fontWeight: 600 }}
                    axisLine={{ stroke: '#C2D9CE' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : String(v))}
                  />
                  <Tooltip
                    content={
                      <DemographicTooltip personsPerHhLabel={t(CH2_UI.personsPerHh)} />
                    }
                    cursor={{ fill: '#EBF6F1', opacity: 0.6 }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                  />
                  <Bar
                    dataKey="population"
                    name={t(CH2_UI.populationLabel)}
                    fill="#0B4F3A"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={52}
                  />
                  <Bar
                    dataKey="households"
                    name={t(CH2_UI.householdsLabel)}
                    fill="#10B981"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={52}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right 4 cols: Pilot Site Moo 9 Gender Donut */}
          <div className="eco-card lg:col-span-4 flex flex-col justify-between p-5 sm:p-6">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#FDE047] bg-[#FEF9C3] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#854D0E]">
                {t(CH2_UI.pilotBadge)}
              </span>
              <h4 className="mt-2 text-base font-extrabold text-[#0F172A]">
                {t(CH2_UI.moo9DonutTitle)}
              </h4>
              <p className="text-xs text-[#64748B]">{t(CH2_UI.moo9Subtitle)}</p>
            </div>

            <div className="relative my-2 h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={moo9GenderData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={82}
                    paddingAngle={4}
                    strokeWidth={0}
                  >
                    {moo9GenderData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [
                      typeof val === 'number' ? val.toLocaleString() : String(val ?? ''),
                      '',
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center KPI Overlay */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-2xl font-extrabold text-[#0B4F3A]">250</span>
                <span className="text-[11px] font-bold text-[#64748B]">
                  {t(CH2_UI.totalLabel)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {moo9GenderData.map((g) => (
                <div
                  key={g.name}
                  className="rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] px-3 py-2 text-center"
                >
                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#334155]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: g.color }}
                    />
                    {g.name}
                  </div>
                  <div className="mt-0.5 font-mono text-base font-extrabold text-[#0F172A]">
                    {g.value}{' '}
                    <span className="text-[11px] font-semibold text-[#64748B]">({g.pct})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Interactive Demographic Tier Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {chapter2Data.communityProfile.tiers.map((tier, idx) => {
            const isSelected = selectedTierId === tier.id;
            const ratio = (tier.population / tier.households).toFixed(2);
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTierId(tier.id)}
                aria-pressed={isSelected}
                className={`eco-card p-5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#0B4F3A] ring-2 ring-[#0B4F3A]/15 bg-[#FCFDFC]'
                    : 'hover:border-[#C2D9CE]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
                      idx === 2
                        ? 'bg-[#FEF9C3] text-[#854D0E]'
                        : 'bg-[#EBF6F1] text-[#0B4F3A]'
                    }`}
                  >
                    {t(CH2_UI.tierBadge)} 0{idx + 1}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                    ≈ {ratio} {t(CH2_UI.personsPerHh)}
                  </span>
                </div>
                <div className="mt-2.5 text-sm font-extrabold text-[#0F172A] leading-snug">
                  {t(tier.areaName)}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 border-y border-[#DDE9E3]/70 py-2.5">
                  <div>
                    <div className="text-[11px] font-semibold text-[#64748B]">
                      {t(CH2_UI.populationLabel)}
                    </div>
                    <div className="font-mono text-xl font-extrabold text-[#0B4F3A]">
                      {tier.population.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-[#64748B]">
                      {t(CH2_UI.householdsLabel)}
                    </div>
                    <div className="font-mono text-xl font-extrabold text-[#059669]">
                      {tier.households.toLocaleString()}
                    </div>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                  {t(tier.extraNote)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          2.1.2 CIRCULAR ECONOMY & 2.1.3 GAMIFICATION REWARD LOOP
         ==================================================================== */}
      <div id="ch2-theories" data-section-anchor className="scroll-mt-24 space-y-6">
        {/* 2.1.2 Circular Economy */}
        <div className="eco-card p-6 sm:p-7 space-y-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  {chapter2Data.circularEconomy.code}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                  {t(chapter2Data.circularEconomy.title)}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {t(chapter2Data.circularEconomy.summary)}
              </p>
            </div>

            {/* 3.03M Tons/Year Highlight Callout */}
            <div className="shrink-0 rounded-2xl border border-[#C2D9CE] bg-gradient-to-br from-[#0B4F3A] to-[#0E6248] px-5 py-4 text-white shadow-sm">
              <div className="flex items-center gap-2 text-emerald-200 text-xs font-bold">
                <Recycle className="h-4 w-4" />
                <span>{t(CH2_UI.petPlasticTag)}</span>
              </div>
              <div className="mt-1 font-mono text-2xl font-extrabold tracking-tight">
                {t(chapter2Data.circularEconomy.keyMetric.value)}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-emerald-100">
                {t(chapter2Data.circularEconomy.keyMetric.share)}
              </div>
            </div>
          </div>

          {/* Linear -> Circular Shift Banner */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600 line-through decoration-rose-400">
              {t(CH2_UI.linearModel)}
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-[#9AE6B4] bg-[#E8FAEE] px-4 py-3 text-xs font-extrabold text-[#0B4F3A]">
              <Repeat className="h-4 w-4 shrink-0 text-[#06C755]" />
              <span>{t(CH2_UI.circularModel)}</span>
            </div>
          </div>

          {/* 3 Circular Economy Pillars */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {chapter2Data.circularEconomy.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B4F3A] font-mono text-xs font-extrabold text-white">
                    0{idx + 1}
                  </span>
                  <h4 className="text-sm font-extrabold text-[#0F172A]">{t(pillar.title)}</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">{t(pillar.detail)}</p>
              </div>
            ))}
          </div>

          <div className="text-[11px] font-medium text-[#64748B]">
            {t(CH2_UI.sourcePrefix)}: {chapter2Data.circularEconomy.citations}
          </div>
        </div>

        {/* 2.1.3 Motivation Theory & Gamification */}
        <div className="eco-card p-6 sm:p-7 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-[#EAB308] px-2.5 py-1 font-mono text-xs font-extrabold text-[#0F172A]">
                {chapter2Data.gamification.code}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                {t(chapter2Data.gamification.title)}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              {t(chapter2Data.gamification.summary)}
            </p>
          </div>

          {/* 4-Step Gamification Loop */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B4F3A]">
              <Sparkles className="h-4 w-4 text-[#EAB308]" />
              <span>{t(CH2_UI.gamificationLoopTitle)}</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {chapter2Data.gamification.loopSteps.map((step, idx) => (
                <div
                  key={step.step}
                  className="relative rounded-2xl border border-[#DDE9E3] bg-gradient-to-b from-white to-[#F7FAF8] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B4F3A] font-mono text-xs font-extrabold text-white">
                      {step.step}
                    </span>
                    {idx < 3 ? (
                      <ArrowRight className="hidden lg:block h-4 w-4 text-[#10B981]" />
                    ) : (
                      <Repeat className="hidden lg:block h-4 w-4 text-[#EAB308]" />
                    )}
                  </div>
                  <div className="mt-3 text-sm font-extrabold text-[#0F172A] leading-snug">
                    {t(step.label)}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">{t(step.detail)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mini Interactive Gamification Reward Estimator */}
          <div className="no-print rounded-2xl border border-[#C2D9CE] bg-[#EBF6F1]/65 p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ch2-bottle-slider"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B4F3A]"
                  >
                    <Sliders className="h-3.5 w-3.5" />
                    {t(CH2_UI.calcTitle)}
                  </label>
                  <span className="font-mono text-sm font-extrabold text-[#0B4F3A]">
                    {simBottles} {t(CH2_UI.calcBottleUnit)}
                  </span>
                </div>
                <input
                  id="ch2-bottle-slider"
                  type="range"
                  min={1}
                  max={200}
                  value={simBottles}
                  onChange={(e) => setSimBottles(Number(e.target.value))}
                  className="w-full accent-[#0B4F3A] cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] text-[#475569]">
                  <span>{t(CH2_UI.calcBottles)}: 1 – 200</span>
                  <span>
                    {t(CH2_UI.calcNextCoupon)}{' '}
                    <strong className="font-mono text-[#0B4F3A]">{calcPtsNeeded}</strong>{' '}
                    {t(CH2_UI.calcPtsToNext)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 lg:w-[390px]">
                <div className="rounded-xl border border-white bg-white px-3 py-2.5 text-center shadow-2xs">
                  <div className="text-[10px] font-bold text-[#64748B]">{t(CH2_UI.calcPoints)}</div>
                  <div className="mt-0.5 font-mono text-lg font-extrabold text-[#0B4F3A]">
                    +{calcPoints}
                  </div>
                </div>
                <div className="rounded-xl border border-white bg-white px-3 py-2.5 text-center shadow-2xs">
                  <div className="text-[10px] font-bold text-[#64748B]">{t(CH2_UI.calcCoupons)}</div>
                  <div className="mt-0.5 font-mono text-lg font-extrabold text-[#06C755]">
                    {calcCoupons}
                  </div>
                </div>
                <div className="rounded-xl border border-[#FDE047] bg-[#FEF9C3]/80 px-3 py-2.5 text-center shadow-2xs">
                  <div className="text-[10px] font-bold text-[#854D0E]">{t(CH2_UI.calcValue)}</div>
                  <div className="mt-0.5 font-mono text-lg font-extrabold text-[#854D0E]">
                    {calcValueThb} <span className="text-[11px]">{t(CH2_UI.calcThb)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-[11px] font-medium text-[#64748B]">
            {t(CH2_UI.sourcePrefix)}: {chapter2Data.gamification.citations}
          </div>
        </div>
      </div>

      {/* ====================================================================
          2.1.4 INTERACTIVE TAM + 2.1.5 IoT 3-LAYER + 2.1.6 LINE OA
         ==================================================================== */}
      <div id="ch2-tam" data-section-anchor className="scroll-mt-24 space-y-6">
        {/* 2.1.4 TAM Interactive Model */}
        <div className="eco-card p-6 sm:p-7 space-y-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  {chapter2Data.tamModel.code}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                  {t(chapter2Data.tamModel.title)}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {t(chapter2Data.tamModel.summary)}
              </p>
            </div>
          </div>

          {/* Interactive 5-Node Flow Diagram */}
          <div className="rounded-2xl border border-[#DDE9E3] bg-[#F7FAF8] p-4 sm:p-5">
            <p className="mb-4 text-xs font-bold text-[#0B4F3A]">
              {t(CH2_UI.tamInteractiveHint)}
            </p>

            {/* Desktop Horizontal Flow / Mobile Vertical Flow */}
            <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1.25fr_auto_1fr_auto_1fr_auto_1fr]">
              {/* Column 1: PU & PEU stacked with PEU -> PU relation */}
              <div className="space-y-2.5">
                {renderTamNodeButton(tamPu, 'primary')}
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono font-bold text-[#059669]">
                  <span>↑ PEU → PU</span>
                </div>
                {renderTamNodeButton(tamPeu, 'accent')}
              </div>

              <div className="flex items-center justify-center text-[#10B981]">
                <ArrowRight className="hidden lg:block h-5 w-5" />
                <ArrowDown className="lg:hidden h-5 w-5" />
              </div>

              {/* Column 2: Attitude */}
              <div>{renderTamNodeButton(tamAttitude, 'amber')}</div>

              <div className="flex items-center justify-center text-[#10B981]">
                <ArrowRight className="hidden lg:block h-5 w-5" />
                <ArrowDown className="lg:hidden h-5 w-5" />
              </div>

              {/* Column 3: Behavioral Intention */}
              <div>{renderTamNodeButton(tamIntention, 'accent')}</div>

              <div className="flex items-center justify-center text-[#10B981]">
                <ArrowRight className="hidden lg:block h-5 w-5" />
                <ArrowDown className="lg:hidden h-5 w-5" />
              </div>

              {/* Column 4: Actual Usage */}
              <div>{renderTamNodeButton(tamActual, 'line')}</div>
            </div>
          </div>

          {/* Selected TAM Node Inspector + Figure 2.1 Thumbnail */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Inspector (8 cols) */}
            <div
              key={activeTamNode.id}
              className="animate-eco-fade-up lg:col-span-8 flex flex-col justify-between rounded-2xl border border-[#C2D9CE] bg-white p-5 shadow-2xs"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE9E3] pb-3">
                  <div>
                    <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#10B981]">
                      {activeTamNode.englishCode}
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                      {t(activeTamNode.title)}
                    </h4>
                  </div>

                  <div className="no-print flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const prevIdx =
                          (activeTamIndex - 1 + chapter2Data.tamModel.nodes.length) %
                          chapter2Data.tamModel.nodes.length;
                        setSelectedTamId(chapter2Data.tamModel.nodes[prevIdx].id);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#DDE9E3] bg-[#F7FAF8] px-2.5 py-1.5 text-xs font-bold text-[#334155] hover:border-[#0B4F3A] hover:text-[#0B4F3A] cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{t(CH2_UI.tamPrev)}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx =
                          (activeTamIndex + 1) % chapter2Data.tamModel.nodes.length;
                        setSelectedTamId(chapter2Data.tamModel.nodes[nextIdx].id);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#DDE9E3] bg-[#F7FAF8] px-2.5 py-1.5 text-xs font-bold text-[#334155] hover:border-[#0B4F3A] hover:text-[#0B4F3A] cursor-pointer"
                    >
                      <span className="hidden sm:inline">{t(CH2_UI.tamNext)}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#334155]">
                      <BookOpen className="h-4 w-4 text-[#0B4F3A]" />
                      <span>{t(CH2_UI.tamTheoryHeading)}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {t(activeTamNode.theorySummary)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#B5F0C8] bg-[#E8FAEE]/70 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B4F3A]">
                      <Lightbulb className="h-4 w-4 text-[#06C755]" />
                      <span>{t(CH2_UI.tamAppliedHeading)}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#0F172A]">
                      {t(activeTamNode.ecoBottleApplication)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-[11px] font-medium text-[#64748B]">
                {t(CH2_UI.sourcePrefix)}: {chapter2Data.tamModel.citations}
              </div>
            </div>

            {/* Report Figure 2.1 Thumbnail (4 cols) */}
            <div className="lg:col-span-4 rounded-2xl border border-[#DDE9E3] bg-white p-3.5 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0B4F3A] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {t(chapter2Data.tamModel.figureNo)}
                  </span>
                  <span className="text-[11px] font-semibold text-[#64748B]">Davis (1989)</span>
                </div>

                {!failedFigures['fig-2-1'] ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenFigure(
                        'fig-2-1',
                        chapter2Data.tamModel.figureNo,
                        chapter2Data.tamModel.figureCaption
                      )
                    }
                    className="group relative block w-full overflow-hidden rounded-xl border border-[#DDE9E3] bg-white p-2 cursor-pointer"
                  >
                    <img
                      src={FIGURE_PATHS['fig-2-1']}
                      alt={t(chapter2Data.tamModel.figureCaption)}
                      onError={() => markFigureFailed('fig-2-1')}
                      className="aspect-[16/10] w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="no-print absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-semibold text-white group-hover:bg-[#0B4F3A]">
                      <Maximize2 className="h-3 w-3" />
                      <span>{t(CH2_UI.zoomFigure)}</span>
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-xl border border-dashed border-[#C2D9CE] bg-[#F7FAF8] p-4 text-center">
                    <Layers className="h-7 w-7 text-[#0B4F3A]" />
                    <span className="mt-1.5 text-xs font-bold text-[#0B4F3A]">
                      {t(chapter2Data.tamModel.figureNo)} — {t(CH2_UI.figureFallback)}
                    </span>
                  </div>
                )}
              </div>

              <p className="mt-2.5 text-[11px] leading-relaxed text-[#475569]">
                {t(chapter2Data.tamModel.figureCaption)}
              </p>
            </div>
          </div>
        </div>

        {/* 2.1.5 IoT 3-Layer Architecture + 2.1.6 LINE OA Two-Way Zero-Download */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 2.1.5 IoT 3-Layer Stack (7 cols) */}
          <div className="eco-card lg:col-span-7 p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                {chapter2Data.iotArchitecture.code}
              </span>
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                {t(chapter2Data.iotArchitecture.title)}
              </h3>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">
              {t(chapter2Data.iotArchitecture.summary)}
            </p>
            <p className="text-[11px] font-bold text-[#0B4F3A]">{t(CH2_UI.iotStackHint)}</p>

            {/* Visual 3-Tier Interactive Stack (Top: Application -> Middle: Network -> Bottom: Perception) */}
            <div className="space-y-2.5">
              {[...chapter2Data.iotArchitecture.layers].reverse().map((layer) => {
                const isActive = layer.id === activeIotLayer.id;
                const badgeTone =
                  layer.layerNumber === 3
                    ? 'bg-[#06C755] text-white'
                    : layer.layerNumber === 2
                      ? 'bg-[#10B981] text-white'
                      : 'bg-[#0B4F3A] text-white';

                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    aria-pressed={isActive}
                    className={`w-full rounded-xl border-2 p-4 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#0B4F3A] bg-[#EBF6F1]/75 shadow-sm'
                        : 'border-[#DDE9E3] bg-white hover:border-[#C2D9CE] hover:bg-[#F7FAF8]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${badgeTone}`}
                        >
                          {renderIotLayerIcon(layer.id)}
                        </span>
                        <div>
                          <span className="font-mono text-[10px] font-extrabold uppercase text-[#64748B]">
                            {t(CH2_UI.layerTag)} 0{layer.layerNumber} • {layer.englishName}
                          </span>
                          <div className="text-sm font-extrabold text-[#0F172A]">
                            {t(layer.name)}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {layer.components.slice(0, 2).map((comp) => (
                          <span
                            key={comp}
                            className="rounded-md border border-[#DDE9E3] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#334155]"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {isActive && (
                      <div className="animate-eco-fade-up mt-3.5 grid grid-cols-1 gap-3 border-t border-[#C2D9CE] pt-3.5 sm:grid-cols-2">
                        <div>
                          <div className="text-[11px] font-extrabold text-[#64748B]">
                            {t(CH2_UI.iotTheoryLabel)}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                            {t(layer.theoryRole)}
                          </p>
                        </div>
                        <div>
                          <div className="text-[11px] font-extrabold text-[#0B4F3A]">
                            {t(CH2_UI.iotEcoLabel)}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#0F172A]">
                            {t(layer.ecoBottleRole)}
                          </p>
                        </div>
                        <div className="sm:col-span-2">
                          <div className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#64748B]">
                            {t(CH2_UI.iotComponentsLabel)}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {layer.components.map((comp) => (
                              <span
                                key={comp}
                                className="rounded-full bg-[#0B4F3A] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white"
                              >
                                {comp}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2.1.6 LINE OA Two-Way Zero-Download Callout (5 cols) */}
          <div className="eco-card lg:col-span-5 flex flex-col justify-between border-[#9AE6B4] bg-gradient-to-b from-[#E8FAEE]/75 via-white to-white p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-[#06C755] px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                  {chapter2Data.lineOaTheory.code}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#9AE6B4] bg-[#E8FAEE] px-2.5 py-0.5 text-[11px] font-bold text-[#057A34]">
                  <Smartphone className="h-3.5 w-3.5" />
                  {t(CH2_UI.lineZeroDownload)}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-extrabold text-[#0F172A]">
                {t(chapter2Data.lineOaTheory.title)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {t(chapter2Data.lineOaTheory.summary)}
              </p>

              <ul className="mt-5 space-y-2.5">
                {chapter2Data.lineOaTheory.benefits.map((benefit, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl border border-[#D4F3DF] bg-white p-3 text-xs font-semibold text-[#0F172A]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06C755]" />
                    <span className="leading-snug">{t(benefit)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[#D4F3DF] pt-4">
              <div className="flex items-center gap-2 rounded-xl bg-[#0B4F3A] px-3.5 py-2.5 text-xs font-bold text-white">
                <MessageSquare className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{t(CH2_UI.lineModeResident)}</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-[#FEF9C3] border border-[#FDE047] px-3.5 py-2.5 text-xs font-bold text-[#854D0E]">
                <Store className="h-4 w-4 shrink-0" />
                <span>{t(CH2_UI.lineModeShop)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          2.1.7 RELATED RESEARCH (3 COMPARATIVE CARDS)
         ==================================================================== */}
      <div id="ch2-research" data-section-anchor className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
            {chapter2Data.relatedResearch.code}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
            {t(chapter2Data.relatedResearch.title)}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {chapter2Data.relatedResearch.studies.map((study, idx) => (
            <article
              key={study.id}
              className="eco-card eco-card-interactive flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EBF6F1] px-2.5 py-1 font-mono text-[11px] font-extrabold text-[#0B4F3A]">
                    {t(CH2_UI.studyTag)} 0{idx + 1}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#64748B]">{study.year}</span>
                </div>

                <h4 className="mt-3 text-base font-extrabold text-[#0F172A] leading-snug">
                  {t(study.topic)}
                </h4>
                <div className="mt-1 text-xs font-bold text-[#0B4F3A]">{t(study.authors)}</div>

                {/* Quantitative Outcome KPIs */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {study.keyMetrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className={`rounded-xl border p-3 text-center ${
                        mIdx === 0
                          ? 'border-[#C2D9CE] bg-[#EBF6F1]/80'
                          : 'border-[#FDE047] bg-[#FEF9C3]/70'
                      }`}
                    >
                      <div
                        className={`font-mono text-lg font-extrabold ${
                          mIdx === 0 ? 'text-[#0B4F3A]' : 'text-[#854D0E]'
                        }`}
                      >
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[11px] font-semibold text-[#334155] leading-tight">
                        {t(metric.label)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#475569]">
                  <div>
                    <span className="font-extrabold text-[#0F172A]">
                      {t(CH2_UI.researchObjective)}:{' '}
                    </span>
                    {t(study.objective)}
                  </div>
                  <div>
                    <span className="font-extrabold text-[#0F172A]">
                      {t(CH2_UI.researchMethod)}:{' '}
                    </span>
                    {t(study.method)}
                  </div>
                </div>
              </div>

              {/* Direct Design Transfer Callout */}
              <div className="mt-5 rounded-xl border border-[#B5F0C8] bg-[#E8FAEE]/75 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#057A34]">
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span>{t(CH2_UI.researchTransfer)}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#0F172A]">
                  {t(study.applicationToProject)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* ====================================================================
          2.2.1 – 2.2.7 INTERACTIVE HARDWARE & IoT TECH EXPLORER
         ==================================================================== */}
      <div id="ch2-hardware" data-section-anchor className="scroll-mt-24 space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                {chapter2Data.technologiesHeader.code}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
                {t(chapter2Data.technologiesHeader.title)}
              </h3>
            </div>
          </div>

          {/* Hardware Category Filter Pills */}
          <div className="no-print flex flex-wrap items-center gap-2" role="group" aria-label={t(CH2_UI.hwFilterAria)}>
            {CH2_UI.hwFilters.map((f) => {
              const isSelected = hwCategory === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setHwCategory(f.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white shadow-xs'
                      : 'border-[#DDE9E3] bg-white text-[#475569] hover:border-[#0B4F3A] hover:bg-[#EBF6F1] hover:text-[#0B4F3A]'
                  }`}
                >
                  {t(f.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7 Hardware Component Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredHardware.map((item: HardwareTechItem) => {
            const isSelected = selectedHwId === item.id;
            const figSrc = item.figureKey ? FIGURE_PATHS[item.figureKey] : undefined;
            const hasImage = Boolean(item.figureKey && figSrc && !failedFigures[item.figureKey]);

            return (
              <article
                key={item.id}
                onClick={() => setSelectedHwId(item.id)}
                className={`eco-card eco-card-interactive flex flex-col justify-between overflow-hidden transition-all cursor-pointer ${
                  isSelected ? 'border-[#0B4F3A] ring-2 ring-[#0B4F3A]/15' : ''
                }`}
              >
                <div>
                  {/* Report Figure Image Header (or Clean Technical Header for 2.2.1 IoT) */}
                  {item.figureKey ? (
                    <div className="relative border-b border-[#DDE9E3] bg-[#F7FAF8] p-3">
                      {hasImage && figSrc ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenFigure(item.figureKey!, item.figureNo, {
                              th: `${t(item.name)} (${item.englishLabel}) — ที่มา: ${item.sourceCitation}`,
                              en: `${t(item.name)} (${item.englishLabel}) — Source: ${item.sourceCitation}`,
                              jp: `${t(item.name)}（${item.englishLabel}）— 出典：${item.sourceCitation}`,
                            });
                          }}
                          className="group relative block w-full overflow-hidden rounded-xl bg-white p-2 cursor-pointer"
                        >
                          <img
                            src={figSrc}
                            alt={t(item.name)}
                            onError={() => markFigureFailed(item.figureKey!)}
                            className="h-44 w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                          <span className="no-print absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-semibold text-white group-hover:bg-[#0B4F3A]">
                            <Maximize2 className="h-3 w-3" />
                            <span>{item.figureNo ? t(item.figureNo) : ''}</span>
                          </span>
                        </button>
                      ) : (
                        <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-[#C2D9CE] bg-white p-4 text-center">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF6F1] text-[#0B4F3A]">
                            {renderHardwareIcon(item.id)}
                          </span>
                          <span className="mt-2 font-mono text-xs font-bold text-[#0B4F3A]">
                            {item.figureNo ? t(item.figureNo) : item.code} • {item.englishLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex h-28 items-center justify-between border-b border-[#DDE9E3] bg-gradient-to-br from-[#0B4F3A] to-[#0F6E50] px-5 text-white">
                      <div>
                        <span className="font-mono text-[11px] font-bold text-emerald-200">
                          {item.code} • {t(CH2_UI.backboneTag)}
                        </span>
                        <div className="mt-1 text-base font-extrabold">{item.englishLabel}</div>
                      </div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                        {renderHardwareIcon(item.id)}
                      </span>
                    </div>
                  )}

                  {/* Body Content */}
                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#0B4F3A] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                          {item.code}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                          {item.englishLabel}
                        </span>
                      </div>
                      {item.id === 'tech-servo' && (
                        <span className="rounded-full bg-[#FEF9C3] border border-[#FDE047] px-2 py-0.5 text-[10px] font-extrabold text-[#854D0E]">
                          {t(CH2_UI.hwAntiCheatBadge)}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2.5 text-base font-extrabold text-[#0F172A] leading-snug">
                      {t(item.name)}
                    </h4>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#475569]">
                      {t(item.summary)}
                    </p>

                    {/* Key Specs */}
                    <div className="mt-4">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748B]">
                        {t(CH2_UI.hwSpecsLabel)}
                      </div>
                      <ul className="mt-1.5 space-y-1.5">
                        {item.specs.map((spec, sIdx) => (
                          <li
                            key={sIdx}
                            className="flex items-start gap-2 rounded-lg bg-[#F7FAF8] px-2.5 py-1.5 font-mono text-[11px] text-[#1E293B]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                            <span className="leading-snug">{t(spec)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Role in System Footer */}
                <div className="border-t border-[#DDE9E3] bg-[#FCFDFC] px-5 py-3.5">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B4F3A]">
                    {t(CH2_UI.hwRoleLabel)}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                    {t(item.roleInSystem)}
                  </p>
                  <div className="mt-2 text-[10px] font-medium text-[#64748B]">
                    {t(CH2_UI.sourcePrefix)}: {item.sourceCitation}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          2.2.8 – 2.2.11 CLOUD, LINE API, ADMIN DASHBOARD 5 MODULES & DEV STACK
         ==================================================================== */}
      <div id="ch2-software" data-section-anchor className="scroll-mt-24 space-y-6">
        {/* Top Row: 2.2.8 Cloud & GAS + 2.2.9 LINE API & Notify */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 2.2.8 Cloud Computing & Database */}
          <div className="eco-card flex flex-col justify-between p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  {chapter2Data.softwareTech.cloudAndDatabase.code}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF6F1] px-2.5 py-0.5 text-[11px] font-bold text-[#0B4F3A]">
                  <Cloud className="h-3.5 w-3.5" />
                  {t(CH2_UI.saasBadge)}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold text-[#0F172A]">
                {t(chapter2Data.softwareTech.cloudAndDatabase.title)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {t(chapter2Data.softwareTech.cloudAndDatabase.summary)}
              </p>

              {/* Serverless Flow Diagram */}
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
                {CH2_UI.cloudFlowSteps.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-1 rounded-xl border border-[#C2D9CE] bg-[#F7FAF8] px-3 py-2.5 text-center font-mono text-[11px] font-extrabold text-[#0B4F3A]">
                      {t(step)}
                    </div>
                    {idx < 2 && (
                      <ArrowRight className="hidden sm:block h-4 w-4 shrink-0 text-[#10B981]" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="mt-4 text-[11px] font-medium text-[#64748B]">
              {t(CH2_UI.sourcePrefix)}: {chapter2Data.softwareTech.cloudAndDatabase.citation}
            </div>
          </div>

          {/* 2.2.9 LINE API & LINE Notify (150-Bottle Alert) */}
          <div className="eco-card flex flex-col justify-between p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-[#06C755] px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                  {chapter2Data.softwareTech.lineApi.code}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF9C3] border border-[#FDE047] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#854D0E]">
                  <BellRing className="h-3.5 w-3.5" />
                  {t(CH2_UI.alert150Badge)}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold text-[#0F172A]">
                {t(chapter2Data.softwareTech.lineApi.title)}
              </h3>

              <div className="mt-4 space-y-3">
                {chapter2Data.softwareTech.lineApi.parts.map((part, idx) => (
                  <div
                    key={part.code}
                    className={`rounded-xl border p-3.5 ${
                      idx === 0
                        ? 'border-[#B5F0C8] bg-[#E8FAEE]/65'
                        : 'border-[#FDE047] bg-[#FEF9C3]/55'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-extrabold text-[#0B4F3A]">
                        {part.code}
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-[#0F172A]">
                        {t(part.title)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                      {t(part.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE9E3] pt-3">
              <div className="flex items-start gap-2 text-xs text-[#854D0E]">
                <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB308]" />
                <div>
                  <div className="font-bold">{t(CH2_UI.alert150Title)}</div>
                  <div className="text-[11px] text-[#64748B]">{t(CH2_UI.alert150Sub)}</div>
                </div>
              </div>
              <span className="text-[11px] font-medium text-[#64748B]">
                {t(CH2_UI.sourcePrefix)}: {chapter2Data.softwareTech.lineApi.citation}
              </span>
            </div>
          </div>
        </div>

        {/* 2.2.10 Admin Dashboard 5 Core Modules */}
        <div className="eco-card p-6 sm:p-7 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                {chapter2Data.softwareTech.adminDashboard.code}
              </span>
              <span className="rounded-full bg-[#EBF6F1] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0B4F3A]">
                {t(CH2_UI.adminClickHint)}
              </span>
            </div>
            <h3 className="mt-2 text-lg sm:text-xl font-extrabold text-[#0F172A]">
              {t(chapter2Data.softwareTech.adminDashboard.title)}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              {t(chapter2Data.softwareTech.adminDashboard.summary)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {chapter2Data.softwareTech.adminDashboard.modules.map((mod) => {
              const isSelected = selectedAdminModId === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedAdminModId(mod.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#0B4F3A] bg-[#EBF6F1]/70 shadow-sm ring-2 ring-[#0B4F3A]/15'
                      : 'border-[#DDE9E3] bg-white hover:border-[#C2D9CE] hover:bg-[#F7FAF8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          isSelected
                            ? 'bg-[#0B4F3A] text-white'
                            : 'bg-[#EBF6F1] text-[#0B4F3A]'
                        }`}
                      >
                        {renderAdminIcon(mod.icon)}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#64748B]">
                        {mod.code}
                      </span>
                    </div>

                    <h4 className="mt-3 text-sm font-extrabold text-[#0F172A] leading-snug">
                      {t(mod.title)}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {t(mod.description)}
                    </p>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#DDE9E3]/70 pt-3">
                    {mod.highlights.map((hl, hIdx) => (
                      <span
                        key={hIdx}
                        className="rounded-md bg-white border border-[#DDE9E3] px-2 py-0.5 text-[10px] font-bold text-[#0B4F3A]"
                      >
                        {t(hl)}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2.2.11 Full Development Stack (Tabbed Explorer) */}
        <div className="eco-card p-6 sm:p-7 space-y-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#0B4F3A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  {chapter2Data.softwareTech.devStack.code}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                  {t(chapter2Data.softwareTech.devStack.title)}
                </h3>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="no-print flex flex-wrap items-center gap-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeDevStackTab === 'all'}
                onClick={() => setActiveDevStackTab('all')}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                  activeDevStackTab === 'all'
                    ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white'
                    : 'border-[#DDE9E3] bg-[#F7FAF8] text-[#475569] hover:border-[#0B4F3A] hover:text-[#0B4F3A]'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>{t(CH2_UI.devStackAll)}</span>
              </button>
              {chapter2Data.softwareTech.devStack.categories.map((cat) => {
                const isSelected = activeDevStackTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveDevStackTab(cat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white'
                        : 'border-[#DDE9E3] bg-[#F7FAF8] text-[#475569] hover:border-[#0B4F3A] hover:text-[#0B4F3A]'
                    }`}
                  >
                    <span>{t(cat.title)}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-white text-[#0B4F3A]'
                      }`}
                    >
                      {cat.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredDevCategories.map((cat) => {
              const Icon =
                cat.id === 'stack-languages'
                  ? Code2
                  : cat.id === 'stack-ide'
                    ? Terminal
                    : cat.id === 'stack-db'
                      ? Database
                      : Server;

              return (
                <div
                  key={cat.id}
                  className="animate-eco-fade-up rounded-2xl border border-[#DDE9E3] bg-[#FCFDFC] p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF6F1] text-[#0B4F3A] border border-[#C2D9CE]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#10B981]">
                          {cat.code}
                        </span>
                        <h4 className="text-base font-extrabold text-[#0F172A]">
                          {t(cat.title)}
                        </h4>
                      </div>
                      <p className="mt-1 text-xs text-[#64748B]">{t(cat.description)}</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {cat.items.map((tech) => (
                      <div
                        key={tech.name}
                        className="rounded-xl border border-[#DDE9E3] bg-white p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-sm font-extrabold text-[#0B4F3A]">
                            {tech.name}
                          </span>
                          <span className="rounded-full bg-[#EBF6F1] px-2.5 py-0.5 text-[11px] font-bold text-[#0B4F3A]">
                            {t(tech.badge)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                          {t(tech.purpose)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chapter2Section;

import { LocalizedText } from '../../types/content';
import { EspNowAudioKey, PlaybackResultSource } from './soundEngine';

export type AdminRole = 'Admin' | 'Moderator';

export type BinFsmState =
  | 'IDLE'
  | 'VERIFYING'
  | 'ACTIVE'
  | 'SAVING'
  | 'FULL'
  | 'RESETTING'
  | 'ERROR';

export interface SimUser {
  phone: string;
  lineId: string;
  points: number;
  bottles: number;
  lastActive: string;
}

export interface SimShop {
  id: string;
  name: LocalizedText;
  owner: LocalizedText;
  location: LocalizedText;
  redeemedCount: number;
}

export interface SimCoupon {
  code: string;
  phone: string;
  valueThb: number;
  pointsCost: number;
  status: 'ACTIVE' | 'USED';
  createdAt: string;
  usedAt?: string;
  redeemedShopId?: string;
}

export interface SimInviteKey {
  key: string;
  role: AdminRole;
  status: 'ACTIVE' | 'USED';
  createdAt: string;
  usedBy?: string;
}

export type LineMessageKind =
  | 'text'
  | 'points'
  | 'coupon'
  | 'leaderboard'
  | 'register-guide'
  | 'shop-guide'
  | 'alert-full'
  | 'alert-reset'
  | 'deposit-sync';

export interface LineChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'notify';
  kind: LineMessageKind;
  time: string;
  text?: LocalizedText;
  phone?: string;
  points?: number;
  bottles?: number;
  deltaBottles?: number;
  deltaPoints?: number;
  couponCode?: string;
  binCount?: number;
  maxCapacity?: number;
}

export interface SystemLogEntry {
  id: string;
  time: string;
  type: 'deposit' | 'coupon-issue' | 'coupon-redeem' | 'bin-full' | 'bin-reset' | 'register' | 'admin';
  message: LocalizedText;
}

export interface HardwareTelemetry {
  lastCommand: EspNowAudioKey | null;
  commandId: number | null;
  filename: string | null;
  source: PlaybackResultSource | null;
  irPulse: boolean;
  servoAngle: number;
  lcdActive: boolean;
  rgbColor: 'cyan' | 'emerald' | 'amber' | 'red' | 'blue';
}

export interface SyncPulseEvent {
  id: number;
  channel: 'ESP-NOW' | 'GAS-SHEETS' | 'LINE-API' | 'RBAC-DB';
  label: LocalizedText;
}

export const MAX_BIN_CAPACITY = 150;
export const VILLAGE_GOAL_TARGET = 1500;
export const POINTS_PER_BOTTLE = 2;
export const COUPON_POINT_COST = 100;
export const COUPON_VALUE_THB = 5;

export function formatTimeNow(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function formatDateTimeNow(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mo = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${dd}/${mo}/${yyyy} ${hh}:${mm}`;
}

export function formatPhoneDashed(phone: string): string {
  const clean = phone.replace(/\D/g, '').slice(0, 10);
  if (clean.length <= 3) return clean;
  if (clean.length <= 6) return `${clean.slice(0, 3)}-${clean.slice(3)}`;
  return `${clean.slice(0, 3)}-${clean.slice(3, 6)}-${clean.slice(6)}`;
}

export function formatPhoneSlots(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 10);
  const chars = Array.from({ length: 10 }, (_, idx) => digits[idx] ?? '_');
  return `${chars.slice(0, 3).join('')}-${chars.slice(3, 6).join('')}-${chars.slice(6, 10).join('')}`;
}

export function censorPhone(phone: string): string {
  const clean = phone.replace(/\D/g, '');
  if (clean.length < 10) return phone;
  return `${clean.slice(0, 3)}-XXX-${clean.slice(7, 10)}`;
}

export function generateLineId(): string {
  const hex = '0123456789abcdef';
  let out = 'U';
  for (let i = 0; i < 32; i++) {
    out += hex[Math.floor(Math.random() * hex.length)];
  }
  return out;
}

export function generateCouponCode(existingCodes: Set<string>): string {
  for (let i = 0; i < 50; i++) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const candidate = `ECO-CPN-${num}`;
    if (!existingCodes.has(candidate)) return candidate;
  }
  return `ECO-CPN-${Date.now().toString().slice(-4)}`;
}

export function generateInviteKeyCode(existingKeys: Set<string>): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let attempt = 0; attempt < 50; attempt++) {
    let suffix = '';
    for (let i = 0; i < 5; i++) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    const candidate = `ECO-${suffix}`;
    if (!existingKeys.has(candidate)) return candidate;
  }
  return `ECO-${Date.now().toString().slice(-5)}`;
}

/**
 * Seeded community database matching Report Figures 3.32 & 3.39:
 * 14 Citizens totaling exactly 374 points + 3 Partner Shops in Bang Khian Soi 9 (82.4% / 17.6%).
 */
export function createInitialUsers(): SimUser[] {
  return [
    {
      phone: '0844369102',
      lineId: 'U914a8c31d7f2a01b6c5e31d88a1f204',
      points: 112,
      bottles: 56,
      lastActive: '26/08/2026 14:15',
    },
    {
      phone: '0922720633',
      lineId: 'U267b24baf4568cdeb1946ebf318d1e38',
      points: 54,
      bottles: 27,
      lastActive: '25/08/2026 21:21',
    },
    {
      phone: '0834262237',
      lineId: 'Ufa4ccc80f95bd23e667cc629855d40c4',
      points: 54,
      bottles: 27,
      lastActive: '26/08/2026 13:17',
    },
    {
      phone: '0961740239',
      lineId: 'U6c91e4f28810ad33c9a4e10277b5a11c',
      points: 30,
      bottles: 15,
      lastActive: '24/08/2026 18:40',
    },
    {
      phone: '0984425933',
      lineId: 'U437b1b4419a3d6256caf9eeba7f0cb42',
      points: 26,
      bottles: 13,
      lastActive: '16/06/2026 17:18',
    },
    {
      phone: '0641044537',
      lineId: 'U502e4857badb5c00a8decd5ce70ee57b',
      points: 24,
      bottles: 12,
      lastActive: '16/06/2026 17:19',
    },
    {
      phone: '0612453753',
      lineId: 'U353b747d68523ae47496b6a6e2713fb8',
      points: 18,
      bottles: 9,
      lastActive: '16/06/2026 17:18',
    },
    {
      phone: '0980959546',
      lineId: 'U346197b5e107bf3b4440ca1130bdc1fb',
      points: 16,
      bottles: 8,
      lastActive: '16/06/2026 17:19',
    },
    {
      phone: '0897152044',
      lineId: 'U7a129e04f4392bc8144a2216d9a0312',
      points: 14,
      bottles: 7,
      lastActive: '18/06/2026 09:42',
    },
    {
      phone: '0819046612',
      lineId: 'Ub510a29f08843de9813f7704a1e5520',
      points: 10,
      bottles: 5,
      lastActive: '19/06/2026 16:05',
    },
    {
      phone: '0863321980',
      lineId: 'Uc8220a71b6511ef4109d3091f7b8103',
      points: 6,
      bottles: 3,
      lastActive: '20/06/2026 11:22',
    },
    {
      phone: '0953102485',
      lineId: 'Ue3844bd906f1bc296bc1a6f13fc5c103',
      points: 4,
      bottles: 2,
      lastActive: '16/06/2026 17:18',
    },
    {
      phone: '0626084621',
      lineId: 'U2c4aa17743820e492d9506b963d957cd',
      points: 4,
      bottles: 2,
      lastActive: '17/06/2026 11:54',
    },
    {
      phone: '0923761584',
      lineId: 'U8c2874656de018118a4e69c198a3b922',
      points: 2,
      bottles: 1,
      lastActive: '16/06/2026 17:19',
    },
  ];
}

export function createInitialShops(): SimShop[] {
  return [
    {
      id: 'SHP-01',
      name: {
        th: 'ร้านป้าสมศรี ของชำ ซอยบางเคียน 9',
        en: 'Pa Somsri Grocery (Bang Khian Soi 9)',
        jp: 'ソムシーおばさんの商店（ソイ9）',
      },
      owner: {
        th: 'คุณสมศรี ใจดี',
        en: 'Somsri Jaidee',
        jp: 'ソムシー氏',
      },
      location: {
        th: 'ซอยบางเคียน 9 (ใกล้ลานกิจกรรม)',
        en: 'Bang Khian Soi 9 (Community Hub)',
        jp: 'バンキエン・ソイ9（集会所付近）',
      },
      redeemedCount: 12,
    },
    {
      id: 'SHP-02',
      name: {
        th: 'ร้านน้ำชง-กาแฟโบราณ ลุงชัย',
        en: 'Lung Chai Traditional Coffee & Drinks',
        jp: 'チャイさんの昔ながらの喫茶店',
      },
      owner: {
        th: 'คุณสมชัย รักษ์ชุมชน',
        en: 'Somchai Rakchumchon',
        jp: 'ソムチャイ氏',
      },
      location: {
        th: 'ปากซอยบางเคียน 9',
        en: 'Bang Khian Soi 9 Entrance',
        jp: 'バンキエン・ソイ9 入口',
      },
      redeemedCount: 9,
    },
    {
      id: 'SHP-03',
      name: {
        th: 'ร้านก๋วยเตี๋ยวและอาหารตามสั่ง แม่ประนอม',
        en: 'Mae Pranom Noodle & Local Kitchen',
        jp: 'プラノム食堂（麺類・定食）',
      },
      owner: {
        th: 'คุณประนอม สุขสันต์',
        en: 'Pranom Suksan',
        jp: 'プラノム氏',
      },
      location: {
        th: 'กลางซอยบางเคียน 9',
        en: 'Mid Bang Khian Soi 9',
        jp: 'バンキエン・ソイ9 中央',
      },
      redeemedCount: 7,
    },
  ];
}

export function createInitialInviteKeys(): SimInviteKey[] {
  return [
    {
      key: 'ECO-7K4M9',
      role: 'Moderator',
      status: 'ACTIVE',
      createdAt: '26/08/2026 09:00',
    },
    {
      key: 'ECO-3A9X2',
      role: 'Admin',
      status: 'USED',
      createdAt: '15/06/2026 10:30',
      usedBy: 'STF-003 (Admin)',
    },
  ];
}

export function createInitialMessages(): LineChatMessage[] {
  return [
    {
      id: 'welcome-1',
      sender: 'bot',
      kind: 'text',
      time: '09:00',
      text: {
        th: 'ยินดีต้อนรับสู่ Eco_bottles ชุมชนบางเคียน! หยอดขวดที่ตู้รับขวดอัจฉริยะ (1 ขวด = 2 คะแนน) สะสมครบ 100 คะแนน แลกคูปองส่วนลด 5 บาทได้ที่ร้านค้าพันธมิตรซอยบางเคียน 9',
        en: 'Welcome to Eco_bottles Bang Khian! Deposit PET bottles at the Smart Bin (1 bottle = 2 pts). Collect 100 pts to redeem a 5 THB QR coupon at Bang Khian Soi 9 partner shops.',
        jp: 'バンキエン地域 Eco_bottles へようこそ！スマート回収機でPETボトルを投入（1本＝2pt）し、100pt貯まると加盟店で使える5バーツ割引QRクーポンに交換できます。',
      },
    },
  ];
}

export function createInitialLogs(): SystemLogEntry[] {
  return [
    {
      id: 'log-init-1',
      time: '09:00',
      type: 'admin',
      message: {
        th: 'เชื่อมต่อฐานข้อมูล Google Sheets และ ESP32-S3 Bang Khian Eco-Hub สำเร็จ (ความจุ 146/150 ขวด)',
        en: 'Connected to Google Sheets & ESP32-S3 Bang Khian Eco-Hub (Bin fill: 146/150 bottles).',
        jp: 'GoogleスプレッドシートおよびESP32-S3本体と同期完了（現在の容量：146/150本）。',
      },
    },
  ];
}

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  AlertOctagon,
  Award,
  BellRing,
  CheckCircle2,
  ChevronLeft,
  Gift,
  Menu,
  PenLine,
  QrCode,
  Recycle,
  ScanLine,
  Search,
  Send,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Star,
  Store,
  TicketCheck,
  Trophy,
  UserPlus,
  X,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SIM_TEXT } from './simI18n';
import {
  COUPON_POINT_COST,
  COUPON_VALUE_THB,
  formatPhoneDashed,
  LineChatMessage,
  SimCoupon,
  SimShop,
  SimUser,
} from './simState';

export type LineOaMode = 'resident' | 'shop';

export interface LineOaSimProps {
  mode: LineOaMode;
  scannerOpen: boolean;
  users: SimUser[];
  shops: SimShop[];
  activePhone: string;
  coupons: SimCoupon[];
  messages: LineChatMessage[];
  highlighted?: boolean;
  onChangeMode: (nextMode: LineOaMode) => void;
  onSetScannerOpen: (open: boolean) => void;
  onSelectActivePhone: (phone: string) => void;
  onCheckPoints: () => void;
  onRedeemCoupon: () => void;
  onShowLeaderboard: () => void;
  onShowRegisterGuide: () => void;
  onShowShopGuide: () => void;
  onRegisterNewUser: (phone: string) => { ok: boolean; reason?: string };
  onConfirmShopRedeem: (
    code: string,
    shopId: string
  ) => { status: 'redeemed' | 'already-used' | 'not-found'; coupon?: SimCoupon };
  onSendRawChat: (text: string) => void;
}

export const LineOaSim: React.FC<LineOaSimProps> = ({
  mode,
  scannerOpen,
  users,
  shops,
  activePhone,
  coupons,
  messages,
  highlighted = false,
  onChangeMode,
  onSetScannerOpen,
  onSelectActivePhone,
  onCheckPoints,
  onRedeemCoupon,
  onShowLeaderboard,
  onShowRegisterGuide,
  onShowShopGuide,
  onRegisterNewUser,
  onConfirmShopRedeem,
  onSendRawChat,
}) => {
  const { lang, t } = useLanguage();
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [quickRegPhone, setQuickRegPhone] = useState('0895551234');
  const [selectedShopId, setSelectedShopId] = useState(shops[0]?.id ?? 'SHP-01');
  const [scanCodeInput, setScanCodeInput] = useState('');
  const [inspectedCode, setInspectedCode] = useState<string | null>(null);
  const [scanFeedback, setScanFeedback] = useState<{
    type: 'success' | 'blocked' | 'not-found';
    text: string;
  } | null>(null);

  const activeUser = useMemo(
    () => users.find((u) => u.phone === activePhone) ?? users[0],
    [users, activePhone]
  );

  const topRecyclers = useMemo(
    () => [...users].sort((a, b) => b.points - a.points).slice(0, 5),
    [users]
  );

  const inspectedCoupon = useMemo(
    () =>
      inspectedCode
        ? coupons.find((c) => c.code.toUpperCase() === inspectedCode.toUpperCase()) ?? null
        : null,
    [coupons, inspectedCode]
  );

  // Auto-scroll ONLY inside the phone chat viewport (never scrolls the host page)
  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    onSendRawChat(trimmed);
    setChatInput('');
  };

  const handleQuickRegister = () => {
    const clean = quickRegPhone.replace(/\D/g, '');
    if (clean.length === 10) {
      const res = onRegisterNewUser(clean);
      if (res.ok) {
        // Prepare another fresh random 08XXXXXXXX suggestion for next test
        const nextSuffix = String(Math.floor(1000000 + Math.random() * 8999999));
        setQuickRegPhone(`089${nextSuffix}`);
      }
    }
  };

  const handleInspectCode = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    setScanCodeInput(normalized);
    setInspectedCode(normalized);
    setScanFeedback(null);

    if (!normalized) return;
    const found = coupons.find((c) => c.code.toUpperCase() === normalized);
    if (!found) {
      setScanFeedback({
        type: 'not-found',
        text: t(SIM_TEXT.line.scannerNotFound),
      });
    } else if (found.status === 'USED') {
      setScanFeedback({
        type: 'blocked',
        text: t(SIM_TEXT.line.scannerDoubleUseBlocked),
      });
    }
  };

  const handleConfirmRedeem = () => {
    if (!inspectedCode) return;
    const result = onConfirmShopRedeem(inspectedCode, selectedShopId);
    if (result.status === 'redeemed') {
      setScanFeedback({
        type: 'success',
        text: t(SIM_TEXT.line.scannerRedeemedSuccess),
      });
    } else if (result.status === 'already-used') {
      setScanFeedback({
        type: 'blocked',
        text: t(SIM_TEXT.line.scannerDoubleUseBlocked),
      });
    } else {
      setScanFeedback({
        type: 'not-found',
        text: t(SIM_TEXT.line.scannerNotFound),
      });
    }
  };

  const getShopName = (shopId?: string): string => {
    if (!shopId) return '';
    const shop = shops.find((s) => s.id === shopId);
    return shop ? t(shop.name) : shopId;
  };

  return (
    <div
      className={`eco-card overflow-hidden transition-all duration-300 ${
        highlighted
          ? 'ring-2 ring-[#06C755] ring-offset-2 ring-offset-[#F7FAF8] dark:ring-offset-[#07120F]'
          : 'border-[#DDE9E3] dark:border-[#1F3B32]'
      }`}
    >
      {/* Panel Header */}
      <div className="bg-gradient-to-r from-[#059640] via-[#06C755] to-[#10B981] px-4 py-3 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider">
                  PANEL 2 • LINE OA
                </span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">
                  {mode === 'resident'
                    ? t(SIM_TEXT.line.residentBadge)
                    : t(SIM_TEXT.line.shopBadge)}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                {t(SIM_TEXT.line.panelTitle)}
              </h3>
            </div>
          </div>

          {/* Active Resident Account Switcher */}
          <div className="flex items-center gap-1.5">
            <label
              htmlFor="sim-line-user-select"
              className="hidden sm:inline text-[11px] font-semibold text-white/90"
            >
              {t(SIM_TEXT.line.activeResidentLabel)}
            </label>
            <select
              id="sim-line-user-select"
              value={activeUser?.phone ?? ''}
              onChange={(e) => onSelectActivePhone(e.target.value)}
              className="rounded-lg border border-white/30 bg-black/20 px-2 py-1 font-mono text-[11px] font-bold text-white outline-none hover:bg-black/30"
            >
              {users.map((u) => (
                <option key={u.phone} value={u.phone} className="text-slate-900">
                  {u.phone} ({u.points} pt)
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-1 text-[11px] font-medium text-white/90">
          {t(SIM_TEXT.line.panelSubtitle)}
        </p>
      </div>

      {/* Smartphone Mockup Container */}
      <div className="p-3.5 sm:p-4 bg-gradient-to-b from-[#E8FAEE]/50 to-[#F8FAFC] dark:from-[#081F15]/60 dark:to-[#0A1612]">
        <div className="relative mx-auto max-w-[430px] overflow-hidden rounded-[1.75rem] border-[6px] border-[#111827] dark:border-[#2E5649] bg-[#181B20] shadow-xl">
          {/* LINE App Header Bar (Matches Fig. 3.37) */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#14171C] px-3.5 py-2.5 text-white">
            <div className="flex items-center gap-2">
              <ChevronLeft className="h-4 w-4 text-slate-300" />
              <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-slate-200">
                99+
              </span>
              <div className="flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#06C755] text-white">
                  <Recycle className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-extrabold tracking-tight">Eco_bottles</span>
                <ShieldCheck className="h-3.5 w-3.5 text-[#06C755]" />
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Search className="h-3.5 w-3.5" />
              <Menu className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Live Scrollable Chat Feed */}
          <div
            ref={chatScrollRef}
            className="h-[310px] overflow-y-auto bg-[#1B1F26] px-3 py-3 space-y-2.5"
          >
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              const isNotify = msg.sender === 'notify';

              if (isUser) {
                return (
                  <div key={msg.id} className="flex items-end justify-end gap-1.5">
                    <span className="text-[9px] text-slate-400">
                      {lang === 'th' ? 'อ่านแล้ว' : lang === 'jp' ? '既読' : 'Read'} {msg.time}
                    </span>
                    <div className="max-w-[78%] rounded-2xl rounded-tr-sm bg-[#85E249] px-3 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm">
                      {msg.text ? t(msg.text) : ''}
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex items-start gap-2">
                  <div
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white shadow ${
                      isNotify ? 'bg-rose-600' : 'bg-[#06C755]'
                    }`}
                  >
                    {isNotify ? (
                      <BellRing className="h-3.5 w-3.5" />
                    ) : (
                      <Recycle className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <div className="max-w-[85%] space-y-1">
                    {/* Standard Text Bubble */}
                    {msg.kind === 'text' && msg.text && (
                      <div className="rounded-2xl rounded-tl-sm bg-[#2A2F3A] px-3 py-2 text-xs leading-relaxed text-slate-100 shadow-sm">
                        {t(msg.text)}
                      </div>
                    )}

                    {/* Real-Time Bottle Deposit Sync Card */}
                    {msg.kind === 'deposit-sync' && (
                      <div className="overflow-hidden rounded-2xl rounded-tl-sm border border-emerald-500/40 bg-[#1E293B] text-white shadow">
                        <div className="bg-emerald-600 px-3 py-1.5 text-[11px] font-extrabold flex items-center justify-between">
                          <span>
                            {lang === 'th'
                              ? 'บันทึกการหยอดขวดสำเร็จ!'
                              : lang === 'jp'
                                ? 'ボトル投入を記録しました！'
                                : 'Bottle Deposit Synced!'}
                          </span>
                          <span className="font-mono">+{msg.deltaPoints ?? 0} pt</span>
                        </div>
                        <div className="p-2.5 text-[11px] space-y-1">
                          <div className="flex justify-between text-slate-300">
                            <span>{lang === 'th' ? 'บัญชี' : lang === 'jp' ? '会員番号' : 'Member'}</span>
                            <span className="font-mono font-bold text-white">
                              {msg.phone ? formatPhoneDashed(msg.phone) : ''}
                            </span>
                          </div>
                          <div className="flex justify-between text-slate-300">
                            <span>
                              {lang === 'th'
                                ? 'จำนวนขวดครั้งนี้'
                                : lang === 'jp'
                                  ? '今回の投入本数'
                                  : 'Bottles Deposited'}
                            </span>
                            <span className="font-bold text-emerald-400">
                              +{msg.deltaBottles ?? 0}{' '}
                              {lang === 'th' ? 'ขวด' : lang === 'jp' ? '本' : 'bottles'}
                            </span>
                          </div>
                          <div className="flex justify-between border-t border-white/10 pt-1 text-slate-200 font-bold">
                            <span>
                              {lang === 'th'
                                ? 'คะแนนสะสมล่าสุด'
                                : lang === 'jp'
                                  ? '現在の合計ポイント'
                                  : 'Updated Balance'}
                            </span>
                            <span className="text-amber-300 font-mono">{msg.points ?? 0} pt</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Check Points Card */}
                    {msg.kind === 'points' && (
                      <div className="overflow-hidden rounded-2xl rounded-tl-sm border border-emerald-500/35 bg-[#232936] text-white shadow">
                        <div className="bg-[#40AA34] px-3 py-1.5 text-[11px] font-extrabold flex items-center gap-1.5">
                          <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                          <span>
                            {lang === 'th'
                              ? 'สรุปคะแนนสะสมของคุณ'
                              : lang === 'jp'
                                ? '現在のポイント残高'
                                : 'Your Recycling Points'}
                          </span>
                        </div>
                        <div className="p-3 space-y-2">
                          <div className="flex items-baseline justify-between">
                            <span className="font-mono text-[11px] text-slate-300">
                              {msg.phone ? formatPhoneDashed(msg.phone) : ''}
                            </span>
                            <span className="font-mono text-xl font-black text-emerald-400">
                              {msg.points ?? 0} <span className="text-xs font-bold">pt</span>
                            </span>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-slate-300">
                              <span>
                                {lang === 'th'
                                  ? `ขวดสะสม: ${msg.bottles ?? 0} ขวด`
                                  : lang === 'jp'
                                    ? `累計ボトル: ${msg.bottles ?? 0} 本`
                                    : `Total Recycled: ${msg.bottles ?? 0} bottles`}
                              </span>
                              <span className="font-mono">
                                {Math.min(msg.points ?? 0, COUPON_POINT_COST)}/{COUPON_POINT_COST} pt
                              </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#06C755] to-amber-400 transition-all"
                                style={{
                                  width: `${Math.min(100, Math.round(((msg.points ?? 0) / COUPON_POINT_COST) * 100))}%`,
                                }}
                              />
                            </div>
                          </div>
                          <div className="text-[10px] text-slate-300">
                            {(msg.points ?? 0) >= COUPON_POINT_COST
                              ? lang === 'th'
                                ? 'พร้อมแลกคูปองส่วนลด 5 บาทแล้ว! กดปุ่ม "แลกคูปอง" ด้านล่าง'
                                : lang === 'jp'
                                  ? '5バーツ割引クーポンと交換可能！下の「クーポン交換」をタップ'
                                  : 'Eligible for a 5 THB QR Coupon! Tap "Redeem Coupon" below.'
                              : lang === 'th'
                                ? `ต้องการอีก ${COUPON_POINT_COST - (msg.points ?? 0)} คะแนน เพื่อแลกคูปอง 5 บาท`
                                : lang === 'jp'
                                  ? `5バーツ割引まであと ${COUPON_POINT_COST - (msg.points ?? 0)} pt`
                                  : `Need ${COUPON_POINT_COST - (msg.points ?? 0)} more pts to redeem a 5 THB coupon.`}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Real Scannable QR Code Coupon Card */}
                    {msg.kind === 'coupon' && msg.couponCode && (() => {
                      const liveCoupon = coupons.find((c) => c.code === msg.couponCode);
                      const isUsed = liveCoupon?.status === 'USED';

                      return (
                        <div className="overflow-hidden rounded-2xl rounded-tl-sm border border-teal-400/50 bg-white text-[#0F172A] shadow-md">
                          <div
                            className={`px-3 py-1.5 text-[11px] font-extrabold text-white flex items-center justify-between ${
                              isUsed ? 'bg-slate-600' : 'bg-[#266D7D]'
                            }`}
                          >
                            <span className="flex items-center gap-1">
                              <Gift className="h-3.5 w-3.5 text-amber-300" />
                              <span>
                                {lang === 'th'
                                  ? 'คูปองส่วนลด Eco-Bottle QR'
                                  : lang === 'jp'
                                    ? 'エコボトル割引QRクーポン'
                                    : 'Eco-Bottle QR Coupon'}
                              </span>
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[9px] font-black ${
                                isUsed
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-emerald-400 text-slate-950'
                              }`}
                            >
                              {isUsed
                                ? t(SIM_TEXT.line.couponUsed)
                                : t(SIM_TEXT.line.couponActive)}
                            </span>
                          </div>

                          <div className="p-3 text-center space-y-2">
                            <div className="inline-block rounded-xl border-2 border-dashed border-slate-200 bg-white p-2">
                              <QRCodeSVG
                                value={msg.couponCode}
                                size={112}
                                level="M"
                                fgColor={isUsed ? '#94A3B8' : '#0B4F3A'}
                              />
                            </div>
                            <div className="font-mono text-sm font-black tracking-wider text-[#0B4F3A]">
                              {msg.couponCode}
                            </div>
                            <div className="text-[11px] font-bold text-emerald-700">
                              {t(SIM_TEXT.line.couponDiscount)} ({COUPON_VALUE_THB} THB)
                            </div>
                            {isUsed && liveCoupon?.redeemedShopId ? (
                              <div className="rounded-lg bg-rose-50 px-2 py-1 text-[10px] font-bold text-rose-700">
                                {lang === 'th'
                                  ? `ใช้สิทธิ์แล้วที่ ${getShopName(liveCoupon.redeemedShopId)}`
                                  : lang === 'jp'
                                    ? `使用済: ${getShopName(liveCoupon.redeemedShopId)}`
                                    : `Redeemed at ${getShopName(liveCoupon.redeemedShopId)}`}
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  onChangeMode('shop');
                                  onSetScannerOpen(true);
                                  handleInspectCode(msg.couponCode!);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#E8FAEE] px-2.5 py-1 text-[10px] font-extrabold text-[#057A34] transition hover:bg-[#D1F5DF]"
                              >
                                <ScanLine className="h-3 w-3" />
                                <span>
                                  {lang === 'th'
                                    ? 'ทดสอบสแกนในโหมดร้านค้า →'
                                    : lang === 'jp'
                                      ? '加盟店スキャナーで検証 →'
                                      : 'Scan in Shop Mode →'}
                                </span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Dynamic Top 5 Community Leaderboard Card */}
                    {msg.kind === 'leaderboard' && (
                      <div className="overflow-hidden rounded-2xl rounded-tl-sm border border-amber-400/40 bg-[#232936] text-white shadow">
                        <div className="bg-[#225A2C] px-3 py-1.5 text-[11px] font-extrabold flex items-center gap-1.5">
                          <Trophy className="h-3.5 w-3.5 text-amber-300" />
                          <span>
                            {lang === 'th'
                              ? 'Top 5 นักรีไซเคิลชุมชนบางเคียน'
                              : lang === 'jp'
                                ? '地域リサイクラー Top 5'
                                : 'Top 5 Bang Khian Recyclers'}
                          </span>
                        </div>
                        <div className="divide-y divide-white/10 px-2.5 py-1.5">
                          {topRecyclers.map((u, idx) => (
                            <div
                              key={u.phone}
                              className="flex items-center justify-between py-1.5 text-[11px]"
                            >
                              <div className="flex items-center gap-2">
                                <span
                                  className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-black ${
                                    idx === 0
                                      ? 'bg-amber-400 text-slate-950'
                                      : idx === 1
                                        ? 'bg-slate-300 text-slate-950'
                                        : idx === 2
                                          ? 'bg-amber-700 text-white'
                                          : 'bg-slate-700 text-slate-200'
                                  }`}
                                >
                                  {idx + 1}
                                </span>
                                <span className="font-mono font-bold text-slate-100">
                                  {u.phone}
                                </span>
                              </div>
                              <span className="font-mono font-extrabold text-emerald-400">
                                {u.points} pt
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Interactive Registration Guide Card (Matches Fig. 3.37) */}
                    {msg.kind === 'register-guide' && (
                      <div className="rounded-2xl rounded-tl-sm border border-lime-500/40 bg-[#2A2F3A] p-3 text-xs text-slate-100 space-y-2 shadow">
                        <div className="font-extrabold text-lime-300 flex items-center gap-1.5">
                          <UserPlus className="h-3.5 w-3.5" />
                          <span>
                            {lang === 'th'
                              ? 'วิธีจัดการบัญชีและลงทะเบียนสมาชิกใหม่'
                              : lang === 'jp'
                                ? '新規メンバー登録方法'
                                : 'How to Register a New Member'}
                          </span>
                        </div>
                        <p className="text-[11px] leading-relaxed text-slate-200">
                          {lang === 'th'
                            ? 'พิมพ์คำว่า ลงทะเบียน ตามด้วยเบอร์โทร 10 หลัก (ตัวอย่าง: ลงทะเบียน 0812345678) หรือทดลองสมัครทันทีด้านล่าง:'
                            : lang === 'jp'
                              ? '「登録 0812345678」と送信するか、下のフォームから即時登録して回収機ですぐ使えます：'
                              : 'Send "register 0812345678" in chat or register instantly below to unlock the Hardware Bin:'}
                        </p>
                        <div className="flex gap-1.5 pt-1">
                          <input
                            type="text"
                            value={quickRegPhone}
                            onChange={(e) =>
                              setQuickRegPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                            }
                            placeholder="08XXXXXXXX"
                            className="w-full rounded-lg border border-slate-600 bg-slate-900 px-2.5 py-1 font-mono text-xs text-white outline-none focus:border-lime-400"
                          />
                          <button
                            type="button"
                            onClick={handleQuickRegister}
                            className="shrink-0 rounded-lg bg-[#88B03C] px-2.5 py-1 text-[11px] font-extrabold text-slate-950 hover:bg-[#9AC44A]"
                          >
                            {t(SIM_TEXT.line.quickRegisterBtn)}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Partner Shop Guide Card */}
                    {msg.kind === 'shop-guide' && (
                      <div className="rounded-2xl rounded-tl-sm border border-teal-400/40 bg-[#2A2F3A] p-3 text-[11px] text-slate-100 space-y-1.5 shadow">
                        <div className="font-extrabold text-teal-300 flex items-center gap-1.5">
                          <Store className="h-3.5 w-3.5" />
                          <span>
                            {lang === 'th'
                              ? 'ขั้นตอนรับคูปองส่วนลด 5 บาทสำหรับร้านค้าพันธมิตร'
                              : lang === 'jp'
                                ? '加盟店の5バーツ割引クーポン受付手順'
                                : 'Partner Shop 5 THB Coupon Acceptance Flow'}
                          </span>
                        </div>
                        <ol className="list-decimal list-inside space-y-1 text-slate-200">
                          <li>
                            {lang === 'th'
                              ? 'กด "สแกนคูปอง QR Code" เพื่อเปิดกล้อง LINE LIFF (eco-scanner)'
                              : lang === 'jp'
                                ? '「QRクーポンをスキャン」をタップしてLINE LIFFカメラを起動'
                                : 'Tap "Scan Coupon QR Code" to launch the LINE LIFF scanner.'}
                          </li>
                          <li>
                            {lang === 'th'
                              ? 'สแกน QR ของชาวบ้าน ระบบตรวจสอบสถานะ ACTIVE แบบเรียลไทม์'
                              : lang === 'jp'
                                ? '住民のQRコードを読み取り、リアルタイムでACTIVE状態を確認'
                                : 'Scan the resident QR code to verify ACTIVE status in Google Sheets.'}
                          </li>
                          <li>
                            {lang === 'th'
                              ? 'กด "ยืนยันรับสิทธิ์" ระบบจะเปลี่ยนสถานะเป็น USED ป้องกันการใช้ซ้ำทันที'
                              : lang === 'jp'
                                ? '「利用確定」を押すと即座にUSEDへ更新され二重利用を防止します'
                                : 'Confirm redemption to mark USED permanently and block double-use.'}
                          </li>
                        </ol>
                      </div>
                    )}

                    {/* LINE Notify: Bin Full (150/150) */}
                    {msg.kind === 'alert-full' && (
                      <div className="overflow-hidden rounded-2xl rounded-tl-sm border border-rose-500/60 bg-[#3B1018] text-rose-50 shadow">
                        <div className="bg-rose-600 px-3 py-1.5 text-[11px] font-extrabold flex items-center gap-1.5">
                          <AlertOctagon className="h-3.5 w-3.5" />
                          <span>LINE Notify — BIN FULL ALERT</span>
                        </div>
                        <div className="p-2.5 text-[11px] leading-relaxed">
                          {lang === 'th'
                            ? `แจ้งเตือนด่วน! ตู้รับขวดอัจฉริยะชุมชนบางเคียนเต็มแล้ว (${msg.binCount ?? 150}/${msg.maxCapacity ?? 150} ขวด) ระบบล็อกฝาชั่วคราว กรุณาดำเนินการจัดเก็บและรีเซ็ตด้วยรหัสแอดมิน`
                            : lang === 'jp'
                              ? `緊急通知：バンキエン回収機が満杯になりました（${msg.binCount ?? 150}/${msg.maxCapacity ?? 150}本）。蓋を自動ロックしました。回収後、管理者コードでリセットしてください。`
                              : `Urgent Alert! Bang Khian Eco-Bottle Bin is FULL (${msg.binCount ?? 150}/${msg.maxCapacity ?? 150} bottles). Lid locked automatically. Please empty bin & run Admin Reset.`}
                        </div>
                      </div>
                    )}

                    {/* LINE Notify: Bin Reset (0/150) */}
                    {msg.kind === 'alert-reset' && (
                      <div className="overflow-hidden rounded-2xl rounded-tl-sm border border-emerald-500/50 bg-[#102F24] text-emerald-50 shadow">
                        <div className="bg-emerald-600 px-3 py-1.5 text-[11px] font-extrabold flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>LINE Notify — BIN RESTORED</span>
                        </div>
                        <div className="p-2.5 text-[11px] leading-relaxed">
                          {lang === 'th'
                            ? 'เจ้าหน้าที่จัดเก็บขวดและรีเซ็ตความจุตู้กลับเป็น 0/150 ขวดเรียบร้อยแล้ว ตู้พร้อมให้บริการชาวบ้านตามปกติ'
                            : lang === 'jp'
                              ? 'スタッフによる回収と容量リセット（0/150本）が完了しました。回収機は通常稼働に戻りました。'
                              : 'Admin emptied the bin and reset capacity to 0/150 bottles. Eco-Bottle Bin is back online!'}
                        </div>
                      </div>
                    )}

                    <div className="pl-1 text-[9px] text-slate-400">{msg.time}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chat Input Row */}
          <form
            onSubmit={handleChatSubmit}
            className="flex items-center gap-1.5 border-t border-white/10 bg-[#14171C] px-2.5 py-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={t(SIM_TEXT.line.chatPlaceholder)}
              className="flex-1 rounded-full border border-slate-700 bg-[#232730] px-3 py-1.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-[#06C755]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#06C755] text-white transition hover:bg-[#05B34C]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>

          {/* Authentic Bottom LINE Rich Menu (Matches Fig. 3.45 & 3.46) */}
          {mode === 'resident' ? (
            <div className="select-none border-t border-black/40">
              {/* Top Row: 2 Equal Tiles */}
              <div className="grid grid-cols-2">
                <button
                  type="button"
                  onClick={onCheckPoints}
                  className="flex items-center justify-center gap-2 border-r border-b border-black/20 bg-[#40AA34] px-2 py-3.5 text-white transition hover:brightness-110 active:brightness-95"
                >
                  <Star className="h-6 w-6 fill-[#FACC15] text-[#FEF08A] drop-shadow" />
                  <span className="text-xs sm:text-sm font-extrabold drop-shadow-sm">
                    {t(SIM_TEXT.line.menuCheckPoints)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onRedeemCoupon}
                  className="flex items-center justify-center gap-2 border-b border-black/20 bg-[#266D7D] px-2 py-3.5 text-white transition hover:brightness-110 active:brightness-95"
                >
                  <Gift className="h-6 w-6 text-[#FDE047] drop-shadow" />
                  <span className="text-xs sm:text-sm font-extrabold drop-shadow-sm">
                    {t(SIM_TEXT.line.menuRedeem)}
                  </span>
                </button>
              </div>

              {/* Bottom Row: 3 Equal Tiles */}
              <div className="grid grid-cols-3">
                <button
                  type="button"
                  onClick={onShowLeaderboard}
                  className="flex flex-col items-center justify-center gap-1 border-r border-black/20 bg-[#225A2C] px-1.5 py-3 text-white transition hover:brightness-110 active:brightness-95"
                >
                  <Trophy className="h-5 w-5 text-[#FACC15]" />
                  <span className="text-[11px] font-extrabold leading-tight text-center">
                    {t(SIM_TEXT.line.menuLeaderboard)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onShowRegisterGuide}
                  className="flex flex-col items-center justify-center gap-0.5 border-r border-black/20 bg-[#88B03C] px-1.5 py-3 text-white transition hover:brightness-110 active:brightness-95"
                >
                  <PenLine className="h-5 w-5 text-[#FEF08A]" />
                  <span className="text-[11px] font-extrabold leading-tight text-center">
                    {t(SIM_TEXT.line.menuRegister)}
                  </span>
                  <span className="text-[9px] font-semibold text-white/90 leading-none">
                    {t(SIM_TEXT.line.menuRegisterSub)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeMode('shop')}
                  className="flex flex-col items-center justify-center gap-1 bg-[#D99B1D] px-1.5 py-3 text-white transition hover:brightness-110 active:brightness-95"
                >
                  <ShoppingCart className="h-5 w-5 text-white" />
                  <span className="text-[11px] font-extrabold leading-tight text-center">
                    {t(SIM_TEXT.line.menuShopMode)}
                  </span>
                </button>
              </div>

              <div className="bg-[#111317] py-1.5 text-center text-[11px] font-bold text-slate-200">
                {t(SIM_TEXT.line.menuResidentBar)}
              </div>
            </div>
          ) : (
            <div className="select-none border-t border-black/40">
              {/* Top Wide Tile: Scan Coupon QR Code */}
              <button
                type="button"
                onClick={() => {
                  onSetScannerOpen(true);
                  setScanFeedback(null);
                  const latestActive = coupons.find((c) => c.status === 'ACTIVE');
                  if (latestActive) {
                    setScanCodeInput(latestActive.code);
                    setInspectedCode(latestActive.code);
                  }
                }}
                className="flex w-full items-center justify-center gap-3 border-b border-black/20 bg-[#4FA53C] px-3 py-4 text-white transition hover:brightness-110 active:brightness-95"
              >
                <div className="rounded-lg bg-white/15 p-1.5">
                  <QrCode className="h-7 w-7 text-white" />
                </div>
                <span className="text-sm sm:text-base font-extrabold drop-shadow-sm">
                  {t(SIM_TEXT.line.menuShopScan)}
                </span>
              </button>

              {/* Bottom 2 Tiles */}
              <div className="grid grid-cols-2">
                <button
                  type="button"
                  onClick={onShowShopGuide}
                  className="flex flex-col items-center justify-center gap-1 border-r border-black/20 bg-[#2A697B] px-2 py-3.5 text-white transition hover:brightness-110 active:brightness-95"
                >
                  <TicketCheck className="h-6 w-6 text-emerald-300" />
                  <span className="text-xs font-extrabold text-center">
                    {t(SIM_TEXT.line.menuShopGuide)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSetScannerOpen(false);
                    onChangeMode('resident');
                  }}
                  className="flex flex-col items-center justify-center gap-1 bg-[#C28D27] px-2 py-3.5 text-white transition hover:brightness-110 active:brightness-95"
                >
                  <Award className="h-6 w-6 text-emerald-200" />
                  <span className="text-xs font-extrabold text-center">
                    {t(SIM_TEXT.line.menuResidentMode)}
                  </span>
                </button>
              </div>

              <div className="bg-[#111317] py-1.5 text-center text-[11px] font-bold text-slate-200">
                {t(SIM_TEXT.line.menuShopBar)}
              </div>
            </div>
          )}

          {/* Interactive LINE LIFF v2 Partner Shop QR Scanner Overlay */}
          {scannerOpen && (
            <div className="absolute inset-0 z-30 flex flex-col bg-[#0F172A]/98 text-white backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-700 bg-[#0B4F3A] px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <ScanLine className="h-4 w-4 text-emerald-300" />
                  <span className="text-xs font-extrabold">{t(SIM_TEXT.line.scannerTitle)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSetScannerOpen(false)}
                  aria-label={t(SIM_TEXT.line.closeScanner)}
                  className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {t(SIM_TEXT.line.scannerSubtitle)}
                </p>

                {/* Partner Shop Picker */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {t(SIM_TEXT.line.scannerSelectShop)}
                  </label>
                  <select
                    value={selectedShopId}
                    onChange={(e) => setSelectedShopId(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white outline-none focus:border-emerald-400"
                  >
                    {shops.map((shop) => (
                      <option key={shop.id} value={shop.id}>
                        {t(shop.name)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* One-Click Issued Coupons List */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {lang === 'th'
                      ? 'คูปองในระบบ (คลิกเพื่อจำลองการสแกน QR)'
                      : lang === 'jp'
                        ? '発行済みクーポン一覧（タップでスキャン再現）'
                        : 'Issued Coupons (1-Click Scan)'}
                  </div>
                  {coupons.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/70 p-3 text-center text-[11px] text-slate-400">
                      {t(SIM_TEXT.line.scannerNoCoupons)}
                    </div>
                  ) : (
                    <div className="grid gap-1.5 max-h-28 overflow-y-auto pr-0.5">
                      {coupons.map((cpn) => (
                        <button
                          key={cpn.code}
                          type="button"
                          onClick={() => handleInspectCode(cpn.code)}
                          className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-left transition ${
                            inspectedCode === cpn.code
                              ? 'border-emerald-400 bg-emerald-950/60'
                              : 'border-slate-700 bg-slate-900 hover:border-slate-500'
                          }`}
                        >
                          <div>
                            <div className="font-mono text-xs font-extrabold text-white">
                              {cpn.code}
                            </div>
                            <div className="font-mono text-[10px] text-slate-400">
                              {formatPhoneDashed(cpn.phone)} • {cpn.valueThb} THB
                            </div>
                          </div>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9px] font-black ${
                              cpn.status === 'ACTIVE'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            }`}
                          >
                            {cpn.status}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Manual Code Verification Input */}
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={scanCodeInput}
                    onChange={(e) => setScanCodeInput(e.target.value.toUpperCase())}
                    placeholder={t(SIM_TEXT.line.scannerInputPlaceholder)}
                    className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-emerald-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleInspectCode(scanCodeInput)}
                    className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-600"
                  >
                    {t(SIM_TEXT.line.scannerVerifyBtn)}
                  </button>
                </div>

                {/* Verified Coupon Result Panel */}
                {inspectedCoupon && (
                  <div
                    className={`rounded-xl border p-3 space-y-2 ${
                      inspectedCoupon.status === 'ACTIVE'
                        ? 'border-emerald-400/60 bg-emerald-950/40'
                        : 'border-rose-500/60 bg-rose-950/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-black text-white">
                        {inspectedCoupon.code}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                          inspectedCoupon.status === 'ACTIVE'
                            ? 'bg-emerald-400 text-slate-950'
                            : 'bg-rose-500 text-white'
                        }`}
                      >
                        {inspectedCoupon.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-200 flex justify-between">
                      <span>{formatPhoneDashed(inspectedCoupon.phone)}</span>
                      <span className="font-extrabold text-amber-300">
                        {lang === 'th'
                          ? `ส่วนลด ${inspectedCoupon.valueThb} บาท`
                          : lang === 'jp'
                            ? `${inspectedCoupon.valueThb}バーツ割引`
                            : `${inspectedCoupon.valueThb} THB Discount`}
                      </span>
                    </div>

                    {inspectedCoupon.status === 'ACTIVE' ? (
                      <button
                        type="button"
                        onClick={handleConfirmRedeem}
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#06C755] px-3 py-2 text-xs font-extrabold text-white shadow hover:bg-[#05B34C]"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>{t(SIM_TEXT.line.scannerConfirmBtn)}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleConfirmRedeem}
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-rose-400/50 bg-rose-900/60 px-3 py-2 text-xs font-bold text-rose-100 hover:bg-rose-900"
                      >
                        <AlertOctagon className="h-4 w-4" />
                        <span>
                          {lang === 'th'
                            ? 'ลองกดรับสิทธิ์ซ้ำ (ทดสอบระบบป้องกัน)'
                            : lang === 'jp'
                              ? '再スキャンして二重利用防止をテスト'
                              : 'Attempt Re-Scan (Test Double-Use Block)'}
                        </span>
                      </button>
                    )}
                  </div>
                )}

                {scanFeedback && (
                  <div
                    className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                      scanFeedback.type === 'success'
                        ? 'border-emerald-400/60 bg-emerald-950/70 text-emerald-200'
                        : 'border-rose-400/60 bg-rose-950/70 text-rose-200'
                    }`}
                  >
                    {scanFeedback.text}
                  </div>
                )}
              </div>

              <div className="border-t border-slate-800 p-2.5">
                <button
                  type="button"
                  onClick={() => onSetScannerOpen(false)}
                  className="w-full rounded-lg bg-slate-800 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700"
                >
                  {t(SIM_TEXT.line.closeScanner)}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

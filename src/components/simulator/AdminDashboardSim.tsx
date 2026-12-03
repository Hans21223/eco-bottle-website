import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  Ban,
  BarChart3,
  CheckCircle2,
  Download,
  KeyRound,
  Lock,
  Printer,
  Recycle,
  RotateCcw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Store,
  Ticket,
  Trash2,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { SIM_TEXT } from './simI18n';
import {
  AdminRole,
  BinFsmState,
  MAX_BIN_CAPACITY,
  SimCoupon,
  SimInviteKey,
  SimShop,
  SimUser,
  SystemLogEntry,
} from './simState';

export type AdminSubTab = 'dashboard' | 'users' | 'admin-system';

export interface AdminDashboardSimProps {
  role: AdminRole;
  activeTab: AdminSubTab;
  users: SimUser[];
  shops: SimShop[];
  coupons: SimCoupon[];
  inviteKeys: SimInviteKey[];
  logs: SystemLogEntry[];
  binCount: number;
  binState: BinFsmState;
  villageGoal: number;
  highlighted?: boolean;
  compact?: boolean;
  onChangeRole: (role: AdminRole) => void;
  onChangeTab: (tab: AdminSubTab) => void;
  onAdjustPoints: (phone: string, delta: number) => void;
  onDeleteUser: (phone: string) => void;
  onGenerateInviteKey: (targetRole: AdminRole) => void;
  onVerifyInviteKey: (keyCode: string) => { ok: boolean; status: 'verified' | 'used' | 'invalid' };
  onRemoteResetBin: () => void;
}

const PIE_COLORS_LIGHT = ['#2563EB', '#9333EA'];
const PIE_COLORS_DARK = ['#38BDF8', '#C084FC'];
const BAR_COLORS_LIGHT = ['#0B4F3A', '#10B981', '#059669', '#0D9488', '#0284C7'];
const BAR_COLORS_DARK = ['#34D399', '#10B981', '#2DD4BF', '#38BDF8', '#818CF8'];

export const AdminDashboardSim: React.FC<AdminDashboardSimProps> = ({
  role,
  activeTab,
  users,
  shops,
  coupons,
  inviteKeys,
  logs,
  binCount,
  binState,
  villageGoal,
  highlighted = false,
  compact = false,
  onChangeRole,
  onChangeTab,
  onAdjustPoints,
  onDeleteUser,
  onGenerateInviteKey,
  onVerifyInviteKey,
  onRemoteResetBin,
}) => {
  const { lang, t } = useLanguage();
  const { resolvedTheme } = useSettings();
  const isDark = resolvedTheme === 'dark';
  const pieColors = isDark ? PIE_COLORS_DARK : PIE_COLORS_LIGHT;
  const barColors = isDark ? BAR_COLORS_DARK : BAR_COLORS_LIGHT;
  const tooltipStyle = useMemo(
    () => ({
      backgroundColor: isDark ? '#0E1C18' : '#FFFFFF',
      borderColor: isDark ? '#1F3B32' : '#DDE9E3',
      borderRadius: '0.75rem',
      color: isDark ? '#ECFDF5' : '#0F172A',
      fontSize: '12px',
    }),
    [isDark]
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [newKeyRole, setNewKeyRole] = useState<AdminRole>('Moderator');
  const [verifyInput, setVerifyInput] = useState('');
  const [verifyFeedback, setVerifyFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const isAdmin = role === 'Admin';
  const totalPoints = useMemo(() => users.reduce((sum, u) => sum + u.points, 0), [users]);
  const totalBottles = useMemo(() => users.reduce((sum, u) => sum + u.bottles, 0), [users]);
  const capacityPct = Math.min(100, Math.round((binCount / MAX_BIN_CAPACITY) * 100));

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sorted = [...users].sort((a, b) => b.points - a.points);
    if (!q) return sorted;
    return sorted.filter(
      (u) => u.phone.toLowerCase().includes(q) || u.lineId.toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  const roleRatioData = useMemo(
    () => [
      { name: t(SIM_TEXT.admin.citizenLegend), value: users.length },
      { name: t(SIM_TEXT.admin.shopLegend), value: shops.length },
    ],
    [users.length, shops.length, t]
  );

  const totalEcosystemAccounts = users.length + shops.length;
  const citizenPct =
    totalEcosystemAccounts > 0
      ? ((users.length / totalEcosystemAccounts) * 100).toFixed(1)
      : '0.0';
  const shopPct =
    totalEcosystemAccounts > 0
      ? ((shops.length / totalEcosystemAccounts) * 100).toFixed(1)
      : '0.0';

  const topRecyclersChartData = useMemo(
    () =>
      [...users]
        .sort((a, b) => b.points - a.points)
        .slice(0, 5)
        .map((u) => ({
          phone: `${u.phone.slice(0, 3)}..${u.phone.slice(-3)}`,
          fullPhone: u.phone,
          points: u.points,
          bottles: u.bottles,
        })),
    [users]
  );

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Working Real UTF-8 CSV Export
  const handleExportCsv = () => {
    const header = ['Phone', 'Points', 'Bottles', 'LastActive', 'LINE_ID'];
    const rows = users.map((u) => [
      `"${u.phone}"`,
      String(u.points),
      String(u.bottles),
      `"${u.lastActive}"`,
      `"${u.lineId}"`,
    ]);
    const csvContent = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'eco-hub-users-report.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(t(SIM_TEXT.admin.csvExportedToast));
  };

  // Working Printable Summary / PDF Save
  const handlePrintPdfReport = () => {
    const topRows = [...users]
      .sort((a, b) => b.points - a.points)
      .slice(0, 10)
      .map(
        (u, idx) =>
          `<tr><td>${idx + 1}</td><td style="font-family:monospace">${u.phone}</td><td style="font-weight:bold;color:#0B4F3A">${u.points} pt</td><td>${u.bottles}</td><td>${u.lastActive}</td></tr>`
      )
      .join('');

    const popup = window.open('', '_blank', 'width=880,height=700');
    if (!popup) {
      window.print();
      return;
    }

    popup.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Eco-Hub Command Center — Live Report</title>
  <style>
    body { font-family: 'Segoe UI', Tahoma, sans-serif; color: #0F172A; padding: 28px; max-width: 820px; margin: 0 auto; }
    h1 { color: #0B4F3A; margin: 0 0 4px; font-size: 22px; }
    .sub { color: #475569; font-size: 13px; margin-bottom: 20px; }
    .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 22px; }
    .kpi { border: 1px solid #CBD5E1; border-left: 4px solid #0B4F3A; border-radius: 8px; padding: 12px; }
    .kpi-label { font-size: 11px; color: #475569; }
    .kpi-val { font-size: 22px; font-weight: 800; color: #0F172A; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 10px; }
    th { background: #0F172A; color: #fff; text-align: left; padding: 8px 10px; }
    td { border-bottom: 1px solid #E2E8F0; padding: 8px 10px; }
    .footer { margin-top: 24px; font-size: 11px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 10px; }
  </style>
</head>
<body>
  <h1>Eco-Hub Command Center — Bang Khian Soi 9 Summary Report</h1>
  <div class="sub">Generated live from Smart Eco-Bottle Bin Simulator • Staff: ${role} (${isAdmin ? 'STF-003' : 'STF-002'}) • ${new Date().toLocaleString()}</div>
  <div class="kpis">
    <div class="kpi"><div class="kpi-label">Citizens</div><div class="kpi-val">${users.length}</div></div>
    <div class="kpi"><div class="kpi-label">Partner Shops</div><div class="kpi-val">${shops.length}</div></div>
    <div class="kpi"><div class="kpi-label">Total Points</div><div class="kpi-val">${totalPoints}</div></div>
    <div class="kpi"><div class="kpi-label">Bin Fill</div><div class="kpi-val">${binCount}/${MAX_BIN_CAPACITY}</div></div>
  </div>
  <h3>Top Community Recyclers (Village Goal: ${villageGoal}/1500 bottles • Recorded: ${totalBottles} bottles)</h3>
  <table>
    <thead><tr><th>#</th><th>Phone</th><th>Points</th><th>Bottles</th><th>Last Active</th></tr></thead>
    <tbody>${topRows}</tbody>
  </table>
  <div class="footer">Smart Eco-Bottle Bin System • Computer Science, Valaya Alongkorn Rajabhat University (B.E. 2569)</div>
</body>
</html>`);
    popup.document.close();
    popup.focus();
    window.setTimeout(() => {
      popup.print();
    }, 250);
  };

  const handleVerifyKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = verifyInput.trim().toUpperCase();
    if (!trimmed) return;
    const result = onVerifyInviteKey(trimmed);
    if (result.status === 'verified') {
      setVerifyFeedback({
        ok: true,
        text:
          lang === 'th'
            ? `ยืนยันรหัสเชิญ ${trimmed} สำเร็จ! เปลี่ยนสถานะเป็น USED แล้ว`
            : lang === 'jp'
              ? `招待キー ${trimmed} を認証しました（ステータスをUSEDへ更新）`
              : `Invite key ${trimmed} verified and marked USED!`,
      });
    } else if (result.status === 'used') {
      setVerifyFeedback({
        ok: false,
        text:
          lang === 'th'
            ? `รหัสเชิญ ${trimmed} ถูกใช้งานไปแล้ว (One-time Key)`
            : lang === 'jp'
              ? `招待キー ${trimmed} はすでに使用済みです`
              : `Invite key ${trimmed} has already been used.`,
      });
    } else {
      setVerifyFeedback({
        ok: false,
        text:
          lang === 'th'
            ? `ไม่พบรหัสเชิญ ${trimmed} ในระบบ`
            : lang === 'jp'
              ? `招待キー ${trimmed} は無効です`
              : `Invite key ${trimmed} is invalid.`,
      });
    }
  };

  return (
    <div
      className={`eco-card overflow-hidden transition-all duration-300 ${
        highlighted
          ? 'ring-2 ring-[#0B4F3A] dark:ring-[#34D399] ring-offset-2 ring-offset-[#F7FAF8] dark:ring-offset-[#07120F]'
          : 'border-[#DDE9E3] dark:border-[#1F3B32]'
      }`}
    >
      {/* Top Bar matching Figs 3.32 & 3.39 */}
      <div className="border-b border-[#DDE9E3] bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF6F1] text-[#0B4F3A] dark:bg-[#142721] dark:text-[#34D399]">
              <Recycle className="h-5 w-5 text-[#10B981] dark:text-[#34D399]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#0B4F3A] dark:bg-[#10B981] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white dark:text-[#052219]">
                  PANEL 3 • WEB ADMIN
                </span>
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                  {t(SIM_TEXT.admin.greeting)}{' '}
                  <strong className={isAdmin ? 'text-blue-600 dark:text-sky-400' : 'text-amber-600 dark:text-amber-400'}>
                    {role}
                  </strong>{' '}
                  ({isAdmin ? 'STF-003' : 'STF-002'})
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                {t(SIM_TEXT.admin.panelTitle)}
              </h3>
            </div>
          </div>

          {/* Live RBAC Role Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-[#475569] dark:text-[#94A3B8]">
              {t(SIM_TEXT.admin.roleSwitchLabel)}
            </span>
            <div className="inline-flex rounded-xl border border-[#DDE9E3] bg-[#F7FAF8] dark:border-[#1F3B32] dark:bg-[#0A1612] p-0.5">
              <button
                type="button"
                onClick={() => onChangeRole('Admin')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  isAdmin
                    ? 'bg-[#0B4F3A] text-white shadow-sm dark:bg-[#10B981] dark:text-[#052219]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#ECFDF5]'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Admin (STF-003)</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeRole('Moderator')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  !isAdmin
                    ? 'bg-amber-500 text-slate-950 shadow-sm dark:bg-amber-400 dark:text-slate-950'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#ECFDF5]'
                }`}
              >
                <Shield className="h-3.5 w-3.5" />
                <span>Moderator (STF-002)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sub-Tabs Navigation */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-[#1F3B32] pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onChangeTab('dashboard')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'dashboard'
                  ? 'border-[#0B4F3A] bg-[#EBF6F1] text-[#0B4F3A] dark:border-[#34D399]/60 dark:bg-[#142721] dark:text-[#6EE7B7]'
                  : 'border-transparent bg-slate-50 text-slate-600 hover:bg-slate-100 dark:bg-[#142721]/60 dark:text-[#94A3B8] dark:hover:bg-[#142721] dark:hover:text-[#ECFDF5]'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>{t(SIM_TEXT.admin.tabDashboard)}</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeTab('users')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'users'
                  ? 'border-[#0B4F3A] bg-[#EBF6F1] text-[#0B4F3A] dark:border-[#34D399]/60 dark:bg-[#142721] dark:text-[#6EE7B7]'
                  : 'border-transparent bg-slate-50 text-slate-600 hover:bg-slate-100 dark:bg-[#142721]/60 dark:text-[#94A3B8] dark:hover:bg-[#142721] dark:hover:text-[#ECFDF5]'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>{t(SIM_TEXT.admin.tabUsers)}</span>
              <span className="rounded-full bg-white dark:bg-[#0A1612] px-1.5 py-0.2 font-mono text-[10px] text-[#0B4F3A] dark:text-[#34D399]">
                {users.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangeTab('admin-system')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'admin-system'
                  ? 'border-amber-500 bg-amber-50 text-amber-900 dark:border-amber-400/60 dark:bg-amber-500/15 dark:text-amber-200'
                  : 'border-transparent bg-slate-50 text-slate-600 hover:bg-slate-100 dark:bg-[#142721]/60 dark:text-[#94A3B8] dark:hover:bg-[#142721] dark:hover:text-[#ECFDF5]'
              }`}
            >
              {isAdmin ? (
                <KeyRound className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-slate-400" />
              )}
              <span>{t(SIM_TEXT.admin.tabAdminSystem)}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500/25"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t(SIM_TEXT.admin.exportCsv)}</span>
            </button>
            <button
              type="button"
              onClick={handlePrintPdfReport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-800 transition hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200 dark:hover:bg-rose-500/25"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{t(SIM_TEXT.admin.printPdf)}</span>
            </button>
          </div>
        </div>

        {toastMsg && (
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="bg-[#F8FAFC] dark:bg-[#0A1612] p-4 sm:p-5">
        {/* ============================================================
            SUB-TAB 1: DASHBOARD ANALYTICS
           ============================================================ */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            {/* 4 Live KPI Cards */}
            <div
              className={`grid gap-3 ${
                compact ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'
              }`}
            >
              <div className="rounded-xl border border-slate-200 border-l-4 border-l-blue-600 bg-white dark:border-[#1F3B32] dark:border-l-sky-400 dark:bg-[#0E1C18] p-3.5 shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-[#94A3B8]">
                  <span>{t(SIM_TEXT.admin.kpiCitizens)}</span>
                  <Users className="h-4 w-4 text-blue-500 dark:text-sky-400" />
                </div>
                <div className="mt-1.5 font-mono text-2xl font-black text-blue-600 dark:text-sky-400">
                  {users.length}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 border-l-4 border-l-purple-600 bg-white dark:border-[#1F3B32] dark:border-l-purple-400 dark:bg-[#0E1C18] p-3.5 shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-[#94A3B8]">
                  <span>{t(SIM_TEXT.admin.kpiShops)}</span>
                  <Store className="h-4 w-4 text-purple-500 dark:text-purple-400" />
                </div>
                <div className="mt-1.5 font-mono text-2xl font-black text-purple-600 dark:text-purple-400">
                  {shops.length}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 border-l-4 border-l-amber-500 bg-white dark:border-[#1F3B32] dark:border-l-amber-400 dark:bg-[#0E1C18] p-3.5 shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-[#94A3B8]">
                  <span>{t(SIM_TEXT.admin.kpiPoints)}</span>
                  <Activity className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                </div>
                <div className="mt-1.5 font-mono text-2xl font-black text-amber-500 dark:text-amber-400">
                  {totalPoints}
                </div>
              </div>

              <div
                className={`rounded-xl border border-slate-200 border-l-4 bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] p-3.5 shadow-xs ${
                  binState === 'FULL'
                    ? 'border-l-red-600 dark:border-l-rose-500'
                    : capacityPct >= 90
                      ? 'border-l-amber-500 dark:border-l-amber-400'
                      : 'border-l-emerald-500 dark:border-l-emerald-400'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-[#94A3B8]">
                  <span>{t(SIM_TEXT.admin.kpiCapacity)}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-black ${
                      binState === 'FULL'
                        ? 'bg-red-100 text-red-700 dark:bg-rose-500/20 dark:text-rose-300'
                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                    }`}
                  >
                    {binState}
                  </span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-1.5">
                  <span
                    className={`font-mono text-2xl font-black ${
                      binState === 'FULL'
                        ? 'text-red-600 dark:text-rose-400'
                        : 'text-[#0B4F3A] dark:text-[#34D399]'
                    }`}
                  >
                    {capacityPct}%
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400 dark:text-[#94A3B8]">
                    ({binCount}/{MAX_BIN_CAPACITY})
                  </span>
                </div>
              </div>
            </div>

            {/* Live Recharts Visualizations */}
            <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
              {/* Doughnut Chart: Citizens vs Partner Shops */}
              <div
                className={`rounded-xl border border-slate-200 bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] p-4 shadow-xs ${
                  compact ? '' : 'lg:col-span-5'
                }`}
              >
                <h4 className="text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5] mb-2">
                  {t(SIM_TEXT.admin.chartRoleRatio)}
                </h4>
                <div className="h-[210px] w-full">
                  <ResponsiveContainer width="100%" height={210}>
                    <PieChart>
                      <Pie
                        data={roleRatioData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={78}
                        paddingAngle={3}
                        stroke={isDark ? '#0E1C18' : '#FFFFFF'}
                      >
                        {roleRatioData.map((entry, idx) => (
                          <Cell
                            key={entry.name}
                            fill={pieColors[idx % pieColors.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={tooltipStyle}
                        itemStyle={{ color: isDark ? '#ECFDF5' : '#0F172A' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-1 flex flex-wrap items-center justify-center gap-4 text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-slate-700 dark:text-[#CBD5E1]">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600 dark:bg-sky-400" />
                    <span>
                      {t(SIM_TEXT.admin.citizenLegend)} ({citizenPct}%)
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-700 dark:text-[#CBD5E1]">
                    <span className="h-2.5 w-2.5 rounded-full bg-purple-600 dark:bg-purple-400" />
                    <span>
                      {t(SIM_TEXT.admin.shopLegend)} ({shopPct}%)
                    </span>
                  </span>
                </div>
              </div>

              {/* Bar Chart: Top 5 Community Recyclers */}
              <div
                className={`rounded-xl border border-slate-200 bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] p-4 shadow-xs ${
                  compact ? '' : 'lg:col-span-7'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                    {t(SIM_TEXT.admin.chartTopRecyclers)}
                  </h4>
                  <span className="rounded-full bg-[#EBF6F1] dark:bg-[#142721] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B4F3A] dark:text-[#34D399]">
                    LIVE SYNC
                  </span>
                </div>
                <div className="h-[228px] w-full">
                  <ResponsiveContainer width="100%" height={228}>
                    <BarChart
                      data={topRecyclersChartData}
                      margin={{ top: 10, right: 12, left: -12, bottom: 4 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={isDark ? '#1F3B32' : '#E2E8F0'}
                      />
                      <XAxis
                        dataKey="phone"
                        tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#475569' }}
                        axisLine={{ stroke: isDark ? '#2E5649' : '#CBD5E1' }}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#475569' }}
                        axisLine={{ stroke: isDark ? '#2E5649' : '#CBD5E1' }}
                      />
                      <Tooltip
                        contentStyle={tooltipStyle}
                        itemStyle={{ color: isDark ? '#ECFDF5' : '#0F172A' }}
                        labelStyle={{ color: isDark ? '#34D399' : '#0B4F3A', fontWeight: 700 }}
                        cursor={{ fill: isDark ? 'rgba(52, 211, 153, 0.08)' : 'rgba(11, 79, 58, 0.05)' }}
                        formatter={(value) => [`${String(value)} pt`, t(SIM_TEXT.admin.colPoints)]}
                      />
                      <Bar dataKey="points" radius={[6, 6, 0, 0]} maxBarSize={44}>
                        {topRecyclersChartData.map((entry, idx) => (
                          <Cell
                            key={entry.fullPhone}
                            fill={barColors[idx % barColors.length]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SUB-TAB 2: USER MANAGEMENT (RBAC Demo matching Figs 3.39 & 3.40)
           ============================================================ */}
        {activeTab === 'users' && (
          <div className="space-y-3">
            {!isAdmin && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 dark:border-amber-500/40 dark:bg-amber-500/15 px-3.5 py-2.5 text-xs font-semibold text-amber-900 dark:text-amber-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{t(SIM_TEXT.admin.modBanner)}</span>
              </div>
            )}

            <div className="relative max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(SIM_TEXT.admin.searchPlaceholder)}
                className="w-full rounded-xl border border-slate-200 bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] py-2 pl-9 pr-3 text-xs text-[#0F172A] dark:text-[#ECFDF5] dark:placeholder:text-[#64748B] outline-none focus:border-[#10B981]"
              />
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#1E293B] text-white dark:bg-[#142721] dark:text-[#ECFDF5]">
                    <th className="px-3.5 py-2.5 font-bold">{t(SIM_TEXT.admin.colPhone)}</th>
                    <th className="px-3 py-2.5 font-bold">{t(SIM_TEXT.admin.colPoints)}</th>
                    <th className="px-3 py-2.5 font-bold">{t(SIM_TEXT.admin.colBottles)}</th>
                    <th className="px-3 py-2.5 font-bold">{t(SIM_TEXT.admin.colLastActive)}</th>
                    <th className="px-3 py-2.5 font-bold">{t(SIM_TEXT.admin.colLineId)}</th>
                    <th className="px-3 py-2.5 font-bold text-center">
                      {t(SIM_TEXT.admin.colAdjust)}
                    </th>
                    <th className="px-3.5 py-2.5 font-bold text-right">
                      {t(SIM_TEXT.admin.colManage)}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1F3B32]">
                  {filteredUsers.map((u) => (
                    <tr
                      key={u.phone}
                      className="hover:bg-slate-50/80 dark:hover:bg-[#142721]/70 transition-colors"
                    >
                      <td className="px-3.5 py-2.5 font-mono font-bold text-[#0F172A] dark:text-[#ECFDF5]">
                        {u.phone}
                      </td>
                      <td className="px-3 py-2.5">
                        <span className="inline-flex min-w-[2.4rem] justify-center rounded-md bg-blue-600 dark:bg-sky-500 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white dark:text-slate-950">
                          {u.points}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-slate-600 dark:text-[#CBD5E1]">{u.bottles}</td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8]">
                        {u.lastActive}
                      </td>
                      <td
                        className="px-3 py-2.5 font-mono text-[11px] text-slate-500 dark:text-[#94A3B8] max-w-[160px] truncate"
                        title={u.lineId}
                      >
                        {u.lineId}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => onAdjustPoints(u.phone, 1)}
                            className="rounded border border-emerald-400 bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
                          >
                            +1
                          </button>
                          <button
                            type="button"
                            onClick={() => onAdjustPoints(u.phone, 10)}
                            className="rounded border border-teal-500 bg-teal-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-teal-800 hover:bg-teal-100 dark:border-teal-500/40 dark:bg-teal-500/15 dark:text-teal-300 dark:hover:bg-teal-500/25"
                          >
                            +10
                          </button>
                          <button
                            type="button"
                            onClick={() => onAdjustPoints(u.phone, -1)}
                            disabled={u.points <= 0}
                            className="rounded border border-amber-400 bg-amber-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-amber-700 hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300 dark:hover:bg-amber-500/25 disabled:opacity-40"
                          >
                            -1
                          </button>
                        </div>
                      </td>
                      <td className="px-3.5 py-2.5 text-right">
                        {isAdmin ? (
                          <button
                            type="button"
                            onClick={() => onDeleteUser(u.phone)}
                            className="inline-flex items-center gap-1 rounded-md border border-rose-300 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>{t(SIM_TEXT.admin.deleteBtn)}</span>
                          </button>
                        ) : (
                          <span
                            className="inline-flex cursor-not-allowed items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-400 dark:border-[#1F3B32] dark:bg-[#142721] dark:text-[#64748B]"
                            title={t(SIM_TEXT.admin.modBanner)}
                          >
                            <Ban className="h-3 w-3 text-rose-400" />
                            <span>{t(SIM_TEXT.admin.noPermission)}</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ============================================================
            SUB-TAB 3: ADMIN & INVITE KEY SYSTEM (RBAC Gated)
           ============================================================ */}
        {activeTab === 'admin-system' && (
          <div>
            {!isAdmin ? (
              <div className="mx-auto max-w-lg rounded-2xl border border-amber-200 bg-white dark:border-amber-500/35 dark:bg-[#0E1C18] p-6 text-center shadow-xs space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                  <Lock className="h-6 w-6" />
                </div>
                <h4 className="text-base font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                  {t(SIM_TEXT.admin.restrictedTitle)}
                </h4>
                <p className="text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {t(SIM_TEXT.admin.restrictedDesc)}
                </p>
                <button
                  type="button"
                  onClick={() => onChangeRole('Admin')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B4F3A] dark:bg-[#10B981] px-4 py-2 text-xs font-extrabold text-white dark:text-[#052219] transition hover:bg-[#083D2D] dark:hover:bg-[#34D399]"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{t(SIM_TEXT.admin.switchToAdminBtn)}</span>
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}
              >
                {/* Left: Invite Key Generator + Verifier (Fig 3.43) */}
                <div className={compact ? 'space-y-4' : 'lg:col-span-6 space-y-4'}>
                  <div className="rounded-xl border border-slate-200 bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] p-4 shadow-xs space-y-3">
                    <div className="flex items-center gap-2">
                      <KeyRound className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                      <h4 className="text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                        {t(SIM_TEXT.admin.inviteKeyTitle)}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <select
                        value={newKeyRole}
                        onChange={(e) => setNewKeyRole(e.target.value as AdminRole)}
                        className="rounded-lg border border-slate-200 bg-slate-50 dark:border-[#2E5649] dark:bg-[#0A1612] px-3 py-1.5 text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5]"
                      >
                        <option value="Moderator">Moderator</option>
                        <option value="Admin">Admin</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => onGenerateInviteKey(newKeyRole)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAB308] px-3.5 py-1.5 text-xs font-extrabold text-[#0F172A] transition hover:bg-[#CA8A04] hover:text-white"
                      >
                        <KeyRound className="h-3.5 w-3.5" />
                        <span>{t(SIM_TEXT.admin.generateKeyBtn)}</span>
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-[#1F3B32] rounded-lg border border-slate-100 dark:border-[#1F3B32] max-h-40 overflow-y-auto">
                      {inviteKeys.map((ik) => (
                        <div
                          key={ik.key}
                          className="flex items-center justify-between px-3 py-2 text-xs"
                        >
                          <div>
                            <button
                              type="button"
                              onClick={() => setVerifyInput(ik.key)}
                              className="font-mono font-extrabold text-[#0B4F3A] dark:text-[#34D399] hover:underline"
                            >
                              {ik.key}
                            </button>
                            <span className="ml-2 rounded bg-slate-100 dark:bg-[#142721] px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:text-[#CBD5E1]">
                              {ik.role}
                            </span>
                          </div>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              ik.status === 'ACTIVE'
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                                : 'bg-slate-200 text-slate-600 dark:bg-[#142721] dark:text-[#94A3B8]'
                            }`}
                          >
                            {ik.status}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Verify Invite Key tester (Fig 3.43) */}
                    <form
                      onSubmit={handleVerifyKeySubmit}
                      className="rounded-xl border border-amber-200 bg-amber-50/50 dark:border-amber-500/35 dark:bg-amber-500/10 p-3 space-y-2"
                    >
                      <div className="text-[11px] font-extrabold text-amber-900 dark:text-amber-200">
                        {t(SIM_TEXT.admin.verifyKeyTitle)}
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={verifyInput}
                          onChange={(e) => setVerifyInput(e.target.value.toUpperCase())}
                          placeholder="ECO-XXXXX"
                          className="flex-1 rounded-lg border border-amber-300 bg-white dark:border-amber-500/40 dark:bg-[#0A1612] px-2.5 py-1.5 font-mono text-xs font-bold text-[#0F172A] dark:text-[#ECFDF5] outline-none focus:border-amber-500"
                        />
                        <button
                          type="submit"
                          className="rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-500"
                        >
                          {t(SIM_TEXT.admin.verifyKeyBtn)}
                        </button>
                      </div>
                      {verifyFeedback && (
                        <div
                          className={`text-[11px] font-bold ${
                            verifyFeedback.ok
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          {verifyFeedback.text}
                        </div>
                      )}
                    </form>
                  </div>
                </div>

                {/* Right: Remote Bin Control + Coupon Audit & Event Log */}
                <div className={compact ? 'space-y-4' : 'lg:col-span-6 space-y-4'}>
                  <div className="rounded-xl border border-slate-200 bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] p-4 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                        {t(SIM_TEXT.admin.remoteBinTitle)}
                      </h4>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-black ${
                          binState === 'FULL'
                            ? 'bg-red-100 text-red-700 dark:bg-rose-500/20 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                        }`}
                      >
                        {binCount}/{MAX_BIN_CAPACITY} ({binState})
                      </span>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#07120F]">
                      <div
                        className={`h-full transition-all ${
                          binState === 'FULL' ? 'bg-red-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${capacityPct}%` }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={onRemoteResetBin}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B4F3A] dark:bg-[#10B981] px-3 py-2 text-xs font-extrabold text-white dark:text-[#052219] transition hover:bg-[#083D2D] dark:hover:bg-[#34D399]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{t(SIM_TEXT.admin.remoteResetBinBtn)}</span>
                    </button>
                  </div>

                  {/* Coupon Audit & Live Event Log */}
                  <div className="rounded-xl border border-slate-200 bg-white dark:border-[#1F3B32] dark:bg-[#0E1C18] p-4 shadow-xs space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F172A] dark:text-[#ECFDF5]">
                        <Ticket className="h-4 w-4 text-[#0B4F3A] dark:text-[#34D399]" />
                        <span>{t(SIM_TEXT.admin.auditLogTitle)}</span>
                      </h4>
                      <span className="font-mono text-[10px] font-bold text-slate-500 dark:text-[#94A3B8]">
                        {coupons.length} QR • {logs.length} logs
                      </span>
                    </div>

                    {coupons.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {coupons.slice(0, 6).map((c) => (
                          <span
                            key={c.code}
                            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${
                              c.status === 'ACTIVE'
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                                : 'border-slate-200 bg-slate-100 text-slate-500 dark:border-[#1F3B32] dark:bg-[#142721] dark:text-[#64748B] line-through'
                            }`}
                          >
                            {c.code} ({c.status})
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                      {logs.map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-start gap-2 rounded-lg bg-slate-50 dark:bg-[#142721] px-2.5 py-1.5 text-[11px]"
                        >
                          <span className="shrink-0 font-mono text-[10px] font-bold text-slate-400 dark:text-[#94A3B8]">
                            {entry.time}
                          </span>
                          <span className="text-slate-700 dark:text-[#CBD5E1] leading-snug">{t(entry.message)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

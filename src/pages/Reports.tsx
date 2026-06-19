import { useMemo } from 'react';
import { BarChart3, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';
import { statusLabel } from '../components/ui';
import type { RequestStatus } from '../types';

export function Reports() {
  const { session, requests, locale } = useApp();
  if (!session) return null;

  const byStatus = useMemo(() => {
    const counts: Record<string, number> = {};
    requests.forEach((r) => { counts[r.status] = (counts[r.status] ?? 0) + 1; });
    return counts;
  }, [requests]);

  const byType = useMemo(() => {
    const counts: Record<string, number> = {};
    requests.forEach((r) => { counts[r.serviceCode] = (counts[r.serviceCode] ?? 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [requests]);

  const completed = requests.filter((r) => r.status === 'Completed' || r.status === 'Closed').length;
  const approvalRate = requests.length > 0 ? Math.round((requests.filter((r) => ['Approved', 'Completed', 'Closed'].includes(r.status)).length / requests.length) * 100) : 0;
  const avgTurnaround = '1.8d';

  // monthly trend (mock)
  const trend = [8, 12, 10, 15, 18, 14, 16, 20, 17, 22, 19, 24];
  const maxTrend = Math.max(...trend);

  const colors = ['#269D6A', '#2B6CB0', '#C8841C', '#64748B', '#9D6A26', '#14503A'];

  const isSecurity = session.role === 'security_admin' || session.role === 'auditor';

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'Reports & Dashboards', ar: 'التقارير ولوحات التحكم' }, locale)}
        subtitle={isSecurity ? t({ en: 'Security and access monitoring analytics.', ar: 'تحليلات الأمان ومراقبة الوصول.' }, locale) : t({ en: 'Operational analytics across the HR request lifecycle.', ar: 'تحليلات تشغيلية لدورة حياة طلبات الموارد البشرية.' }, locale)}
        icon={<BarChart3 className="h-5 w-5 text-primary" />}
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric icon={<TrendingUp className="h-5 w-5" />} label={t({ en: 'Total Requests', ar: 'إجمالي الطلبات' }, locale)} value={requests.length} />
        <Metric icon={<CheckCircle2 className="h-5 w-5" />} label={t({ en: 'Completed', ar: 'مكتمل' }, locale)} value={completed} tone="success" />
        <Metric icon={<BarChart3 className="h-5 w-5" />} label={t({ en: 'Approval Rate', ar: 'معدل الموافقة' }, locale)} value={`${approvalRate}%`} tone="info" />
        <Metric icon={<Clock className="h-5 w-5" />} label={t({ en: 'Avg. Turnaround', ar: 'متوسط الاستجابة' }, locale)} value={avgTurnaround} tone="amber" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Monthly trend */}
        <div className="adpf-card p-5">
          <h3 className="mb-4 font-semibold text-ink">{t({ en: 'Request Volume Trend (2026)', ar: 'اتجاه حجم الطلبات (2026)' }, locale)}</h3>
          <div className="flex h-40 items-end justify-between gap-1">
            {trend.map((v, i) => (
              <div key={i} className="group flex flex-1 flex-col items-center gap-1">
                <div className="relative flex w-full justify-center">
                  <div className="w-full max-w-6 rounded-t bg-primary/80 transition group-hover:bg-primary" style={{ height: `${(v / maxTrend) * 130}px` }} />
                </div>
                <span className="text-[9px] text-ink-muted">{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Requests by type */}
        <div className="adpf-card p-5">
          <h3 className="mb-4 font-semibold text-ink">{t({ en: 'Requests by Service Type', ar: 'الطلبات حسب نوع الخدمة' }, locale)}</h3>
          <div className="flex h-40 items-center justify-center">
            <DonutChart segments={byType.map(([label, value], i) => ({ label, value, color: colors[i % colors.length] }))} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-1.5">
            {byType.map(([label, value], i) => (
              <div key={label} className="flex items-center gap-2 text-xs">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors[i % colors.length] }} />
                <span className="text-ink">{label}</span>
                <span className="ms-auto font-medium text-ink-secondary">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status distribution */}
      <div className="mt-6 adpf-card p-5">
        <h3 className="mb-4 font-semibold text-ink">{t({ en: 'Status Distribution', ar: 'توزيع الحالات' }, locale)}</h3>
        <div className="space-y-2.5">
          {(['Submitted', 'Validation', 'PendingApproval', 'Approved', 'Returned', 'Rejected', 'Processing', 'Completed', 'Closed'] as RequestStatus[]).map((status) => {
            const count = byStatus[status] ?? 0;
            const pct = requests.length > 0 ? (count / requests.length) * 100 : 0;
            return (
              <div key={status} className="flex items-center gap-3">
                <span className="w-28 text-xs text-ink-secondary">{statusLabel(status, locale)}</span>
                <div className="h-6 flex-1 overflow-hidden rounded bg-slate-100">
                  <div className="flex h-full items-center justify-end rounded bg-primary/70 px-2 text-[10px] font-semibold text-white" style={{ width: `${Math.max(pct, count > 0 ? 8 : 0)}%` }}>
                    {count > 0 && count}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Metric({ icon, label, value, tone = 'primary' }: { icon: React.ReactNode; label: string; value: string | number; tone?: 'primary' | 'success' | 'info' | 'amber' }) {
  const tones = { primary: 'bg-primary-tint text-primary', success: 'bg-emerald-50 text-success', info: 'bg-blue-50 text-info', amber: 'bg-amber-50 text-warning' };
  return (
    <div className="adpf-card flex items-center gap-3 p-4">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>{icon}</div>
      <div>
        <div className="text-2xl font-bold text-ink">{value}</div>
        <div className="text-xs text-ink-secondary">{label}</div>
      </div>
    </div>
  );
}

function DonutChart({ segments }: { segments: { label: string; value: number; color: string }[] }) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <circle cx="70" cy="70" r={radius} fill="none" stroke="#F0F8F4" strokeWidth="20" />
      {segments.map((seg, i) => {
        const len = (seg.value / total) * circumference;
        const el = (
          <circle
            key={i}
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth="20"
            strokeDasharray={`${len} ${circumference - len}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 70 70)"
          />
        );
        offset += len;
        return el;
      })}
      <text x="70" y="66" textAnchor="middle" className="fill-ink text-xl font-bold">{total}</text>
      <text x="70" y="84" textAnchor="middle" className="fill-ink-secondary text-[10px]">requests</text>
    </svg>
  );
}

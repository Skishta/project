import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText, CheckSquare, Clock, CalendarDays, TrendingUp, Users,
  ShieldCheck, UserCog, Bell, Briefcase, ArrowRight, PieChart, Activity,
  AlertTriangle,
} from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';
import { Avatar, StatusChip } from '../components/ui';
import { ROLE_LABELS } from '../rbac';
import { EMPLOYEES } from '../data/seed';
import type { Role } from '../types';

export function Dashboard() {
  const { session, currentEmployee, locale } = useApp();
  const navigate = useNavigate();
  if (!session || !currentEmployee) return null;

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={`${locale === 'ar' ? currentEmployee.nameAr : currentEmployee.nameEn}`}
        subtitle={`${ROLE_LABELS[session.role][locale]} · ${locale === 'ar' ? currentEmployee.positionAr : currentEmployee.positionEn} · ${locale === 'ar' ? currentEmployee.departmentAr : currentEmployee.department}`}
        icon={<ShieldCheck className="h-5 w-5 text-primary" />}
        actions={
          <button className="adpf-btn-primary" onClick={() => navigate('/app/services')}>
            <Briefcase className="h-4 w-4" />
            {t({ en: 'HR Services', ar: 'خدمات الموارد البشرية' }, locale)}
          </button>
        }
      />
      <RoleDashboard role={session.role} employeeId={session.employeeId} />
    </div>
  );
}

function RoleDashboard({ role, employeeId }: { role: Role; employeeId: string }) {
  switch (role) {
    case 'employee':
    case 'manager':
      return <EmployeeDashboard employeeId={employeeId} role={role} />;
    case 'hr':
      return <HRDashboard employeeId={employeeId} />;
    case 'retiree':
      return <RetireeDashboard employeeId={employeeId} />;
    case 'auditor':
      return <AuditorDashboard />;
    case 'security_admin':
      return <SecurityAdminDashboard />;
    case 'system_admin':
    case 'administrator':
      return <AdminDashboard role={role} />;
    case 'affiliated':
      return <AffiliatedDashboard employeeId={employeeId} />;
    default:
      return null;
  }
}

function StatTile({ icon, label, value, tone = 'primary', onClick }: { icon: React.ReactNode; label: string; value: string | number; tone?: 'primary' | 'amber' | 'info' | 'danger' | 'neutral'; onClick?: () => void }) {
  const tones = {
    primary: 'bg-primary-tint text-primary',
    amber: 'bg-amber-50 text-warning',
    info: 'bg-blue-50 text-info',
    danger: 'bg-red-50 text-danger',
    neutral: 'bg-slate-100 text-neutral',
  };
  return (
    <button onClick={onClick} className="adpf-card flex items-center gap-3 p-4 text-start transition hover:shadow-pop" disabled={!onClick}>
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-2xl font-bold text-ink">{value}</div>
        <div className="truncate text-xs text-ink-secondary">{label}</div>
      </div>
    </button>
  );
}

function EmployeeDashboard({ employeeId, role }: { employeeId: string; role: Role }) {
  const { requests, locale, notifications, leaveBalances } = useApp();
  const navigate = useNavigate();

  const myRequests = useMemo(
    () => requests.filter((r) => r.requesterId === employeeId),
    [requests, employeeId],
  );
  const open = myRequests.filter((r) => !['Closed', 'Rejected'].includes(r.status));
  const pendingApprovals = role === 'manager' ? requests.filter((r) => r.status === 'PendingApproval' && r.assigneeId === employeeId) : [];
  const balance = leaveBalances.find((b) => b.employeeId === employeeId);
  const myNotifs = notifications.filter((n) => n.recipientId === employeeId && !n.read);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile icon={<FileText className="h-5 w-5" />} label={t({ en: 'Open Requests', ar: 'الطلبات المفتوحة' }, locale)} value={open.length} onClick={() => navigate('/app/my-requests')} />
        {role === 'manager' && (
          <StatTile icon={<CheckSquare className="h-5 w-5" />} label={t({ en: 'Pending Approvals', ar: 'الموافقات المعلقة' }, locale)} value={pendingApprovals.length} tone="amber" onClick={() => navigate('/app/approvals')} />
        )}
        <StatTile icon={<Bell className="h-5 w-5" />} label={t({ en: 'Unread', ar: 'غير مقروء' }, locale)} value={myNotifs.length} tone="info" onClick={() => navigate('/app/notifications')} />
        {balance && (
          <StatTile icon={<CalendarDays className="h-5 w-5" />} label={t({ en: 'Leave Balance', ar: 'رصيد الإجازة' }, locale)} value={`${balance.annual.total - balance.annual.used}d`} />
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Open requests */}
        <div className="lg:col-span-2">
          <div className="adpf-card">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h3 className="font-semibold text-ink">{t({ en: 'My Open Requests', ar: 'طلباتي المفتوحة' }, locale)}</h3>
              <button className="adpf-btn-ghost px-1 text-info" onClick={() => navigate('/app/my-requests')}>
                {t({ en: 'View all', ar: 'عرض الكل' }, locale)}
              </button>
            </div>
            {open.length === 0 ? (
              <div className="px-5 py-10 text-center text-sm text-ink-secondary">
                {t({ en: 'No open requests. Submit a new request from HR Services.', ar: 'لا توجد طلبات مفتوحة. قدم طلباً جديداً من خدمات الموارد البشرية.' }, locale)}
              </div>
            ) : (
              <div className="divide-y divide-line">
                {open.slice(0, 5).map((r) => (
                  <button key={r.id} onClick={() => navigate(`/app/my-requests/${r.id}`)} className="flex w-full items-center gap-3 px-5 py-3 text-start transition hover:bg-primary-tint2">
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-ink">{locale === 'ar' ? r.serviceNameAr : r.serviceNameEn}</div>
                      <div className="truncate text-xs text-ink-secondary">{r.ref}</div>
                    </div>
                    <StatusChip status={r.status} locale={locale} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick actions + snapshot */}
        <div className="space-y-4">
          <div className="adpf-card p-5">
            <h3 className="mb-3 font-semibold text-ink">{t({ en: 'Quick Actions', ar: 'إجراءات سريعة' }, locale)}</h3>
            <div className="space-y-2">
              <button className="adpf-btn-primary w-full justify-between" onClick={() => navigate('/app/services')}>
                <span className="flex items-center gap-2"><Briefcase className="h-4 w-4" /> {t({ en: 'Submit a Request', ar: 'تقديم طلب' }, locale)}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button className="adpf-btn-secondary w-full justify-between" onClick={() => navigate('/app/my-requests')}>
                <span className="flex items-center gap-2"><FileText className="h-4 w-4" /> {t({ en: 'My Requests', ar: 'طلباتي' }, locale)}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button className="adpf-btn-secondary w-full justify-between" onClick={() => navigate('/app/workforce')}>
                <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> {t({ en: 'Leave & Attendance', ar: 'الإجازات والحضور' }, locale)}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {balance && (
            <div className="adpf-card p-5">
              <h3 className="mb-3 font-semibold text-ink">{t({ en: 'Leave Balance', ar: 'رصيد الإجازة' }, locale)}</h3>
              <LeaveBar label={t({ en: 'Annual', ar: 'سنوية' }, locale)} used={balance.annual.used} total={balance.annual.total} />
              <LeaveBar label={t({ en: 'Sick', ar: 'مرضية' }, locale)} used={balance.sick.used} total={balance.sick.total} />
              <LeaveBar label={t({ en: 'Compassionate', ar: 'عارضة' }, locale)} used={balance.compassionate.used} total={balance.compassionate.total} />
            </div>
          )}
        </div>
      </div>

      {role === 'manager' && pendingApprovals.length > 0 && <ManagerApprovalPreview requests={pendingApprovals} />}
    </div>
  );
}

function LeaveBar({ label, used, total }: { label: string; used: number; total: number }) {
  const pct = Math.min(100, (used / total) * 100);
  return (
    <div className="mb-3 last:mb-0">
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-ink-secondary">{label}</span>
        <span className="font-medium text-ink">{used} / {total}d</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${pct > 80 ? 'bg-warning' : 'bg-primary'}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function ManagerApprovalPreview({ requests }: { requests: import('../types').HRRequest[] }) {
  const { locale } = useApp();
  const navigate = useNavigate();
  return (
    <div className="adpf-card">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h3 className="font-semibold text-ink">{t({ en: 'Awaiting Your Decision', ar: 'بانتظار قرارك' }, locale)}</h3>
        <button className="adpf-btn-ghost px-1 text-info" onClick={() => navigate('/app/approvals')}>
          {t({ en: 'Go to approvals', ar: 'الذهاب للموافقات' }, locale)}
        </button>
      </div>
      <div className="divide-y divide-line">
        {requests.slice(0, 4).map((r) => {
          const emp = EMPLOYEES.find((e) => e.id === r.requesterId);
          return (
            <button key={r.id} onClick={() => navigate(`/app/approvals/${r.id}`)} className="flex w-full items-center gap-3 px-5 py-3 text-start transition hover:bg-primary-tint2">
              {emp && <Avatar name={emp.nameEn} color={emp.avatarColor} size={32} />}
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium text-ink">{locale === 'ar' ? r.serviceNameAr : r.serviceNameEn}</div>
                <div className="truncate text-xs text-ink-secondary">{locale === 'ar' ? r.requesterNameAr : r.requesterName} · {r.ref}</div>
              </div>
              <StatusChip status={r.status} locale={locale} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function HRDashboard({ employeeId }: { employeeId: string }) {
  const { requests, locale, notifications } = useApp();
  const navigate = useNavigate();
  const queue = requests.filter((r) => ['Submitted', 'Validation', 'UnderReview', 'Processing'].includes(r.status));
  const exceptions = requests.filter((r) => ['Returned', 'Rejected'].includes(r.status));
  const byType = useMemo(() => {
    const counts: Record<string, number> = {};
    requests.forEach((r) => { counts[r.serviceCode] = (counts[r.serviceCode] ?? 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [requests]);
  const maxType = Math.max(...byType.map(([, n]) => n), 1);
  const myNotifs = notifications.filter((n) => n.recipientId === employeeId && !n.read);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile icon={<Clock className="h-5 w-5" />} label={t({ en: 'Operational Queue', ar: 'قائمة العمليات' }, locale)} value={queue.length} tone="info" onClick={() => navigate('/app/approvals')} />
        <StatTile icon={<AlertTriangle className="h-5 w-5" />} label={t({ en: 'Exceptions', ar: 'الاستثناءات' }, locale)} value={exceptions.length} tone="amber" />
        <StatTile icon={<CheckSquare className="h-5 w-5" />} label={t({ en: 'Pending Approval', ar: 'بانتظار الموافقة' }, locale)} value={requests.filter((r) => r.status === 'PendingApproval').length} tone="amber" onClick={() => navigate('/app/approvals')} />
        <StatTile icon={<Bell className="h-5 w-5" />} label={t({ en: 'Unread', ar: 'غير مقروء' }, locale)} value={myNotifs.length} tone="info" onClick={() => navigate('/app/notifications')} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 adpf-card">
          <div className="border-b border-line px-5 py-4">
            <h3 className="font-semibold text-ink">{t({ en: 'Workload by Service Type', ar: 'حجم العمل حسب نوع الخدمة' }, locale)}</h3>
          </div>
          <div className="space-y-3 p-5">
            {byType.map(([code, n]) => (
              <div key={code}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-ink">{code}</span>
                  <span className="text-ink-secondary">{n}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(n / maxType) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="adpf-card">
          <div className="border-b border-line px-5 py-4">
            <h3 className="font-semibold text-ink">{t({ en: 'SLA Indicators', ar: 'مؤشرات مستوى الخدمة' }, locale)}</h3>
          </div>
          <div className="space-y-3 p-5">
            <SlaRow label={t({ en: 'Avg. turnaround', ar: 'متوسط زمن الاستجابة' }, locale)} value="1.8d" status="ok" />
            <SlaRow label={t({ en: 'On-time completion', ar: 'الإكمال في الوقت' }, locale)} value="94%" status="ok" />
            <SlaRow label={t({ en: 'Escalated', ar: 'تصعيد' }, locale)} value="2" status="warn" />
            <SlaRow label={t({ en: 'Overdue', ar: 'متأخرة' }, locale)} value="1" status="danger" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SlaRow({ label, value, status }: { label: string; value: string; status: 'ok' | 'warn' | 'danger' }) {
  const colors = { ok: 'text-success', warn: 'text-warning', danger: 'text-danger' };
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-ink-secondary">{label}</span>
      <span className={`text-sm font-semibold ${colors[status]}`}>{value}</span>
    </div>
  );
}

function RetireeDashboard({ employeeId }: { employeeId: string }) {
  const { requests, locale, notifications } = useApp();
  const navigate = useNavigate();
  const myRequests = requests.filter((r) => r.requesterId === employeeId);
  const myNotifs = notifications.filter((n) => n.recipientId === employeeId && !n.read);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatTile icon={<FileText className="h-5 w-5" />} label={t({ en: 'My Requests', ar: 'طلباتي' }, locale)} value={myRequests.length} onClick={() => navigate('/app/my-requests')} />
        <StatTile icon={<Bell className="h-5 w-5" />} label={t({ en: 'Unread', ar: 'غير مقروء' }, locale)} value={myNotifs.length} tone="info" onClick={() => navigate('/app/notifications')} />
        <StatTile icon={<Briefcase className="h-5 w-5" />} label={t({ en: 'Available Services', ar: 'الخدمات المتاحة' }, locale)} value={4} onClick={() => navigate('/app/services')} />
      </div>
      <div className="adpf-card p-6">
        <h3 className="mb-2 font-semibold text-ink">{t({ en: 'Pension & Post-Employment Services', ar: 'خدمات المعاش وما بعد التوظيف' }, locale)}</h3>
        <p className="text-sm text-ink-secondary">{t({ en: 'Access your pension statements, certificates, and HR inquiries through USIP.', ar: 'احصل على كشوف المعاش والشهادات والاستفسارات من خلال منصة الدخول الموحدة.' }, locale)}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="adpf-btn-primary" onClick={() => navigate('/app/services/submit/svc-pension')}>
            <CalendarDays className="h-4 w-4" /> {t({ en: 'Pension Statement', ar: 'كشف المعاش' }, locale)}
          </button>
          <button className="adpf-btn-secondary" onClick={() => navigate('/app/services/submit/svc-emp-cert')}>
            <FileText className="h-4 w-4" /> {t({ en: 'Certificate', ar: 'شهادة' }, locale)}
          </button>
        </div>
      </div>
    </div>
  );
}

function AffiliatedDashboard({ employeeId }: { employeeId: string }) {
  const { locale, requests } = useApp();
  const navigate = useNavigate();
  const myRequests = requests.filter((r) => r.requesterId === employeeId);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3">
        <StatTile icon={<FileText className="h-5 w-5" />} label={t({ en: 'My Requests', ar: 'طلباتي' }, locale)} value={myRequests.length} onClick={() => navigate('/app/my-requests')} />
        <StatTile icon={<Briefcase className="h-5 w-5" />} label={t({ en: 'Available Services', ar: 'الخدمات المتاحة' }, locale)} value={2} onClick={() => navigate('/app/services')} />
      </div>
      <div className="adpf-card p-6">
        <h3 className="mb-2 font-semibold text-ink">{t({ en: 'External Consultant Access', ar: 'وصول المستشار الخارجي' }, locale)}</h3>
        <p className="text-sm text-ink-secondary">{t({ en: 'You have limited access to authorized HR inquiries only. All actions are audited.', ar: 'لديك وصول محدود للاستفسارات المعتمدة فقط. جميع الإجراءات خاضعة للتدقيق.' }, locale)}</p>
      </div>
    </div>
  );
}

function AuditorDashboard() {
  const { auditEvents, locale, requests } = useApp();
  const navigate = useNavigate();
  const today = auditEvents.filter((e) => e.timestamp.startsWith('2026-06-19'));
  const failures = auditEvents.filter((e) => e.outcome !== 'success');
  const denied = auditEvents.filter((e) => e.outcome === 'denied');
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile icon={<Activity className="h-5 w-5" />} label={t({ en: 'Events Today', ar: 'أحداث اليوم' }, locale)} value={today.length} onClick={() => navigate('/app/audit')} />
        <StatTile icon={<AlertTriangle className="h-5 w-5" />} label={t({ en: 'Failures', ar: 'الفشل' }, locale)} value={failures.length} tone="amber" />
        <StatTile icon={<ShieldCheck className="h-5 w-5" />} label={t({ en: 'Denials', ar: 'الرفض' }, locale)} value={denied.length} tone="danger" />
        <StatTile icon={<FileText className="h-5 w-5" />} label={t({ en: 'Tracked Requests', ar: 'الطلبات المتعقبة' }, locale)} value={requests.length} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="adpf-card">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h3 className="font-semibold text-ink">{t({ en: 'Recent Security Events', ar: 'أحدث أحداث الأمان' }, locale)}</h3>
            <button className="adpf-btn-ghost px-1 text-info" onClick={() => navigate('/app/audit')}>{t({ en: 'Full log', ar: 'السجل الكامل' }, locale)}</button>
          </div>
          <div className="divide-y divide-line">
            {auditEvents.filter((e) => e.category === 'identity' || e.category === 'access').slice(0, 5).map((e) => (
              <div key={e.id} className="flex items-start gap-3 px-5 py-3">
                <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${e.outcome === 'success' ? 'bg-success' : e.outcome === 'denied' ? 'bg-danger' : 'bg-warning'}`} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm text-ink">{e.event}</div>
                  <div className="truncate text-xs text-ink-secondary">{e.user} · {e.target}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="adpf-card p-5">
          <h3 className="mb-3 font-semibold text-ink">{t({ en: 'Compliance Status', ar: 'حالة الامتثال' }, locale)}</h3>
          <div className="space-y-3">
            <SlaRow label={t({ en: 'Audit retention (90 days)', ar: 'الاحتفاظ بالتدقيق (90 يوم)' }, locale)} value="OK" status="ok" />
            <SlaRow label={t({ en: 'Privileged actions logged', ar: 'الإجراءات المميزة مسجلة' }, locale)} value="100%" status="ok" />
            <SlaRow label={t({ en: 'Failed logins', ar: 'محاولات فاشلة' }, locale)} value="1" status="warn" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SecurityAdminDashboard() {
  const { accessAccounts, locale, auditEvents } = useApp();
  const navigate = useNavigate();
  const active = accessAccounts.filter((a) => a.state === 'Active').length;
  const suspended = accessAccounts.filter((a) => a.state === 'Suspended').length;
  const retirees = accessAccounts.filter((a) => a.state === 'RetireeAccess').length;
  const recentDenials = auditEvents.filter((e) => e.outcome === 'denied');
  const recentRole = auditEvents.filter((e) => e.event.includes('Role'));
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile icon={<Users className="h-5 w-5" />} label={t({ en: 'Active Accounts', ar: 'الحسابات النشطة' }, locale)} value={active} onClick={() => navigate('/app/user-access')} />
        <StatTile icon={<ShieldCheck className="h-5 w-5" />} label={t({ en: 'Retiree Access', ar: 'وصول المتقاعدين' }, locale)} value={retirees} tone="info" />
        <StatTile icon={<AlertTriangle className="h-5 w-5" />} label={t({ en: 'Suspended', ar: 'معلقة' }, locale)} value={suspended} tone="amber" />
        <StatTile icon={<ShieldCheck className="h-5 w-5" />} label={t({ en: 'Access Denials', ar: 'رفض الوصول' }, locale)} value={recentDenials.length} tone="danger" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="adpf-card">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h3 className="font-semibold text-ink">{t({ en: 'Accounts by Lifecycle State', ar: 'الحسابات حسب حالة الدورة' }, locale)}</h3>
            <button className="adpf-btn-ghost px-1 text-info" onClick={() => navigate('/app/user-access')}>{t({ en: 'Manage', ar: 'إدارة' }, locale)}</button>
          </div>
          <div className="space-y-2 p-5">
            {['Active', 'RetireeAccess', 'AffiliatedAccess', 'Suspended'].map((state) => {
              const count = accessAccounts.filter((a) => a.state === state).length;
              return (
                <div key={state} className="flex items-center justify-between text-sm">
                  <span className="text-ink-secondary">{state}</span>
                  <span className="font-semibold text-ink">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="adpf-card">
          <div className="border-b border-line px-5 py-4">
            <h3 className="font-semibold text-ink">{t({ en: 'Recent Role Assignments', ar: 'أحدث تعيينات الأدوار' }, locale)}</h3>
          </div>
          <div className="divide-y divide-line">
            {recentRole.slice(0, 5).map((e) => (
              <div key={e.id} className="flex items-start gap-3 px-5 py-3">
                <UserCog className="h-4 w-4 shrink-0 text-info" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm text-ink">{e.event}</div>
                  <div className="truncate text-xs text-ink-secondary">{e.target} · {e.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({}: { role: Role }) {
  const { locale, requests, accessAccounts } = useApp();
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile icon={<PieChart className="h-5 w-5" />} label={t({ en: 'Service Catalog', ar: 'كتالوج الخدمات' }, locale)} value={10} onClick={() => navigate('/app/service-config')} />
        <StatTile icon={<Users className="h-5 w-5" />} label={t({ en: 'Accounts', ar: 'الحسابات' }, locale)} value={accessAccounts.length} onClick={() => navigate('/app/user-access')} />
        <StatTile icon={<FileText className="h-5 w-5" />} label={t({ en: 'Requests', ar: 'الطلبات' }, locale)} value={requests.length} onClick={() => navigate('/app/my-requests')} />
        <StatTile icon={<TrendingUp className="h-5 w-5" />} label={t({ en: 'Reports', ar: 'التقارير' }, locale)} value="—" onClick={() => navigate('/app/reports')} />
      </div>
      <div className="adpf-card p-6">
        <h3 className="mb-2 font-semibold text-ink">{t({ en: 'Platform Operations', ar: 'عمليات المنصة' }, locale)}</h3>
        <p className="text-sm text-ink-secondary">{t({ en: 'Administrator view. USIP manages service configuration, user access, and platform operations.', ar: 'عرض المدير. تدير المنصة إعداد الخدمات ووصول المستخدمين وعمليات المنصة.' }, locale)}</p>
      </div>
    </div>
  );
}

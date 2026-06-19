import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, CalendarDays, Clock, CalendarCheck, AlertCircle } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';
import { Avatar } from '../components/ui';
import { EMPLOYEES } from '../data/seed';

export function Workforce() {
  const { session, locale, attendance, leaveBalances, shifts, employees } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'attendance' | 'leave' | 'shifts' | 'team'>('attendance');
  if (!session) return null;

  const role = session.role;
  const scopeId = session.employeeId;
  const isManager = role === 'manager';
  const isHr = role === 'hr';

  // Determine scope
  let scopedEmployees: typeof EMPLOYEES;
  if (role === 'employee') {
    scopedEmployees = employees.filter((e) => e.id === scopeId);
  } else if (isManager) {
    const myTeam = employees.filter((e) => e.managerId === scopeId);
    scopedEmployees = [employees.find((e) => e.id === scopeId)!, ...myTeam].filter(Boolean);
  } else {
    scopedEmployees = employees;
  }

  const scopedIds = new Set(scopedEmployees.map((e) => e.id));
  const scopedAttendance = attendance.filter((a) => scopedIds.has(a.employeeId));
  const scopedBalances = leaveBalances.filter((b) => scopedIds.has(b.employeeId));
  const scopedShifts = shifts.filter((s) => scopedIds.has(s.employeeId));

  const tabs = [
    { key: 'attendance' as const, label: t({ en: 'Attendance', ar: 'الحضور' }, locale), icon: Clock },
    { key: 'leave' as const, label: t({ en: 'Leave', ar: 'الإجازات' }, locale), icon: CalendarDays },
    { key: 'shifts' as const, label: t({ en: 'Shifts & Rosters', ar: 'الورديات' }, locale), icon: CalendarCheck },
    ...(isManager || isHr ? [{ key: 'team' as const, label: isHr ? t({ en: 'Workforce Views', ar: 'عروض القوى العاملة' }, locale) : t({ en: 'Team', ar: 'الفريق' }, locale), icon: Users }] : []),
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'Workforce', ar: 'القوى العاملة' }, locale)}
        subtitle={t({ en: 'Attendance, leave, and roster information sourced from the HR Core system.', ar: 'معلومات الحضور والإجازات والورديات من نظام الموارد البشرية الأساسي.' }, locale)}
        icon={<Users className="h-5 w-5 text-primary" />}
      />

      {/* Tabs */}
      <div className="mb-5 flex flex-wrap gap-1 border-b border-line">
        {tabs.map((tb) => (
          <button key={tb.key} className={`-mb-px flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium transition ${tab === tb.key ? 'border-primary text-primary-dark' : 'border-transparent text-ink-secondary hover:text-ink'}`} onClick={() => setTab(tb.key)}>
            <tb.icon className="h-4 w-4" />
            {tb.label}
          </button>
        ))}
      </div>

      {tab === 'attendance' && (
        <div className="adpf-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-line bg-primary-tint2 text-xs text-ink-secondary">
                <tr>
                  <th className="px-4 py-3 text-start font-medium">{t({ en: 'Employee', ar: 'الموظف' }, locale)}</th>
                  <th className="px-4 py-3 text-start font-medium">{t({ en: 'Date', ar: 'التاريخ' }, locale)}</th>
                  <th className="px-4 py-3 text-start font-medium">{t({ en: 'Check In', ar: 'دخول' }, locale)}</th>
                  <th className="px-4 py-3 text-start font-medium">{t({ en: 'Check Out', ar: 'خروج' }, locale)}</th>
                  <th className="px-4 py-3 text-start font-medium">{t({ en: 'Hours', ar: 'ساعات' }, locale)}</th>
                  <th className="px-4 py-3 text-start font-medium">{t({ en: 'Status', ar: 'الحالة' }, locale)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {scopedAttendance.map((a) => {
                  const emp = employees.find((e) => e.id === a.employeeId);
                  return (
                    <tr key={a.id} className="hover:bg-primary-tint2">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {emp && <Avatar name={emp.nameEn} color={emp.avatarColor} size={28} />}
                          <span className="font-medium text-ink">{emp ? (locale === 'ar' ? emp.nameAr : emp.nameEn) : a.employeeId}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-ink-secondary">{new Date(a.date).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-GB', { day: 'numeric', month: 'short' })}</td>
                      <td className="px-4 py-3 text-ink-secondary">{a.checkIn}</td>
                      <td className="px-4 py-3 text-ink-secondary">{a.checkOut}</td>
                      <td className="px-4 py-3 text-ink">{a.hours.toFixed(1)}</td>
                      <td className="px-4 py-3">
                        <AttendanceStatusBadge status={a.status} locale={locale} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {scopedAttendance.some((a) => a.status === 'late' || a.status === 'absent') && (
            <div className="border-t border-line p-4">
              <button className="adpf-btn-secondary" onClick={() => navigate('/app/services/submit/svc-attendance')}>
                <AlertCircle className="h-4 w-4" />
                {t({ en: 'Request Attendance Correction', ar: 'طلب تصحيح الحضور' }, locale)}
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'leave' && (
        <div className="space-y-3">
          {scopedBalances.map((b) => {
            const emp = employees.find((e) => e.id === b.employeeId);
            return (
              <div key={b.employeeId} className="adpf-card p-5">
                <div className="mb-3 flex items-center gap-2">
                  {emp && <Avatar name={emp.nameEn} color={emp.avatarColor} size={32} />}
                  <span className="font-medium text-ink">{emp ? (locale === 'ar' ? emp.nameAr : emp.nameEn) : b.employeeId}</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <LeaveStat label={t({ en: 'Annual', ar: 'سنوية' }, locale)} used={b.annual.used} total={b.annual.total} />
                  <LeaveStat label={t({ en: 'Sick', ar: 'مرضية' }, locale)} used={b.sick.used} total={b.sick.total} />
                  <LeaveStat label={t({ en: 'Compassionate', ar: 'عارضة' }, locale)} used={b.compassionate.used} total={b.compassionate.total} />
                </div>
                {role === 'employee' && b.employeeId === scopeId && (
                  <button className="adpf-btn-secondary mt-3" onClick={() => navigate('/app/services/submit/svc-leave')}>
                    <CalendarDays className="h-4 w-4" />
                    {t({ en: 'Request Leave', ar: 'طلب إجازة' }, locale)}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'shifts' && (
        <div className="adpf-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-primary-tint2 text-xs text-ink-secondary">
              <tr>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Employee', ar: 'الموظف' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Day', ar: 'اليوم' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Start', ar: 'البداية' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'End', ar: 'النهاية' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Type', ar: 'النوع' }, locale)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {scopedShifts.map((s) => {
                const emp = employees.find((e) => e.id === s.employeeId);
                return (
                  <tr key={s.id} className="hover:bg-primary-tint2">
                    <td className="px-4 py-3 font-medium text-ink">{emp ? (locale === 'ar' ? emp.nameAr : emp.nameEn) : s.employeeId}</td>
                    <td className="px-4 py-3 text-ink-secondary">{new Date(s.day).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</td>
                    <td className="px-4 py-3 text-ink-secondary">{s.start}</td>
                    <td className="px-4 py-3 text-ink-secondary">{s.end}</td>
                    <td className="px-4 py-3"><span className="adpf-chip bg-slate-100 text-ink-secondary capitalize">{s.type}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'team' && (
        <div className="space-y-4">
          {(isManager || isHr) && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <SummaryTile label={t({ en: 'Team Size', ar: 'حجم الفريق' }, locale)} value={scopedEmployees.length} />
              <SummaryTile label={t({ en: 'Present Today', ar: 'حاضر اليوم' }, locale)} value={scopedAttendance.filter((a) => a.status === 'present' || a.status === 'remote').length} />
              <SummaryTile label={t({ en: 'On Leave', ar: 'في إجازة' }, locale)} value={scopedAttendance.filter((a) => a.status === 'leave').length} />
              <SummaryTile label={t({ en: 'Late/Absent', ar: 'متأخر/غائب' }, locale)} value={scopedAttendance.filter((a) => a.status === 'late' || a.status === 'absent').length} />
            </div>
          )}
          <div className="adpf-card overflow-hidden">
            <div className="divide-y divide-line">
              {scopedEmployees.map((emp) => {
                const balance = leaveBalances.find((b) => b.employeeId === emp.id);
                return (
                  <div key={emp.id} className="flex items-center gap-3 px-4 py-3">
                    <Avatar name={emp.nameEn} color={emp.avatarColor} size={36} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-ink">{locale === 'ar' ? emp.nameAr : emp.nameEn}</div>
                      <div className="truncate text-xs text-ink-secondary">{locale === 'ar' ? emp.positionAr : emp.positionEn} · {locale === 'ar' ? emp.departmentAr : emp.department}</div>
                    </div>
                    {balance && <div className="text-end text-xs text-ink-secondary"><span className="font-semibold text-ink">{balance.annual.total - balance.annual.used}d</span> {t({ en: 'leave left', ar: 'إجازة متبقية' }, locale)}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LeaveStat({ label, used, total }: { label: string; used: number; total: number }) {
  const pct = (used / total) * 100;
  return (
    <div className="rounded-lg bg-primary-tint2 p-3">
      <div className="text-xs text-ink-secondary">{label}</div>
      <div className="mt-1 text-sm font-bold text-ink">{total - used}<span className="text-xs font-normal text-ink-secondary"> / {total}d</span></div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white">
        <div className={`h-full rounded-full ${pct > 80 ? 'bg-warning' : 'bg-primary'}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function SummaryTile({ label, value }: { label: string; value: number }) {
  return (
    <div className="adpf-card p-4">
      <div className="text-2xl font-bold text-ink">{value}</div>
      <div className="text-xs text-ink-secondary">{label}</div>
    </div>
  );
}

function AttendanceStatusBadge({ status, locale }: { status: string; locale: 'en' | 'ar' }) {
  const styles: Record<string, string> = {
    present: 'bg-emerald-50 text-success',
    late: 'bg-amber-50 text-warning',
    absent: 'bg-red-50 text-danger',
    remote: 'bg-blue-50 text-info',
    leave: 'bg-slate-100 text-neutral',
  };
  const labels: Record<string, { en: string; ar: string }> = {
    present: { en: 'Present', ar: 'حاضر' },
    late: { en: 'Late', ar: 'متأخر' },
    absent: { en: 'Absent', ar: 'غائب' },
    remote: { en: 'Remote', ar: 'عن بُعد' },
    leave: { en: 'On Leave', ar: 'في إجازة' },
  };
  return <span className={`adpf-chip ${styles[status]}`}>{labels[status]?.[locale] ?? status}</span>;
}

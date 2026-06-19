import { useState, useMemo } from 'react';
import { UserCog, Pause, Play, Ban, RotateCcw, History, X, ShieldAlert } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';
import { Avatar, AccessStateChip } from '../components/ui';
import { ROLE_LABELS } from '../rbac';
import type { AccessState, AccessAccount } from '../types';

const ACCESS_STATES: AccessState[] = ['Created', 'Active', 'Updated', 'Suspended', 'RetireeAccess', 'AffiliatedAccess', 'LimitedActive', 'Revoked', 'Expired', 'Terminated'];

export function UserAccess() {
  const { accessAccounts, employees, locale, dispatch, currentEmployee } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [stateFilter, setStateFilter] = useState<AccessState | 'all'>('all');

  const filtered = useMemo(() => {
    if (stateFilter === 'all') return accessAccounts;
    return accessAccounts.filter((a) => a.state === stateFilter);
  }, [accessAccounts, stateFilter]);

  const selected = selectedId ? accessAccounts.find((a) => a.employeeId === selectedId) : null;
  const selectedEmp = selectedId ? employees.find((e) => e.id === selectedId) : null;

  const stateActions = (state: AccessState) => {
    const actions: { label: string; to: AccessState; icon: typeof Pause; tone: 'amber' | 'success' | 'danger' | 'info' }[] = [];
    if (state === 'Active' || state === 'LimitedActive') {
      actions.push({ label: t({ en: 'Suspend', ar: 'تعليق' }, locale), to: 'Suspended', icon: Pause, tone: 'amber' });
      actions.push({ label: t({ en: 'Revoke', ar: 'إلغاء' }, locale), to: 'Revoked', icon: Ban, tone: 'danger' });
    }
    if (state === 'Suspended') {
      actions.push({ label: t({ en: 'Reinstate', ar: 'إعادة تفعيل' }, locale), to: 'Active', icon: Play, tone: 'success' });
      actions.push({ label: t({ en: 'Revoke', ar: 'إلغاء' }, locale), to: 'Revoked', icon: Ban, tone: 'danger' });
    }
    if (state === 'Revoked' || state === 'Expired') {
      actions.push({ label: t({ en: 'Reinstate', ar: 'إعادة تفعيل' }, locale), to: 'Active', icon: RotateCcw, tone: 'success' });
    }
    return actions;
  };

  const applyAction = (account: AccessAccount, to: AccessState, label: string) => {
    if (!currentEmployee) return;
    dispatch({ type: 'UPDATE_ACCESS_STATE', employeeId: account.employeeId, state: to, actor: currentEmployee, note: `${label} — ${to}.` });
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'User Access', ar: 'وصول المستخدمين' }, locale)}
        subtitle={t({ en: 'Manage accounts across the access lifecycle — joiner, mover, leaver.', ar: 'إدارة الحسابات عبر دورة حياة الوصول — الانضمام، النقل، المغادرة.' }, locale)}
        icon={<UserCog className="h-5 w-5 text-primary" />}
      />

      {/* Lifecycle legend */}
      <div className="mb-4 adpf-card flex flex-wrap items-center gap-1.5 p-3 text-[11px]">
        <span className="me-1 font-medium text-ink-secondary">{t({ en: 'Access lifecycle:', ar: 'دورة حياة الوصول:' }, locale)}</span>
        {ACCESS_STATES.map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-ink-muted">→</span>}
            <AccessStateChip state={s} />
          </span>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-sm text-ink-secondary">{t({ en: 'Filter', ar: 'تصفية' }, locale)}:</span>
        <select className="adpf-input w-auto" value={stateFilter} onChange={(e) => setStateFilter(e.target.value as AccessState | 'all')}>
          <option value="all">{t({ en: 'All states', ar: 'كل الحالات' }, locale)}</option>
          {ACCESS_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="adpf-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-slate-50 text-xs text-ink-secondary">
              <tr>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Employee', ar: 'الموظف' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Role', ar: 'الدور' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Access State', ar: 'حالة الوصول' }, locale)}</th>
                <th className="hidden px-4 py-3 text-start font-medium sm:table-cell">{t({ en: 'Last Login', ar: 'آخر دخول' }, locale)}</th>
                <th className="px-4 py-3 text-end font-medium">{t({ en: 'Actions', ar: 'الإجراءات' }, locale)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((acc) => {
                const emp = employees.find((e) => e.id === acc.employeeId);
                if (!emp) return null;
                return (
                  <tr key={acc.employeeId} className="hover:bg-primary-tint2">
                    <td className="px-4 py-3">
                      <button className="flex items-center gap-2 text-start" onClick={() => setSelectedId(acc.employeeId)}>
                        <Avatar name={emp.nameEn} color={emp.avatarColor} size={32} />
                        <div>
                          <div className="font-medium text-ink">{locale === 'ar' ? emp.nameAr : emp.nameEn}</div>
                          <div className="text-xs text-ink-secondary">{emp.employeeNo}</div>
                        </div>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-ink-secondary">{ROLE_LABELS[acc.role][locale]}</td>
                    <td className="px-4 py-3"><AccessStateChip state={acc.state} /></td>
                    <td className="hidden px-4 py-3 text-xs text-ink-secondary sm:table-cell">{new Date(acc.lastLogin).toLocaleString(locale === 'ar' ? 'ar-AE' : 'en-GB')}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        {stateActions(acc.state).length === 0 ? (
                          <span className="text-xs text-ink-muted">—</span>
                        ) : (
                          stateActions(acc.state).map((a) => (
                            <button key={a.to} title={a.label} onClick={() => applyAction(acc, a.to, a.label)} className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                              a.tone === 'amber' ? 'bg-amber-50 text-warning hover:bg-amber-100' :
                              a.tone === 'danger' ? 'bg-red-50 text-danger hover:bg-red-100' :
                              a.tone === 'success' ? 'bg-emerald-50 text-success hover:bg-emerald-100' :
                              'bg-blue-50 text-info hover:bg-blue-100'
                            }`}>
                              <a.icon className="h-4 w-4" />
                            </button>
                          ))
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lifecycle detail drawer */}
      {selected && selectedEmp && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={() => setSelectedId(null)}>
          <div className="w-full max-w-md overflow-y-auto bg-white p-6 shadow-pop animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-ink">{t({ en: 'Access Lifecycle', ar: 'دورة حياة الوصول' }, locale)}</h3>
              <button className="adpf-btn-ghost p-1" onClick={() => setSelectedId(null)}><X className="h-5 w-5" /></button>
            </div>
            <div className="mb-4 flex items-center gap-3">
              <Avatar name={selectedEmp.nameEn} color={selectedEmp.avatarColor} size={48} />
              <div>
                <div className="font-semibold text-ink">{locale === 'ar' ? selectedEmp.nameAr : selectedEmp.nameEn}</div>
                <div className="text-sm text-ink-secondary">{ROLE_LABELS[selected.role][locale]} · {selectedEmp.employeeNo}</div>
              </div>
            </div>
            <div className="mb-4">
              <div className="text-xs text-ink-secondary">{t({ en: 'Current state', ar: 'الحالة الحالية' }, locale)}</div>
              <div className="mt-1"><AccessStateChip state={selected.state} /></div>
            </div>

            {stateActions(selected.state).length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2 border-y border-line py-3">
                {stateActions(selected.state).map((a) => (
                  <button key={a.to} onClick={() => applyAction(selected, a.to, a.label)} className={`adpf-btn-secondary ${
                    a.tone === 'danger' ? 'text-danger' : a.tone === 'amber' ? 'text-warning' : 'text-success'
                  }`}>
                    <a.icon className="h-4 w-4" /> {a.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 text-sm font-medium text-ink">
              <History className="h-4 w-4 text-ink-secondary" />
              {t({ en: 'Lifecycle History', ar: 'سجل دورة الحياة' }, locale)}
            </div>
            <div className="mt-3 space-y-3">
              {selected.lifecycleHistory.map((h, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`h-2.5 w-2.5 rounded-full ${i === selected.lifecycleHistory.length - 1 ? 'bg-primary' : 'bg-slate-300'}`} />
                    {i < selected.lifecycleHistory.length - 1 && <div className="h-full w-px flex-1 bg-slate-200" />}
                  </div>
                  <div className="-mt-0.5 pb-3">
                    <AccessStateChip state={h.state} />
                    <div className="mt-1 text-xs text-ink-secondary">{new Date(h.timestamp).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-GB')} · {h.actor}</div>
                    <div className="text-xs text-ink">{h.note}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-warning">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{t({ en: 'Suspended or revoked accounts cannot reach protected USIP services until reinstated.', ar: 'لا يمكن للحسابات المعلقة أو الملغاة الوصول لخدمات المنصة المحمية حتى إعادة تفعيلها.' }, locale)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

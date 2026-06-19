import { useState, useMemo } from 'react';
import { ShieldCheck, Download, Search, Lock } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';
import type { AuditEvent } from '../types';

const OUTCOME_STYLES: Record<string, string> = {
  success: 'bg-emerald-50 text-success',
  failure: 'bg-amber-50 text-warning',
  denied: 'bg-red-50 text-danger',
};

export function AuditLog() {
  const { auditEvents, locale } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [outcome, setOutcome] = useState<string>('all');

  const filtered = useMemo(() => {
    return auditEvents.filter((e) => {
      if (category !== 'all' && e.category !== category) return false;
      if (outcome !== 'all' && e.outcome !== outcome) return false;
      if (query) {
        const q = query.toLowerCase();
        return [e.user, e.event, e.target, e.detail ?? ''].some((s) => s.toLowerCase().includes(q));
      }
      return true;
    });
  }, [auditEvents, category, outcome, query]);

  const exportCsv = () => {
    const rows = [['Timestamp', 'User', 'Role', 'Event', 'Category', 'Target', 'Outcome', 'Component', 'Detail']];
    filtered.forEach((e) => rows.push([e.timestamp, e.user, e.role, e.event, e.category, e.target, e.outcome, e.component, e.detail ?? '']));
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-log-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'Audit Log', ar: 'سجل التدقيق' }, locale)}
        subtitle={t({ en: 'Tamper-evident record of identity, access, and business events.', ar: 'سجل غير قابل للعبث لأحداث الهوية والوصول والأعمال.' }, locale)}
        icon={<ShieldCheck className="h-5 w-5 text-primary" />}
        actions={
          <button className="adpf-btn-secondary" onClick={exportCsv}>
            <Download className="h-4 w-4" />
            {t({ en: 'Export', ar: 'تصدير' }, locale)}
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted ltr:left-3 rtl:right-3" />
          <input className="adpf-input ltr:pl-9 rtl:pr-9" placeholder={t({ en: 'Search events…', ar: 'ابحث في الأحداث…' }, locale)} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select className="adpf-input w-auto" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">{t({ en: 'All categories', ar: 'كل الفئات' }, locale)}</option>
          <option value="identity">{t({ en: 'Identity', ar: 'الهوية' }, locale)}</option>
          <option value="access">{t({ en: 'Access', ar: 'الوصول' }, locale)}</option>
          <option value="business">{t({ en: 'Business', ar: 'الأعمال' }, locale)}</option>
          <option value="admin">{t({ en: 'Admin', ar: 'إدارية' }, locale)}</option>
        </select>
        <select className="adpf-input w-auto" value={outcome} onChange={(e) => setOutcome(e.target.value)}>
          <option value="all">{t({ en: 'All outcomes', ar: 'كل النتائج' }, locale)}</option>
          <option value="success">{t({ en: 'Success', ar: 'نجاح' }, locale)}</option>
          <option value="failure">{t({ en: 'Failure', ar: 'فشل' }, locale)}</option>
          <option value="denied">{t({ en: 'Denied', ar: 'مرفوض' }, locale)}</option>
        </select>
      </div>

      <div className="adpf-card overflow-hidden">
        <div className="flex items-center gap-2 border-b border-line bg-primary-tint2 px-4 py-2.5 text-xs text-primary-dark">
          <Lock className="h-3.5 w-3.5" />
          {t({ en: 'Read-only — audit records are protected and retained.', ar: 'للقراءة فقط — سجلات التدقيق محمية ومحفوظة.' }, locale)}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-slate-50 text-xs text-ink-secondary">
              <tr>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Timestamp', ar: 'الطابع الزمني' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'User', ar: 'المستخدم' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Event', ar: 'الحدث' }, locale)}</th>
                <th className="hidden px-4 py-3 text-start font-medium sm:table-cell">{t({ en: 'Target', ar: 'الهدف' }, locale)}</th>
                <th className="px-4 py-3 text-start font-medium">{t({ en: 'Outcome', ar: 'النتيجة' }, locale)}</th>
                <th className="hidden px-4 py-3 text-start font-medium md:table-cell">{t({ en: 'Component', ar: 'المكوّن' }, locale)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-ink-secondary">{t({ en: 'No events match your filters.', ar: 'لا توجد أحداث مطابقة.' }, locale)}</td></tr>
              ) : (
                filtered.map((e) => <AuditRow key={e.id} event={e} locale={locale} />)
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AuditRow({ event, locale }: { event: AuditEvent; locale: 'en' | 'ar' }) {
  return (
    <tr className="hover:bg-primary-tint2">
      <td className="whitespace-nowrap px-4 py-3 text-xs text-ink-secondary">{new Date(event.timestamp).toLocaleString(locale === 'ar' ? 'ar-AE' : 'en-GB')}</td>
      <td className="px-4 py-3">
        <div className="font-medium text-ink">{event.user}</div>
        <div className="text-xs text-ink-secondary">{event.role}</div>
      </td>
      <td className="px-4 py-3">
        <div className="text-ink">{event.event}</div>
        {event.detail && <div className="text-xs text-ink-secondary">{event.detail}</div>}
      </td>
      <td className="hidden px-4 py-3 text-ink-secondary sm:table-cell">{event.target}</td>
      <td className="px-4 py-3"><span className={`adpf-chip ${OUTCOME_STYLES[event.outcome]}`}>{event.outcome}</span></td>
      <td className="hidden px-4 py-3 text-xs text-ink-secondary md:table-cell">{event.component}</td>
    </tr>
  );
}

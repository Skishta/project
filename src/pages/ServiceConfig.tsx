import { Settings, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';
import { getServiceIcon } from '../components/ui';
import { SERVICES } from '../data/seed';
import { ROLE_LABELS } from '../rbac';

export function ServiceConfig() {
  const { locale } = useApp();
  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'Service Configuration', ar: 'إعداد الخدمات' }, locale)}
        subtitle={t({ en: 'Platform view of the HR service catalog and routing rules.', ar: 'عرض المنصة لكتالوج خدمات الموارد البشرية وقواعد التوجيه.' }, locale)}
        icon={<Settings className="h-5 w-5 text-primary" />}
      />
      <div className="adpf-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-line bg-slate-50 text-xs text-ink-secondary">
            <tr>
              <th className="px-4 py-3 text-start font-medium">{t({ en: 'Service', ar: 'الخدمة' }, locale)}</th>
              <th className="px-4 py-3 text-start font-medium">{t({ en: 'Code', ar: 'الرمز' }, locale)}</th>
              <th className="px-4 py-3 text-start font-medium">{t({ en: 'Est. Time', ar: 'الوقت المتوقع' }, locale)}</th>
              <th className="px-4 py-3 text-start font-medium">{t({ en: 'Approval', ar: 'الموافقة' }, locale)}</th>
              <th className="px-4 py-3 text-start font-medium">{t({ en: 'Eligible Roles', ar: 'الأدوار المؤهلة' }, locale)}</th>
              <th className="hidden px-4 py-3 text-start font-medium sm:table-cell">{t({ en: 'Fields', ar: 'الحقول' }, locale)}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {SERVICES.map((s) => {
              const Icon = getServiceIcon(s.icon);
              return (
                <tr key={s.id} className="hover:bg-primary-tint2">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded bg-primary-tint"><Icon className="h-4 w-4 text-primary" /></div>
                      <span className="font-medium text-ink">{locale === 'ar' ? s.nameAr : s.nameEn}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-ink-secondary">{s.code}</td>
                  <td className="px-4 py-3 text-ink-secondary">{s.estTime}</td>
                  <td className="px-4 py-3">
                    {s.requiresApproval ? (
                      <span className="adpf-chip bg-amber-50 text-warning"><AlertCircle className="h-3 w-3" /> {t({ en: 'Required', ar: 'مطلوبة' }, locale)}</span>
                    ) : (
                      <span className="adpf-chip bg-emerald-50 text-success"><CheckCircle2 className="h-3 w-3" /> {t({ en: 'None', ar: 'بدون' }, locale)}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {s.roles.map((r) => <span key={r} className="adpf-chip bg-slate-100 text-ink-secondary">{ROLE_LABELS[r].en}</span>)}
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 text-ink-secondary sm:table-cell"><Clock className="me-1 inline h-3.5 w-3.5" />{s.fields.length}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

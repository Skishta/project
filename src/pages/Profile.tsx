import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Building2, Calendar, CreditCard, MapPin, Briefcase, Pencil } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';
import { Avatar } from '../components/ui';
import { EMPLOYEES } from '../data/seed';
import type { EmploymentType } from '../types';

export function Profile() {
  const { session, currentEmployee, locale } = useApp();
  const navigate = useNavigate();
  if (!session || !currentEmployee) return null;

  const manager = currentEmployee.managerId ? EMPLOYEES.find((e) => e.id === currentEmployee.managerId) : null;

  const employmentLabel: Record<EmploymentType, { en: string; ar: string }> = {
    permanent: { en: 'Permanent', ar: 'دوام كامل' },
    contract: { en: 'Contract', ar: 'عقد' },
    consultant: { en: 'Consultant', ar: 'مستشار' },
    retiree: { en: 'Retiree', ar: 'متقاعد' },
    affiliated: { en: 'Affiliated', ar: 'منتسب' },
  };

  return (
    <div className="mx-auto max-w-3xl animate-fade-in">
      <PageHeader title={t({ en: 'Profile & Employment', ar: 'الملف والتوظيف' }, locale)} subtitle={t({ en: 'Authoritative employee information sourced from HR Core.', ar: 'معلومات الموظف الموثوقة من نظام الموارد البشرية الأساسي.' }, locale)} icon={<User className="h-5 w-5 text-primary" />} />

      {/* Header card */}
      <div className="adpf-card mb-4 p-6">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Avatar name={currentEmployee.nameEn} color={currentEmployee.avatarColor} size={72} />
          <div className="flex-1">
            <h2 className="text-lg font-bold text-ink">{locale === 'ar' ? currentEmployee.nameAr : currentEmployee.nameEn}</h2>
            <p className="text-sm text-ink-secondary">{locale === 'ar' ? currentEmployee.positionAr : currentEmployee.positionEn}</p>
            <p className="text-xs text-ink-muted">{locale === 'ar' ? currentEmployee.departmentAr : currentEmployee.department} · {employmentLabel[currentEmployee.employmentType][locale]}</p>
          </div>
          <button className="adpf-btn-secondary" onClick={() => navigate('/app/services/submit/svc-update-info')}>
            <Pencil className="h-4 w-4" />
            {t({ en: 'Request update', ar: 'طلب تحديث' }, locale)}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Employment Info */}
        <div className="adpf-card p-5">
          <h3 className="mb-3 font-semibold text-ink">{t({ en: 'Employment Information', ar: 'معلومات التوظيف' }, locale)}</h3>
          <div className="space-y-3 text-sm">
            <InfoRow icon={<CreditCard className="h-4 w-4" />} label={t({ en: 'Employee No.', ar: 'رقم الموظف' }, locale)} value={currentEmployee.employeeNo} />
            <InfoRow icon={<Briefcase className="h-4 w-4" />} label={t({ en: 'Position', ar: 'المنصب' }, locale)} value={locale === 'ar' ? currentEmployee.positionAr : currentEmployee.positionEn} />
            <InfoRow icon={<Building2 className="h-4 w-4" />} label={t({ en: 'Department', ar: 'الإدارة' }, locale)} value={locale === 'ar' ? currentEmployee.departmentAr : currentEmployee.department} />
            <InfoRow icon={<Calendar className="h-4 w-4" />} label={t({ en: 'Hire Date', ar: 'تاريخ التعيين' }, locale)} value={new Date(currentEmployee.hireDate).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-GB')} />
            <InfoRow icon={<User className="h-4 w-4" />} label={t({ en: 'Employment Type', ar: 'نوع التوظيف' }, locale)} value={employmentLabel[currentEmployee.employmentType][locale]} />
            {manager && (
              <div className="flex items-center gap-2 border-t border-line pt-3">
                <Avatar name={manager.nameEn} color={manager.avatarColor} size={32} />
                <div>
                  <div className="text-xs text-ink-secondary">{t({ en: 'Manager', ar: 'المدير' }, locale)}</div>
                  <div className="text-sm font-medium text-ink">{locale === 'ar' ? manager.nameAr : manager.nameEn}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contact */}
        <div className="adpf-card p-5">
          <h3 className="mb-3 font-semibold text-ink">{t({ en: 'Contact', ar: 'التواصل' }, locale)}</h3>
          <div className="space-y-3 text-sm">
            <InfoRow icon={<Mail className="h-4 w-4" />} label={t({ en: 'Email', ar: 'البريد' }, locale)} value={currentEmployee.email} />
            <InfoRow icon={<Phone className="h-4 w-4" />} label={t({ en: 'Phone', ar: 'الهاتف' }, locale)} value={currentEmployee.phone} />
            <InfoRow icon={<MapPin className="h-4 w-4" />} label={t({ en: 'City', ar: 'المدينة' }, locale)} value={currentEmployee.city} />
            <InfoRow icon={<User className="h-4 w-4" />} label={t({ en: 'Nationality', ar: 'الجنسية' }, locale)} value={currentEmployee.nationality} />
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-primary-tint2 p-3 text-xs text-ink-secondary">
            <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <span>{t({ en: 'Employment data is authoritative from HR Core. To change contact details, submit an Update Personal Info request.', ar: 'بيانات التوظيف موثوقة من النظام الأساسي. لتغيير بيانات التواصل، قدّم طلب تحديث معلومات شخصية.' }, locale)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-ink-secondary">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-end font-medium text-ink">{value}</span>
    </div>
  );
}

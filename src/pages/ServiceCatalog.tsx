import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Clock, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader, EmptyState } from '../components/PageHeader';
import { getServiceIcon } from '../components/ui';
import { SERVICES } from '../data/seed';

export function ServiceCatalog() {
  const { session, locale } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'eligible'>('eligible');
  if (!session) return null;

  const services = useMemo(() => {
    if (filter === 'eligible') return SERVICES.filter((s) => s.roles.includes(session.role));
    return SERVICES;
  }, [filter, session.role]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'HR Services', ar: 'خدمات الموارد البشرية' }, locale)}
        subtitle={t({ en: 'Browse and submit requests for available HR services.', ar: 'تصفح وقدم طلبات الخدمات المتاحة.' }, locale)}
        icon={<Briefcase className="h-5 w-5 text-primary" />}
        actions={
          <div className="flex rounded-lg border border-line bg-white p-0.5">
            <button
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${filter === 'eligible' ? 'bg-primary-tint text-primary-dark' : 'text-ink-secondary'}`}
              onClick={() => setFilter('eligible')}
            >
              {t({ en: 'Available to you', ar: 'متاح لك' }, locale)}
            </button>
            <button
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${filter === 'all' ? 'bg-primary-tint text-primary-dark' : 'text-ink-secondary'}`}
              onClick={() => setFilter('all')}
            >
              {t({ en: 'All services', ar: 'كل الخدمات' }, locale)}
            </button>
          </div>
        }
      />

      {services.length === 0 ? (
        <EmptyState icon={<Briefcase className="h-6 w-6" />} title={t({ en: 'No services available', ar: 'لا توجد خدمات متاحة' }, locale)} message={t({ en: 'Your employment status does not grant access to any HR services at this time.', ar: 'حالة توظيفك لا تمنحك الوصول لأي خدمات موارد بشرية في الوقت الحالي.' }, locale)} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = getServiceIcon(service.icon);
            const eligible = service.roles.includes(session.role);
            return (
              <div key={service.id} className={`adpf-card flex flex-col p-5 transition ${eligible ? 'hover:shadow-pop' : 'opacity-60'}`}>
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-tint">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  {service.requiresApproval ? (
                    <span className="adpf-chip bg-amber-50 text-warning"><AlertCircle className="h-3 w-3" /> {t({ en: 'Approval required', ar: 'يتطلب موافقة' }, locale)}</span>
                  ) : (
                    <span className="adpf-chip bg-emerald-50 text-success"><CheckCircle2 className="h-3 w-3" /> {t({ en: 'No approval', ar: 'بدون موافقة' }, locale)}</span>
                  )}
                </div>
                <h3 className="font-semibold text-ink">{locale === 'ar' ? service.nameAr : service.nameEn}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-ink-secondary">{locale === 'ar' ? service.descAr : service.descEn}</p>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-ink-secondary">
                  <Clock className="h-3.5 w-3.5" />
                  {t({ en: 'Est. time', ar: 'الوقت المتوقع' }, locale)}: {service.estTime}
                </div>
                {eligible ? (
                  <button className="adpf-btn-primary mt-4 w-full justify-between" onClick={() => navigate(`/app/services/submit/${service.id}`)}>
                    <span className="flex items-center gap-2"><Briefcase className="h-4 w-4" /> {t({ en: 'Request', ar: 'طلب' }, locale)}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                ) : (
                  <div className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-center text-xs text-danger">
                    {t({ en: 'Not available for your role', ar: 'غير متاح لدورك' }, locale)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

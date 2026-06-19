import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Briefcase, ArrowRight, ArrowLeft, CheckCircle2, FileText, AlertCircle } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';
import { getServiceIcon, StatusChip } from '../components/ui';
import { SERVICES } from '../data/seed';
import type { HRRequest, RequestStatus } from '../types';

export function SubmitRequest() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { session, currentEmployee, locale, dispatch, generateRef, logAudit } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submittedRequest, setSubmittedRequest] = useState<HRRequest | null>(null);

  const service = SERVICES.find((s) => s.id === serviceId);
  if (!service || !session || !currentEmployee) {
    navigate('/app/services');
    return null;
  }

  const Icon = getServiceIcon(service.icon);

  const validateStep2 = () => {
    const errs: Record<string, boolean> = {};
    service.fields.forEach((f) => {
      if (f.required && !fields[f.key]?.trim()) errs[f.key] = true;
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 2 && !validateStep2()) return;
    setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
  };

  const handleSubmit = () => {
    const ref = generateRef(service.code);
    const now = new Date().toISOString();
    const initialStatus: RequestStatus = service.requiresApproval ? 'Submitted' : 'Submitted';
    const newRequest: HRRequest = {
      id: `r-${Date.now()}`,
      ref,
      serviceCode: service.code,
      serviceNameEn: service.nameEn,
      serviceNameAr: service.nameAr,
      requesterId: currentEmployee.id,
      requesterName: currentEmployee.nameEn,
      requesterNameAr: currentEmployee.nameAr,
      department: currentEmployee.department,
      status: initialStatus,
      submittedAt: now,
      updatedAt: now,
      assigneeId: service.requiresApproval ? currentEmployee.managerId ?? undefined : undefined,
      assigneeName: service.requiresApproval
        ? (currentEmployee.managerId ? (EMPLOYEES_BY_MANAGER[currentEmployee.managerId] ?? '') : '')
        : undefined,
      priority: 'medium',
      channel: 'web',
      fields,
      history: [
        { status: 'Submitted', timestamp: now, actor: currentEmployee.nameEn, actorRole: currentEmployee.role },
      ],
    };
    dispatch({ type: 'SUBMIT_REQUEST', request: newRequest });
    logAudit({
      user: currentEmployee.nameEn,
      userId: currentEmployee.id,
      role: currentEmployee.role,
      event: 'Submit HR Request',
      category: 'business',
      target: ref,
      outcome: 'success',
      component: 'HR Web',
      detail: `${service.nameEn} → Submitted.`,
    });
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: `n-${Date.now()}`,
        recipientId: currentEmployee.id,
        type: 'submitted',
        titleEn: 'Request submitted',
        titleAr: 'تم تقديم الطلب',
        bodyEn: `Your ${service.nameEn} (${ref}) was submitted successfully.`,
        bodyAr: `تم تقديم طلب ${service.nameAr} (${ref}) بنجاح.`,
        requestId: newRequest.id,
        createdAt: now,
        read: false,
        channels: ['in_app', 'mobile'],
      },
    });
    // notify manager if approval needed
    if (service.requiresApproval && currentEmployee.managerId) {
      dispatch({
        type: 'ADD_NOTIFICATION',
        notification: {
          id: `n-mgr-${Date.now()}`,
          recipientId: currentEmployee.managerId,
          type: 'approval_required',
          titleEn: `${service.nameEn} awaiting approval`,
          titleAr: `${service.nameAr} بانتظار الموافقة`,
          bodyEn: `${currentEmployee.nameEn} submitted ${service.nameEn} (${ref}).`,
          bodyAr: `${currentEmployee.nameAr} قدّم ${service.nameAr} (${ref}).`,
          requestId: newRequest.id,
          createdAt: now,
          read: false,
          channels: ['in_app', 'mobile'],
        },
      });
    }
    setSubmittedRequest(newRequest);
    setStep(4);
  };

  const steps = [
    t({ en: 'Select Service', ar: 'اختر الخدمة' }, locale),
    t({ en: 'Request Details', ar: 'تفاصيل الطلب' }, locale),
    t({ en: 'Review', ar: 'مراجعة' }, locale),
    t({ en: 'Submitted', ar: 'تم التقديم' }, locale),
  ];

  return (
    <div className="mx-auto max-w-2xl animate-fade-in">
      <PageHeader title={t({ en: 'Submit a Request', ar: 'تقديم طلب' }, locale)} subtitle={steps[step - 1]} icon={<Briefcase className="h-5 w-5 text-primary" />} />

      {/* Stepper */}
      <div className="mb-6 flex items-center">
        {steps.map((label, i) => {
          const n = i + 1;
          const done = step > n;
          const active = step === n;
          return (
            <div key={i} className="flex flex-1 items-center last:flex-none">
              <div className="flex items-center gap-2">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${done ? 'bg-success text-white' : active ? 'bg-primary text-white' : 'bg-slate-100 text-ink-secondary'}`}>
                  {done ? <CheckCircle2 className="h-4 w-4" /> : n}
                </div>
                <span className={`hidden text-xs font-medium sm:inline ${active ? 'text-primary-dark' : 'text-ink-secondary'}`}>{label}</span>
              </div>
              {i < steps.length - 1 && <div className={`mx-2 h-0.5 flex-1 rounded-full ${done ? 'bg-success' : 'bg-slate-200'}`} />}
            </div>
          );
        })}
      </div>

      <div className="adpf-card p-6">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-tint">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-ink">{locale === 'ar' ? service.nameAr : service.nameEn}</h3>
                <p className="text-sm text-ink-secondary">{locale === 'ar' ? service.descAr : service.descEn}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-lg bg-primary-tint2 p-4 text-sm">
              <div>
                <div className="text-xs text-ink-secondary">{t({ en: 'Est. time', ar: 'الوقت المتوقع' }, locale)}</div>
                <div className="font-semibold text-ink">{service.estTime}</div>
              </div>
              <div>
                <div className="text-xs text-ink-secondary">{t({ en: 'Approval', ar: 'الموافقة' }, locale)}</div>
                <div className="font-semibold text-ink">{service.requiresApproval ? t({ en: 'Required', ar: 'مطلوبة' }, locale) : t({ en: 'Not required', ar: 'غير مطلوبة' }, locale)}</div>
              </div>
            </div>
            <button className="adpf-btn-primary w-full justify-between" onClick={() => setStep(2)}>
              <span>{t({ en: 'Continue', ar: 'متابعة' }, locale)}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            {service.fields.map((field) => (
              <div key={field.key}>
                <label className="adpf-label" htmlFor={field.key}>
                  {locale === 'ar' ? field.labelAr : field.labelEn}
                  {field.required && <span className="text-danger"> *</span>}
                </label>
                {field.type === 'select' ? (
                  <select
                    id={field.key}
                    className="adpf-input"
                    value={fields[field.key] ?? ''}
                    onChange={(e) => { setFields((f) => ({ ...f, [field.key]: e.target.value })); setErrors((er) => ({ ...er, [field.key]: false })); }}
                  >
                    <option value="">{t({ en: 'Select…', ar: 'اختر…' }, locale)}</option>
                    {field.options?.map((o) => (
                      <option key={o.value} value={o.value}>{locale === 'ar' ? o.labelAr : o.labelEn}</option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    id={field.key}
                    className="adpf-input min-h-24"
                    placeholder={field.placeholderEn}
                    value={fields[field.key] ?? ''}
                    onChange={(e) => { setFields((f) => ({ ...f, [field.key]: e.target.value })); setErrors((er) => ({ ...er, [field.key]: false })); }}
                    rows={3}
                  />
                ) : (
                  <input
                    id={field.key}
                    type={field.type}
                    className="adpf-input"
                    placeholder={field.placeholderEn}
                    value={fields[field.key] ?? ''}
                    onChange={(e) => { setFields((f) => ({ ...f, [field.key]: e.target.value })); setErrors((er) => ({ ...er, [field.key]: false })); }}
                  />
                )}
                {errors[field.key] && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-danger"><AlertCircle className="h-3 w-3" /> {t({ en: 'This field is required', ar: 'هذا الحقل مطلوب' }, locale)}</p>
                )}
              </div>
            ))}
            <WizardFooter onBack={() => setStep(1)} onNext={handleNext} backLabel={t({ en: 'Back', ar: 'السابق' }, locale)} nextLabel={t({ en: 'Next', ar: 'التالي' }, locale)} />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="rounded-lg border border-line p-4">
              <div className="mb-3 flex items-center gap-3 border-b border-line pb-3">
                <Icon className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold text-ink">{locale === 'ar' ? service.nameAr : service.nameEn}</div>
                  <div className="text-xs text-ink-secondary">{service.code} · {service.estTime}</div>
                </div>
              </div>
              <dl className="space-y-2">
                {service.fields.map((f) => {
                  const val = fields[f.key];
                  const display = f.type === 'select' ? f.options?.find((o) => o.value === val)?.[locale === 'ar' ? 'labelAr' : 'labelEn'] ?? val : val;
                  return (
                    <div key={f.key} className="flex justify-between gap-4 text-sm">
                      <dt className="text-ink-secondary">{locale === 'ar' ? f.labelAr : f.labelEn}</dt>
                      <dd className="text-end font-medium text-ink">{display || '—'}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
            <div className="rounded-lg bg-primary-tint2 p-3 text-xs text-ink-secondary">
              {service.requiresApproval
                ? t({ en: 'This request will be routed to your line manager for approval.', ar: 'سيتم توجيه هذا الطلب إلى مديرك المباشر للموافقة.' }, locale)
                : t({ en: 'This request will proceed directly to processing — no approval required.', ar: 'سيمضي هذا الطلب مباشرة للمعالجة — بدون موافقة مطلوبة.' }, locale)}
            </div>
            <WizardFooter onBack={() => setStep(2)} onNext={handleSubmit} backLabel={t({ en: 'Back', ar: 'السابق' }, locale)} nextLabel={t({ en: 'Confirm and submit', ar: 'تأكيد وتقديم' }, locale)} primary />
          </div>
        )}

        {step === 4 && submittedRequest && (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-lg font-bold text-ink">{t({ en: 'Request submitted successfully', ar: 'تم تقديم الطلب بنجاح' }, locale)}</h2>
            <p className="mt-1 text-sm text-ink-secondary">{locale === 'ar' ? service.nameAr : service.nameEn}</p>
            <div className="mx-auto mt-5 max-w-xs rounded-lg bg-primary-tint2 p-4">
              <div className="text-xs text-ink-secondary">{t({ en: 'Your request reference', ar: 'مرجع طلبك' }, locale)}</div>
              <div className="mt-1 font-mono text-lg font-bold text-primary-dark">{submittedRequest.ref}</div>
              <div className="mt-2 flex justify-center"><StatusChip status={submittedRequest.status} locale={locale} /></div>
            </div>
            <div className="mx-auto mt-5 max-w-md rounded-lg border border-line p-4 text-start">
              <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink"><FileText className="h-4 w-4 text-primary" /> {t({ en: 'What happens next', ar: 'الخطوات التالية' }, locale)}</h4>
              <p className="text-xs leading-relaxed text-ink-secondary">
                {service.requiresApproval
                  ? t({ en: 'Your request has been routed to your line manager for approval. You will receive a notification when its status changes.', ar: 'تم توجيه طلبك إلى مديرك المباشر للموافقة. ستتلقى إشعاراً عند تغيّر حالته.' }, locale)
                  : t({ en: 'Your request has been routed for processing. You will receive a notification when it is completed.', ar: 'تم توجيه طلبك للمعالجة. ستتلقى إشعاراً عند اكتماله.' }, locale)}
              </p>
            </div>
            <div className="mt-6 flex justify-center gap-2">
              <button className="adpf-btn-primary" onClick={() => navigate(`/app/my-requests/${submittedRequest.id}`)}>
                {t({ en: 'View My Requests', ar: 'عرض طلباتي' }, locale)}
              </button>
              <button className="adpf-btn-secondary" onClick={() => navigate('/app/services')}>{t({ en: 'Submit another', ar: 'تقديم آخر' }, locale)}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WizardFooter({ onBack, onNext, backLabel, nextLabel, primary }: { onBack: () => void; onNext: () => void; backLabel: string; nextLabel: string; primary?: boolean }) {
  const { locale } = useApp();
  void locale;
  return (
    <div className="flex items-center justify-between pt-2">
      <button className="adpf-btn-secondary" onClick={onBack}>
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
        {backLabel}
      </button>
      <button className={`adpf-btn-primary ${!primary ? '' : ''}`} onClick={onNext}>
        {nextLabel}
        <ArrowRight className="h-4 w-4 rtl:rotate-180" />
      </button>
    </div>
  );
}

const EMPLOYEES_BY_MANAGER: Record<string, string> = {
  e2: 'Fatima Al Zaabi',
  e5: 'Omar Al Suwaidi',
  e10: 'Noura Al Mansouri',
};

import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FileText, Filter, ArrowRight, Clock, MessageSquare, User, AlertCircle, ChevronLeft } from 'lucide-react';
import { useApp, t, requestFlowFor } from '../store';
import { PageHeader, EmptyState } from '../components/PageHeader';
import { StatusChip, statusLabel } from '../components/ui';
import { SERVICES } from '../data/seed';
import type { RequestStatus } from '../types';

export function MyRequests() {
  const { session, requests, locale } = useApp();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  if (!session) return null;

  const mine = useMemo(
    () => requests.filter((r) => r.requesterId === session.employeeId),
    [requests, session.employeeId],
  );

  const filtered = mine.filter((r) => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (typeFilter !== 'all' && r.serviceCode !== typeFilter) return false;
    return true;
  });

  const types = Array.from(new Set(mine.map((r) => r.serviceCode)));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'My Requests', ar: 'طلباتي' }, locale)}
        subtitle={t({ en: 'Track the status and lifecycle of your HR requests.', ar: 'تابع حالة ودورة حياة طلباتك.' }, locale)}
        icon={<FileText className="h-5 w-5 text-primary" />}
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-ink-secondary" />
        <select className="adpf-input w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as RequestStatus | 'all')}>
          <option value="all">{t({ en: 'All statuses', ar: 'كل الحالات' }, locale)}</option>
          {(['Submitted', 'Validation', 'UnderReview', 'PendingApproval', 'Approved', 'Returned', 'Rejected', 'Processing', 'Completed', 'Closed'] as RequestStatus[]).map((s) => (
            <option key={s} value={s}>{statusLabel(s, locale)}</option>
          ))}
        </select>
        <select className="adpf-input w-auto" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="all">{t({ en: 'All types', ar: 'كل الأنواع' }, locale)}</option>
          {types.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<FileText className="h-6 w-6" />} title={t({ en: 'No requests found', ar: 'لم يتم العثور على طلبات' }, locale)} message={t({ en: 'Submit a new request from the HR Services catalog.', ar: 'قدم طلباً جديداً من كتالوج خدمات الموارد البشرية.' }, locale)} />
      ) : (
        <div className="adpf-card overflow-hidden">
          <div className="divide-y divide-line">
            {filtered.map((r) => {
              const service = SERVICES.find((s) => s.code === r.serviceCode);
              return (
                <button key={r.id} onClick={() => navigate(`/app/my-requests/${r.id}`)} className="flex w-full items-center gap-3 px-4 py-3.5 text-start transition hover:bg-primary-tint2 sm:px-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-ink">{locale === 'ar' ? r.serviceNameAr : r.serviceNameEn}</span>
                      {r.status === 'Returned' && <AlertCircle className="h-3.5 w-3.5 shrink-0 text-warning" />}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-ink-secondary">
                      <span className="font-mono">{r.ref}</span>
                      <span>·</span>
                      <span>{new Date(r.submittedAt).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      {service && <><span>·</span><span>{service.estTime}</span></>}
                    </div>
                  </div>
                  <StatusChip status={r.status} locale={locale} />
                  <ArrowRight className="hidden h-4 w-4 text-ink-secondary rtl:rotate-180 sm:block" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function RequestDetail() {
  const { requestId } = useParams<{ requestId: string }>();
  const { requests, locale, currentEmployee } = useApp();
  const navigate = useNavigate();

  const request = requests.find((r) => r.id === requestId);
  if (!request || !currentEmployee) {
    navigate('/app/my-requests');
    return null;
  }

  const service = SERVICES.find((s) => s.code === request.serviceCode);
  const flow = service ? requestFlowFor(service) : [];
  const isReturned = request.status === 'Returned';

  return (
    <div className="mx-auto max-w-3xl animate-fade-in">
      <button className="adpf-btn-ghost mb-4 -ms-2" onClick={() => navigate('/app/my-requests')}>
        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        {t({ en: 'Back to My Requests', ar: 'العودة لطلباتي' }, locale)}
      </button>

      <PageHeader
        title={locale === 'ar' ? request.serviceNameAr : request.serviceNameEn}
        subtitle={request.ref}
        icon={<FileText className="h-5 w-5 text-primary" />}
        actions={<StatusChip status={request.status} locale={locale} />}
      />

      {/* Returned banner */}
      {isReturned && (
        <div className="mb-4 flex items-start gap-3 rounded-xl border border-warning/30 bg-amber-50 p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
          <div>
            <h4 className="text-sm font-semibold text-warning">{t({ en: 'More information required', ar: 'مطلوب معلومات إضافية' }, locale)}</h4>
            <p className="mt-1 text-sm text-ink">{request.history[request.history.length - 1]?.comment}</p>
            <button className="adpf-btn-secondary mt-3" onClick={() => navigate('/app/services')}>
              {t({ en: 'Update this request', ar: 'تحديث هذا الطلب' }, locale)}
            </button>
          </div>
        </div>
      )}

      {/* Lifecycle timeline */}
      <div className="adpf-card mb-4 p-5">
        <h3 className="mb-4 font-semibold text-ink">{t({ en: 'Request Lifecycle', ar: 'دورة حياة الطلب' }, locale)}</h3>
        <LifecycleTimeline flow={flow} currentStatus={request.status} history={request.history} isReturned={isReturned} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Details */}
        <div className="adpf-card p-5">
          <h3 className="mb-3 font-semibold text-ink">{t({ en: 'Request Details', ar: 'تفاصيل الطلب' }, locale)}</h3>
          <dl className="space-y-2.5 text-sm">
            {service?.fields.map((f) => {
              const val = request.fields[f.key];
              const display = f.type === 'select' ? f.options?.find((o) => o.value === val)?.[locale === 'ar' ? 'labelAr' : 'labelEn'] ?? val : val;
              return (
                <div key={f.key} className="flex justify-between gap-3">
                  <dt className="text-ink-secondary">{locale === 'ar' ? f.labelAr : f.labelEn}</dt>
                  <dd className="text-end font-medium text-ink">{display || '—'}</dd>
                </div>
              );
            })}
          </dl>
        </div>

        {/* Meta */}
        <div className="adpf-card p-5">
          <h3 className="mb-3 font-semibold text-ink">{t({ en: 'Information', ar: 'المعلومات' }, locale)}</h3>
          <dl className="space-y-2.5 text-sm">
            <Row label={t({ en: 'Reference', ar: 'المرجع' }, locale)} value={<span className="font-mono">{request.ref}</span>} />
            <Row label={t({ en: 'Submitted', ar: 'تم التقديم' }, locale)} value={new Date(request.submittedAt).toLocaleString(locale === 'ar' ? 'ar-AE' : 'en-GB')} />
            <Row label={t({ en: 'Updated', ar: 'آخر تحديث' }, locale)} value={new Date(request.updatedAt).toLocaleString(locale === 'ar' ? 'ar-AE' : 'en-GB')} />
            <Row label={t({ en: 'Channel', ar: 'القناة' }, locale)} value={request.channel} />
            {request.assigneeName && <Row label={t({ en: 'Assignee', ar: 'المسؤول' }, locale)} value={request.assigneeName} />}
          </dl>
        </div>
      </div>

      {/* History */}
      <div className="adpf-card mt-4 p-5">
        <h3 className="mb-4 font-semibold text-ink">{t({ en: 'History', ar: 'السجل' }, locale)}</h3>
        <div className="space-y-4">
          {request.history.map((h, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={`h-2.5 w-2.5 rounded-full ${i === request.history.length - 1 ? 'bg-primary' : 'bg-slate-300'}`} />
                {i < request.history.length - 1 && <div className="h-full w-px flex-1 bg-slate-200" />}
              </div>
              <div className="-mt-0.5 pb-4">
                <div className="flex items-center gap-2">
                  <StatusChip status={h.status} locale={locale} />
                  <span className="text-xs text-ink-secondary">{new Date(h.timestamp).toLocaleString(locale === 'ar' ? 'ar-AE' : 'en-GB')}</span>
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-ink-secondary">
                  <span className="flex items-center gap-1"><User className="h-3 w-3" /> {h.actor}</span>
                </div>
                {h.comment && (
                  <div className="mt-2 flex items-start gap-2 rounded-lg bg-primary-tint2 px-3 py-2 text-sm text-ink">
                    <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-secondary" />
                    <span>{h.comment}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-ink-secondary">{label}</dt>
      <dd className="text-end font-medium text-ink">{value}</dd>
    </div>
  );
}

function LifecycleTimeline({ flow, currentStatus, history, isReturned }: { flow: RequestStatus[]; currentStatus: RequestStatus; history: import('../types').RequestHistoryEntry[]; isReturned: boolean }) {
  const { locale } = useApp();
  const reached = new Set(history.map((h) => h.status));
  if (isReturned) reached.add('Returned');
  if (currentStatus === 'Rejected') reached.add('Rejected');
  const currentIdx = flow.indexOf(currentStatus);

  return (
    <div className="flex flex-wrap items-center gap-1">
      {flow.map((status, i) => {
        const done = reached.has(status) || (currentIdx >= 0 && i < currentIdx);
        const isCurrent = status === currentStatus;
        const isRejectedBranch = status === 'Rejected';
        const rejected = currentStatus === 'Rejected' && isRejectedBranch;
        return (
          <div key={status} className="flex items-center gap-1">
            <div className={`flex flex-col items-center gap-1 ${isRejectedBranch ? 'opacity-100' : ''}`}>
              <div className={`flex h-7 items-center rounded-full px-2.5 text-[11px] font-semibold transition ${rejected ? 'bg-danger text-white' : isCurrent ? 'bg-primary text-white' : done ? 'bg-success/10 text-success' : 'bg-slate-100 text-ink-muted'}`}>
                {statusLabel(status, locale)}
              </div>
            </div>
            {i < flow.length - 1 && <div className={`h-0.5 w-3 ${done ? 'bg-success' : 'bg-slate-200'}`} />}
          </div>
        );
      })}
      {isReturned && (
        <div className="ms-2 flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-warning">
          <Clock className="me-1 h-3 w-3" /> {statusLabel('Returned', locale)}
        </div>
      )}
    </div>
  );
}

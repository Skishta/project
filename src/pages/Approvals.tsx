import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckSquare, Check, X, CornerUpLeft, ChevronLeft, AlertCircle } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader, EmptyState } from '../components/PageHeader';
import { Avatar, StatusChip } from '../components/ui';
import { EMPLOYEES } from '../data/seed';
import type { HRRequest, RequestStatus } from '../types';

export function Approvals() {
  const { requestId } = useParams<{ requestId: string }>();
  if (requestId) return <ApprovalDetail requestId={requestId} />;
  return <ApprovalList />;
}

function ApprovalList() {
  const { session, requests, locale, dispatch } = useApp();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<'pending' | 'all'>('pending');
  if (!session) return null;

  // Manager sees requests assigned to them and pending approval; HR sees processing queue
  const isManager = session.role === 'manager';

  const queue = useMemo(() => {
    let list = requests;
    if (isManager) {
      list = list.filter((r) => r.assigneeId === session.employeeId);
    }
    if (filter === 'pending') {
      list = list.filter((r) => isManager ? r.status === 'PendingApproval' : ['Submitted', 'Validation', 'UnderReview', 'Processing'].includes(r.status));
    }
    return list;
  }, [requests, session.employeeId, isManager, filter]);

  const toggleSelect = (id: string) => {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const bulkApprove = () => {
    const approver = EMPLOYEES.find((e) => e.id === session.employeeId)!;
    selected.forEach((id) => {
      const r = requests.find((x) => x.id === id);
      if (!r) return;
      advanceTo(dispatch, id, 'Approved', approver, t({ en: 'Bulk approved.', ar: 'موافقة جماعية.' }, locale), r);
      notifyBoth(dispatch, r, approver, 'approved');
    });
    setSelected(new Set());
  };

  const bulkApprovable = isManager && selected.size > 0 && Array.from(selected).every((id) => {
    const r = requests.find((x) => x.id === id);
    return r && r.status === 'PendingApproval' && (r.serviceCode === 'EMP' || r.serviceCode === 'SAL' || r.serviceCode === 'EXP' || !r.fields.days);
  });

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'Approvals', ar: 'الموافقات' }, locale)}
        subtitle={isManager ? t({ en: 'Review requests from your team awaiting your decision.', ar: 'راجع طلبات فريقك بانتظار قرارك.' }, locale) : t({ en: 'Operational queue for HR processing.', ar: 'قائمة العمليات لمعالجة الموارد البشرية.' }, locale)}
        icon={<CheckSquare className="h-5 w-5 text-primary" />}
        actions={
          <div className="flex rounded-lg border border-line bg-white p-0.5">
            <button className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${filter === 'pending' ? 'bg-primary-tint text-primary-dark' : 'text-ink-secondary'}`} onClick={() => setFilter('pending')}>{t({ en: 'Pending', ar: 'معلقة' }, locale)}</button>
            <button className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${filter === 'all' ? 'bg-primary-tint text-primary-dark' : 'text-ink-secondary'}`} onClick={() => setFilter('all')}>{t({ en: 'All', ar: 'الكل' }, locale)}</button>
          </div>
        }
      />

      {bulkApprovable && (
        <div className="mb-4 flex items-center justify-between rounded-xl bg-primary-tint2 px-4 py-3">
          <span className="text-sm text-primary-dark">{selected.size} {t({ en: 'selected for bulk approval', ar: 'محدد للموافقة الجماعية' }, locale)}</span>
          <button className="adpf-btn-primary" onClick={bulkApprove}>
            <Check className="h-4 w-4" />
            {t({ en: 'Approve selected', ar: 'موافقة على المحدد' }, locale)}
          </button>
        </div>
      )}

      {queue.length === 0 ? (
        <EmptyState icon={<CheckSquare className="h-6 w-6" />} title={t({ en: 'No pending approvals', ar: 'لا توجد موافقات معلقة' }, locale)} message={t({ en: 'Your queue is empty. New requests will appear here.', ar: 'قائمتك فارغة. ستظهر الطلبات الجديدة هنا.' }, locale)} />
      ) : (
        <div className="space-y-2">
          {queue.map((r) => {
            const emp = EMPLOYEES.find((e) => e.id === r.requesterId);
            const canBulk = isManager && r.status === 'PendingApproval';
            return (
              <div key={r.id} className={`adpf-card flex items-center gap-3 p-4 transition hover:shadow-card ${selected.has(r.id) ? 'ring-1 ring-primary' : ''}`}>
                {canBulk && (
                  <input type="checkbox" className="h-4 w-4 rounded accent-primary" checked={selected.has(r.id)} onChange={() => toggleSelect(r.id)} aria-label="Select" />
                )}
                {emp && <Avatar name={emp.nameEn} color={emp.avatarColor} size={40} />}
                <button className="flex min-w-0 flex-1 text-start" onClick={() => navigate(`/app/approvals/${r.id}`)}>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-ink">{locale === 'ar' ? r.serviceNameAr : r.serviceNameEn}</span>
                      {r.priority === 'high' && <span className="adpf-chip bg-red-50 text-danger">High</span>}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-ink-secondary">{locale === 'ar' ? r.requesterNameAr : r.requesterName} · {r.ref} · {new Date(r.submittedAt).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-GB', { day: 'numeric', month: 'short' })}</div>
                  </div>
                </button>
                <StatusChip status={r.status} locale={locale} />
                <button className="adpf-btn-secondary px-3 py-2 text-xs" onClick={() => navigate(`/app/approvals/${r.id}`)}>
                  {t({ en: 'Review', ar: 'مراجعة' }, locale)}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ApprovalDetail({ requestId }: { requestId: string }) {
  const { requests, locale, session, dispatch, currentEmployee } = useApp();
  const navigate = useNavigate();
  const [decision, setDecision] = useState<'approve' | 'reject' | 'return' | null>(null);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const request = requests.find((r) => r.id === requestId);
  if (!request || !session || !currentEmployee) {
    navigate('/app/approvals');
    return null;
  }

  const canDecide = session.role === 'manager' && request.status === 'PendingApproval' && request.assigneeId === session.employeeId;
  const canProcess = session.role === 'hr' && ['Submitted', 'Processing', 'Approved'].includes(request.status);

  const submitDecision = (outcome: 'approve' | 'reject' | 'return') => {
    if ((outcome === 'reject' || outcome === 'return') && !comment.trim()) {
      setError(t({ en: 'A comment is required for this decision.', ar: 'التعليق مطلوب لهذا القرار.' }, locale));
      return;
    }
    setError('');
    const approver = currentEmployee;
    let status: RequestStatus;
    let notifType: 'approved' | 'rejected' | 'info_required';
    let notifTitle: string;
    let notifTitleAr: string;
    if (outcome === 'approve') {
      status = 'Approved';
      notifType = 'approved';
      notifTitle = 'Your request was approved';
      notifTitleAr = 'تمت الموافقة على طلبك';
    } else if (outcome === 'reject') {
      status = 'Rejected';
      notifType = 'rejected';
      notifTitle = 'Your request was rejected';
      notifTitleAr = 'تم رفض طلبك';
    } else {
      status = 'Returned';
      notifType = 'info_required';
      notifTitle = 'More information required';
      notifTitleAr = 'مطلوب معلومات إضافية';
    }
    advanceTo(dispatch, request.id, status, approver, comment.trim() || undefined, request);
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: `n-${Date.now()}`,
        recipientId: request.requesterId,
        type: notifType,
        titleEn: notifTitle,
        titleAr: notifTitleAr,
        bodyEn: `${request.serviceNameEn} (${request.ref}). ${comment.trim() || ''}`.trim(),
        bodyAr: `${request.serviceNameAr} (${request.ref}). ${comment.trim() || ''}`.trim(),
        requestId: request.id,
        createdAt: new Date().toISOString(),
        read: false,
        channels: ['in_app', 'mobile', 'email'],
      },
    });
    navigate('/app/approvals');
  };

  const processComplete = () => {
    advanceTo(dispatch, request.id, 'Completed', currentEmployee, t({ en: 'Request processed and completed.', ar: 'تمت معالجة الطلب وإكماله.' }, locale), request);
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: `n-${Date.now()}`,
        recipientId: request.requesterId,
        type: 'completed',
        titleEn: 'Request completed',
        titleAr: 'اكتمل الطلب',
        bodyEn: `${request.serviceNameEn} (${request.ref}) has been completed.`,
        bodyAr: `اكتمل ${request.serviceNameAr} (${request.ref}).`,
        requestId: request.id,
        createdAt: new Date().toISOString(),
        read: false,
        channels: ['in_app', 'email'],
      },
    });
    navigate('/app/approvals');
  };

  return (
    <div className="mx-auto max-w-2xl animate-fade-in">
      <button className="adpf-btn-ghost mb-4 -ms-2" onClick={() => navigate('/app/approvals')}>
        <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        {t({ en: 'Back to Approvals', ar: 'العودة للموافقات' }, locale)}
      </button>
      <PageHeader title={locale === 'ar' ? request.serviceNameAr : request.serviceNameEn} subtitle={request.ref} icon={<CheckSquare className="h-5 w-5 text-primary" />} actions={<StatusChip status={request.status} locale={locale} />} />

      <div className="adpf-card mb-4 p-5">
        <h3 className="mb-3 font-semibold text-ink">{t({ en: 'Request Summary', ar: 'ملخص الطلب' }, locale)}</h3>
        <dl className="space-y-2.5 text-sm">
          <Row label={t({ en: 'Requester', ar: 'مقدم الطلب' }, locale)} value={locale === 'ar' ? request.requesterNameAr : request.requesterName} />
          <Row label={t({ en: 'Department', ar: 'الإدارة' }, locale)} value={request.department} />
          <Row label={t({ en: 'Submitted', ar: 'تم التقديم' }, locale)} value={new Date(request.submittedAt).toLocaleString(locale === 'ar' ? 'ar-AE' : 'en-GB')} />
          {request.assigneeName && <Row label={t({ en: 'Assignee', ar: 'المسؤول' }, locale)} value={request.assigneeName} />}
        </dl>
        <div className="mt-4 border-t border-line pt-4">
          <h4 className="mb-2 text-xs font-semibold uppercase text-ink-secondary">{t({ en: 'Details', ar: 'التفاصيل' }, locale)}</h4>
          <dl className="space-y-2 text-sm">
            {Object.entries(request.fields).map(([k, v]) => (
              <Row key={k} label={k} value={v} />
            ))}
          </dl>
        </div>
      </div>

      {(canDecide || canProcess) && (
        <div className="adpf-card p-5">
          <h3 className="mb-4 font-semibold text-ink">{canDecide ? t({ en: 'Decision', ar: 'القرار' }, locale) : t({ en: 'Process', ar: 'معالجة' }, locale)}</h3>
          {session.role === 'manager' && session.employeeId !== request.assigneeId && (
            <div className="mb-3 flex items-start gap-2 rounded-lg bg-primary-tint2 px-3 py-2 text-xs text-primary-dark">
              <CornerUpLeft className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {t({ en: 'Delegated approval — you are acting on behalf of the line manager under delegated authority.', ar: 'موافقة بالتفويض — أنت تتصرف نيابة عن المدير المباشر بتفويض السلطة.' }, locale)}
            </div>
          )}
          {canDecide && (
            <div className="mb-4 grid grid-cols-3 gap-2">
              <button className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 text-sm font-medium transition ${decision === 'approve' ? 'border-success bg-emerald-50 text-success' : 'border-line text-ink-secondary hover:border-success'}`} onClick={() => { setDecision('approve'); setError(''); }}>
                <Check className="h-5 w-5" /> {t({ en: 'Approve', ar: 'موافقة' }, locale)}
              </button>
              <button className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 text-sm font-medium transition ${decision === 'reject' ? 'border-danger bg-red-50 text-danger' : 'border-line text-ink-secondary hover:border-danger'}`} onClick={() => { setDecision('reject'); setError(''); }}>
                <X className="h-5 w-5" /> {t({ en: 'Reject', ar: 'رفض' }, locale)}
              </button>
              <button className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 text-sm font-medium transition ${decision === 'return' ? 'border-warning bg-amber-50 text-warning' : 'border-line text-ink-secondary hover:border-warning'}`} onClick={() => { setDecision('return'); setError(''); }}>
                <CornerUpLeft className="h-5 w-5" /> {t({ en: 'Return', ar: 'إرجاع' }, locale)}
              </button>
            </div>
          )}

          {decision && decision !== 'approve' && (
            <div className="mb-3">
              <label className="adpf-label">{t({ en: 'Comment', ar: 'تعليق' }, locale)} <span className="text-danger">*</span></label>
              <textarea className="adpf-input min-h-20" value={comment} onChange={(e) => { setComment(e.target.value); setError(''); }} placeholder={decision === 'return' ? t({ en: 'Explain what information is required…', ar: 'اشرح المعلومات المطلوبة…' }, locale) : t({ en: 'Reason for rejection…', ar: 'سبب الرفض…' }, locale)} />
            </div>
          )}
          {error && <div className="mb-3 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-danger"><AlertCircle className="h-4 w-4" /> {error}</div>}

          {canDecide && decision && (
            <button className="adpf-btn-primary w-full" onClick={() => submitDecision(decision)}>
              {decision === 'approve' ? t({ en: 'Confirm Approval', ar: 'تأكيد الموافقة' }, locale) : decision === 'reject' ? t({ en: 'Confirm Rejection', ar: 'تأكيد الرفض' }, locale) : t({ en: 'Return for Info', ar: 'إرجاع للمعلومات' }, locale)}
            </button>
          )}
          {canProcess && (
            <div className="space-y-2">
              {request.status !== 'Processing' && <button className="adpf-btn-secondary w-full" onClick={() => advanceTo(dispatch, request.id, 'Processing', currentEmployee, 'Taken into processing.', request)}>{t({ en: 'Start Processing', ar: 'بدء المعالجة' }, locale)}</button>}
              <button className="adpf-btn-primary w-full" onClick={processComplete}>{t({ en: 'Mark Completed', ar: 'تعليم كمكتمل' }, locale)}</button>
            </div>
          )}
        </div>
      )}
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

function advanceTo(dispatch: ReturnType<typeof useApp>['dispatch'], id: string, status: RequestStatus, actor: import('../types').Employee, comment?: string, request?: HRRequest) {
  if (!request) return;
  dispatch({ type: 'ADVANCE_REQUEST', id, status, actor, comment, assigneeName: status === 'Approved' ? actor.nameEn : request.assigneeName });
  dispatch({
    type: 'ADD_AUDIT',
    event: {
      id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      user: actor.nameEn,
      userId: actor.id,
      role: actor.role,
      event: `Request Decision — ${status}`,
      category: 'business',
      target: request.ref,
      outcome: 'success',
      component: 'HR Web',
      detail: comment || `Status advanced to ${status}.`,
    },
  });
}

function notifyBoth(dispatch: ReturnType<typeof useApp>['dispatch'], request: HRRequest, approver: import('../types').Employee, type: 'approved' | 'rejected') {
  void approver;
  void type;
  void request;
  void dispatch;
}

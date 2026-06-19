import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, Mail, Smartphone, MessageSquare, Inbox } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader, EmptyState } from '../components/PageHeader';

const TYPE_ICONS: Record<string, typeof Bell> = {
  submitted: Inbox,
  approval_required: Bell,
  approved: CheckCheck,
  rejected: Bell,
  info_required: MessageSquare,
  completed: CheckCheck,
  accepted: CheckCheck,
  info: Mail,
};

export function NotificationsPage() {
  const { session, notifications, locale, dispatch } = useApp();
  const navigate = useNavigate();
  if (!session) return null;

  const mine = useMemo(
    () => notifications
      .filter((n) => n.recipientId === session.employeeId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [notifications, session.employeeId],
  );

  return (
    <div className="mx-auto max-w-2xl animate-fade-in">
      <PageHeader
        title={t({ en: 'Notifications', ar: 'الإشعارات' }, locale)}
        subtitle={t({ en: 'Business events across your requests and approvals.', ar: 'أحداث الأعمال عبر طلباتك وموافقاتك.' }, locale)}
        icon={<Bell className="h-5 w-5 text-primary" />}
        actions={
          mine.some((n) => !n.read) ? (
            <button className="adpf-btn-secondary" onClick={() => dispatch({ type: 'MARK_ALL_READ', recipientId: session.employeeId })}>
              <CheckCheck className="h-4 w-4" />
              {t({ en: 'Mark all as read', ar: 'تعليم الكل كمقروء' }, locale)}
            </button>
          ) : undefined
        }
      />

      {mine.length === 0 ? (
        <EmptyState icon={<Bell className="h-6 w-6" />} title={t({ en: 'No notifications', ar: 'لا توجد إشعارات' }, locale)} message={t({ en: 'You will receive notifications when your requests change status.', ar: 'ستتلقى إشعارات عند تغيّر حالة طلباتك.' }, locale)} />
      ) : (
        <div className="space-y-2">
          {mine.map((n) => {
            const Icon = TYPE_ICONS[n.type] ?? Bell;
            return (
              <button
                key={n.id}
                onClick={() => {
                  dispatch({ type: 'MARK_NOTIFICATION_READ', id: n.id });
                  if (n.requestId) navigate(`/app/my-requests/${n.requestId}`);
                }}
                className={`adpf-card flex w-full items-start gap-3 p-4 text-start transition hover:shadow-pop ${!n.read ? 'border-primary/40 bg-primary-tint2/40' : ''}`}
              >
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${!n.read ? 'bg-primary text-white' : 'bg-slate-100 text-ink-secondary'}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ink">{locale === 'ar' ? n.titleAr : n.titleEn}</span>
                    {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />}
                  </div>
                  <p className="mt-0.5 text-sm text-ink-secondary">{locale === 'ar' ? n.bodyAr : n.bodyEn}</p>
                  <div className="mt-2 flex items-center gap-3 text-[11px] text-ink-muted">
                    <span>{new Date(n.createdAt).toLocaleString(locale === 'ar' ? 'ar-AE' : 'en-GB')}</span>
                    <div className="flex items-center gap-1.5">
                      {n.channels.map((ch) => (
                        <span key={ch} className="flex items-center gap-0.5 rounded bg-slate-100 px-1.5 py-0.5">
                          {ch === 'email' && <Mail className="h-2.5 w-2.5" />}
                          {ch === 'mobile' && <Smartphone className="h-2.5 w-2.5" />}
                          {ch === 'sms' && <MessageSquare className="h-2.5 w-2.5" />}
                          {ch === 'in_app' && <Inbox className="h-2.5 w-2.5" />}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

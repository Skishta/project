import type { RequestStatus, AccessState } from '../types';
import {
  Calendar, Heart, Clock, FileText, Wallet, Award, User, HelpCircle,
  Banknote, Landmark, type LucideIcon,
} from 'lucide-react';

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  calendar: Calendar,
  heart: Heart,
  clock: Clock,
  file: FileText,
  wallet: Wallet,
  award: Award,
  user: User,
  help: HelpCircle,
  banknote: Banknote,
  landmark: Landmark,
};

export function getServiceIcon(name: string): LucideIcon {
  return SERVICE_ICONS[name] ?? FileText;
}

const STATUS_STYLES: Record<RequestStatus, { bg: string; text: string; dot: string }> = {
  Draft: { bg: 'bg-slate-100', text: 'text-slate-700', dot: 'bg-slate-400' },
  Submitted: { bg: 'bg-blue-50', text: 'text-info', dot: 'bg-info' },
  Validation: { bg: 'bg-blue-50', text: 'text-info', dot: 'bg-info' },
  UnderReview: { bg: 'bg-blue-50', text: 'text-info', dot: 'bg-info' },
  PendingApproval: { bg: 'bg-amber-50', text: 'text-warning', dot: 'bg-warning' },
  Approved: { bg: 'bg-emerald-50', text: 'text-success', dot: 'bg-success' },
  Returned: { bg: 'bg-amber-50', text: 'text-warning', dot: 'bg-warning' },
  Rejected: { bg: 'bg-red-50', text: 'text-danger', dot: 'bg-danger' },
  Processing: { bg: 'bg-blue-50', text: 'text-info', dot: 'bg-info' },
  Completed: { bg: 'bg-emerald-50', text: 'text-success', dot: 'bg-success' },
  Closed: { bg: 'bg-slate-100', text: 'text-neutral', dot: 'bg-neutral' },
};

const STATUS_LABEL_EN: Record<RequestStatus, string> = {
  Draft: 'Draft',
  Submitted: 'Submitted',
  Validation: 'In Validation',
  UnderReview: 'Under Review',
  PendingApproval: 'Pending Approval',
  Approved: 'Approved',
  Returned: 'Returned',
  Rejected: 'Rejected',
  Processing: 'Processing',
  Completed: 'Completed',
  Closed: 'Closed',
};

const STATUS_LABEL_AR: Record<RequestStatus, string> = {
  Draft: 'مسودة',
  Submitted: 'تم التقديم',
  Validation: 'قيد التحقق',
  UnderReview: 'قيد المراجعة',
  PendingApproval: 'بانتظار الموافقة',
  Approved: 'موافق عليه',
  Returned: 'مُعاد',
  Rejected: 'مرفوض',
  Processing: 'قيد المعالجة',
  Completed: 'مكتمل',
  Closed: 'مغلق',
};

export function StatusChip({ status, locale }: { status: RequestStatus; locale: 'en' | 'ar' }) {
  const s = STATUS_STYLES[status];
  return (
    <span className={`adpf-chip ${s.bg} ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {locale === 'ar' ? STATUS_LABEL_AR[status] : STATUS_LABEL_EN[status]}
    </span>
  );
}

export function statusLabel(status: RequestStatus, locale: 'en' | 'ar'): string {
  return locale === 'ar' ? STATUS_LABEL_AR[status] : STATUS_LABEL_EN[status];
}

const ACCESS_STYLES: Record<AccessState, { bg: string; text: string; dot: string }> = {
  Created: { bg: 'bg-slate-100', text: 'text-slate-700', dot: 'bg-slate-400' },
  Active: { bg: 'bg-emerald-50', text: 'text-success', dot: 'bg-success' },
  Updated: { bg: 'bg-blue-50', text: 'text-info', dot: 'bg-info' },
  Suspended: { bg: 'bg-amber-50', text: 'text-warning', dot: 'bg-warning' },
  RetireeAccess: { bg: 'bg-violet-50', text: 'text-violet-700', dot: 'bg-violet-500' },
  AffiliatedAccess: { bg: 'bg-cyan-50', text: 'text-cyan-700', dot: 'bg-cyan-500' },
  LimitedActive: { bg: 'bg-amber-50', text: 'text-warning', dot: 'bg-warning' },
  Revoked: { bg: 'bg-red-50', text: 'text-danger', dot: 'bg-danger' },
  Expired: { bg: 'bg-slate-100', text: 'text-neutral', dot: 'bg-neutral' },
  Terminated: { bg: 'bg-red-50', text: 'text-danger', dot: 'bg-danger' },
};

export function AccessStateChip({ state }: { state: AccessState }) {
  const s = ACCESS_STYLES[state];
  return (
    <span className={`adpf-chip ${s.bg} ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {state}
    </span>
  );
}

export function Avatar({ name, color, size = 36 }: { name: string; color: string; size?: number }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{ backgroundColor: color, width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  );
}

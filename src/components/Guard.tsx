import { useEffect, type ReactNode } from 'react';
import { ShieldX } from 'lucide-react';
import { useApp, t } from '../store';
import { can } from '../rbac';
import type { Capability } from '../rbac';
import type { Role } from '../types';

export function Guard({ cap, children }: { cap: Capability; children: ReactNode }) {
  const { session, locale, logAudit, currentEmployee } = useApp();

  useEffect(() => {
    if (session && !can(session.role, cap)) {
      logAudit({
        user: currentEmployee?.nameEn ?? 'unknown',
        userId: session.employeeId,
        role: session.role as Role,
        event: 'Access Denied',
        category: 'access',
        target: `Route: ${cap}`,
        outcome: 'denied',
        component: 'USIP',
        detail: `Attempted to access ${cap} without required capability.`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, cap]);

  if (!session) return null;

  if (!can(session.role, cap)) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center py-20 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
          <ShieldX className="h-8 w-8 text-danger" />
        </div>
        <h1 className="text-xl font-bold text-ink">{t({ en: 'Access denied', ar: 'تم رفض الوصول' }, locale)}</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {t({ en: 'You do not have access to this area. The attempt has been logged to the audit trail.', ar: 'لا تملك صلاحية الوصول إلى هذه المنطقة. تم تسجيل المحاولة في سجل التدقيق.' }, locale)}
        </p>
      </div>
    );
  }

  return <>{children}</>;
}

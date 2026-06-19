import { useState } from 'react';
import { Map, Shapes, Workflow, Users as UsersIcon, GitBranch } from 'lucide-react';
import { useApp, t } from '../store';
import { PageHeader } from '../components/PageHeader';

type DiagramId = 'context' | 'process' | 'usecases' | 'lifecycles';

export function Blueprint() {
  const { locale } = useApp();
  const [active, setActive] = useState<DiagramId>('context');

  const tabs: { id: DiagramId; label: { en: string; ar: string }; icon: typeof Map }[] = [
    { id: 'context', label: { en: 'DGM-01 System Context', ar: 'DGM-01 سياق النظام' }, icon: Shapes },
    { id: 'process', label: { en: 'DGM-02 Business Process', ar: 'DGM-02 العملية التجارية' }, icon: Workflow },
    { id: 'usecases', label: { en: 'DGM-03 Use Cases', ar: 'DGM-03 حالات الاستخدام' }, icon: UsersIcon },
    { id: 'lifecycles', label: { en: 'DGM-04 Lifecycles', ar: 'DGM-04 دورات الحياة' }, icon: GitBranch },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t({ en: 'Solution Blueprint', ar: 'مخطط الحل' }, locale)}
        subtitle={t({ en: 'Stakeholder architecture view — interactive recreations of DGM-01 through DGM-04.', ar: 'عرض البنية لأصحاب المصلحة — إعادة إنشاء تفاعلية للمخططات DGM-01 إلى DGM-04.' }, locale)}
        icon={<Map className="h-5 w-5 text-primary" />}
      />

      <div className="mb-5 flex flex-wrap gap-1.5">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            onClick={() => setActive(tb.id)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${active === tb.id ? 'bg-primary text-white' : 'bg-white text-ink-secondary border border-line hover:bg-primary-tint2'}`}
          >
            <tb.icon className="h-4 w-4" />
            {t(tb.label, locale)}
          </button>
        ))}
      </div>

      <div className="adpf-card p-6">
        {active === 'context' && <SystemContextDiagram locale={locale} />}
        {active === 'process' && <BusinessProcessDiagram locale={locale} />}
        {active === 'usecases' && <UseCasesDiagram locale={locale} />}
        {active === 'lifecycles' && <LifecyclesDiagram locale={locale} />}
      </div>
    </div>
  );
}

function SystemContextDiagram({ locale }: { locale: 'en' | 'ar' }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-secondary">
        {t({ en: 'Nine user roles access the HR Web/Mobile app exclusively through USIP, which performs authentication + role-based authorization on every session. The HR Core System is the system of record. Identity Mgmt governs the joiner/mover/leaver lifecycle. Audit & Monitoring is cross-cutting — every component emits events to it.', ar: 'تسعة أدوار تصل إلى تطبيق الموارد البشرية حصرياً عبر منصة الدخول الموحدة التي تقوم بالمصادقة والتفويض حسب الدور في كل جلسة. النظام الأساسي هو مصدر بيانات الموظف. إدارة الهوية تحكم دورة حياة الوصول. التدقيق والمراقبة شامل لكل المكونات.' }, locale)}
      </p>
      <svg viewBox="0 0 900 520" className="w-full">
        {/* Users */}
        <g>
          <rect x="30" y="200" width="150" height="120" rx="10" fill="#E8F5EF" stroke="#269D6A" strokeWidth="2" />
          <text x="105" y="250" textAnchor="middle" className="fill-primary-dark font-semibold" fontSize="13">9 User Roles</text>
          <text x="105" y="270" textAnchor="middle" className="fill-ink-secondary" fontSize="10">Employee, Manager, HR,</text>
          <text x="105" y="284" textAnchor="middle" className="fill-ink-secondary" fontSize="10">Retiree, Affiliated,</text>
          <text x="105" y="298" textAnchor="middle" className="fill-ink-secondary" fontSize="10">Admins, Auditor</text>
        </g>
        {/* USIP */}
        <g>
          <rect x="260" y="200" width="160" height="120" rx="10" fill="#14503A" stroke="#14503A" strokeWidth="2" />
          <text x="340" y="245" textAnchor="middle" className="fill-white font-bold" fontSize="14">USIP</text>
          <text x="340" y="265" textAnchor="middle" className="fill-primary-200" fontSize="10">Unified Sign-In</text>
          <text x="340" y="285" textAnchor="middle" className="fill-primary-200" fontSize="10">Authn + RBAC</text>
          <text x="340" y="300" textAnchor="middle" className="fill-primary-200" fontSize="10">+ MFA</text>
        </g>
        {/* HR App */}
        <g>
          <rect x="500" y="140" width="180" height="100" rx="10" fill="#FFFFFF" stroke="#269D6A" strokeWidth="2" />
          <text x="590" y="180" textAnchor="middle" className="fill-ink font-semibold" fontSize="13">HR Web App</text>
          <text x="590" y="200" textAnchor="middle" className="fill-ink-secondary" fontSize="10">First consuming</text>
          <text x="590" y="214" textAnchor="middle" className="fill-ink-secondary" fontSize="10">service of USIP</text>
        </g>
        <g>
          <rect x="500" y="280" width="180" height="100" rx="10" fill="#FFFFFF" stroke="#269D6A" strokeWidth="2" />
          <text x="590" y="320" textAnchor="middle" className="fill-ink font-semibold" fontSize="13">HR Mobile App</text>
          <text x="590" y="340" textAnchor="middle" className="fill-ink-secondary" fontSize="10">Responsive web</text>
          <text x="590" y="354" textAnchor="middle" className="fill-ink-secondary" fontSize="10">bottom tabs</text>
        </g>
        {/* Arrow users -> USIP */}
        <line x1="180" y1="260" x2="260" y2="260" stroke="#269D6A" strokeWidth="2" markerEnd="url(#arrow)" />
        {/* USIP -> apps */}
        <line x1="420" y1="240" x2="500" y2="190" stroke="#269D6A" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="420" y1="280" x2="500" y2="330" stroke="#269D6A" strokeWidth="2" markerEnd="url(#arrow)" />
        {/* Integrations */}
        <g>
          <rect x="750" y="60" width="130" height="50" rx="8" fill="#F0F8F4" stroke="#E2EAE6" />
          <text x="815" y="90" textAnchor="middle" className="fill-ink-secondary" fontSize="11">HR Core System</text>
          <text x="815" y="102" textAnchor="middle" className="fill-primary font-semibold" fontSize="8">SYSTEM OF RECORD</text>
        </g>
        <g><rect x="750" y="140" width="130" height="44" rx="8" fill="#F0F8F4" stroke="#E2EAE6" /><text x="815" y="167" textAnchor="middle" className="fill-ink-secondary" fontSize="11">Identity Mgmt</text></g>
        <g><rect x="750" y="210" width="130" height="44" rx="8" fill="#F0F8F4" stroke="#E2EAE6" /><text x="815" y="237" textAnchor="middle" className="fill-ink-secondary" fontSize="11">Audit & Monitoring</text></g>
        <g><rect x="750" y="280" width="130" height="44" rx="8" fill="#F0F8F4" stroke="#E2EAE6" /><text x="815" y="307" textAnchor="middle" className="fill-ink-secondary" fontSize="11">Govt Directory</text></g>
        <g><rect x="750" y="350" width="130" height="44" rx="8" fill="#F0F8F4" stroke="#E2EAE6" /><text x="815" y="377" textAnchor="middle" className="fill-ink-secondary" fontSize="11">Notification Svc</text></g>
        <g><rect x="750" y="420" width="130" height="44" rx="8" fill="#F0F8F4" stroke="#E2EAE6" /><text x="815" y="447" textAnchor="middle" className="fill-ink-secondary" fontSize="11">Document Mgmt</text></g>
        {/* lines from apps to integrations */}
        <line x1="680" y1="170" x2="750" y2="85" stroke="#9AA8A2" strokeWidth="1" strokeDasharray="4" />
        <line x1="680" y1="200" x2="750" y2="160" stroke="#9AA8A2" strokeWidth="1" strokeDasharray="4" />
        <line x1="680" y1="340" x2="750" y2="230" stroke="#9AA8A2" strokeWidth="1" strokeDasharray="4" />
        {/* Audit cross-cutting box */}
        <g>
          <rect x="240" y="400" width="440" height="60" rx="8" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="6" />
          <text x="460" y="425" textAnchor="middle" className="fill-neutral font-semibold" fontSize="11">Audit & Monitoring — cross-cutting (receives events from ALL components)</text>
          <text x="460" y="445" textAnchor="middle" className="fill-ink-muted" fontSize="9">identity + business + admin + access events</text>
        </g>
        {/* defs */}
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#269D6A" /></marker>
        </defs>
      </svg>
    </div>
  );
}

function BusinessProcessDiagram({ locale }: { locale: 'en' | 'ar' }) {
  const steps = [
    { en: 'Access USIP', ar: 'الوصول للمنصة', detail: 'Web / Mobile' },
    { en: 'Authenticate', ar: 'المصادقة', detail: 'SSO + MFA' },
    { en: 'Authorize', ar: 'التفويض', detail: 'RBAC check' },
    { en: 'Select Service', ar: 'اختيار الخدمة', detail: 'Catalog' },
    { en: 'Validate', ar: 'التحقق', detail: 'Eligibility' },
    { en: 'Route', ar: 'التوجيه', detail: 'by workflow' },
    { en: 'Decision', ar: 'القرار', detail: 'Approve / Reject / Return', branch: true },
    { en: 'Process', ar: 'المعالجة', detail: 'HR Core' },
    { en: 'Notify', ar: 'الإشعار', detail: 'Multi-channel' },
    { en: 'Audit & Close', ar: 'التدقيق والإغلاق', detail: 'Logged' },
  ];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-secondary">
        {t({ en: 'The future-state business journey: every request follows a standard flow from authentication through validation, conditional approval, processing, notification, and audit — ending in closure.', ar: 'رحلة الأعمال في الحالة المستقبلية: يتبع كل طلب مساراً قياسياً من المصادقة إلى التحقق والموافقة المشروطة والمعالجة والإشعار والتدقيق — منتهياً بالإغلاق.' }, locale)}
      </p>
      <svg viewBox="0 0 900 320" className="w-full">
        {steps.map((s, i) => {
          const x = 30 + i * 85;
          const y = 120;
          const isBranch = 'branch' in s;
          return (
            <g key={i}>
              <rect x={x} y={y} width="70" height="56" rx="8" fill={isBranch ? '#FFF7ED' : '#F0F8F4'} stroke={isBranch ? '#C8841C' : '#269D6A'} strokeWidth="1.5" />
              <text x={x + 35} y={y + 22} textAnchor="middle" className="fill-ink font-semibold" fontSize="9">{s.en.length > 11 ? s.en.slice(0, 10) + '…' : s.en}</text>
              <text x={x + 35} y={y + 38} textAnchor="middle" className="fill-ink-secondary" fontSize="8">{s.detail}</text>
              {i < steps.length - 1 && <line x1={x + 70} y1={y + 28} x2={x + 85} y2={y + 28} stroke="#9AA8A2" strokeWidth="1.5" markerEnd="url(#arrow2)" />}
              {isBranch && (
                <g>
                  <text x={x + 35} y={y - 8} textAnchor="middle" className="fill-warning font-semibold" fontSize="8">branch</text>
                  <line x1={x + 35} y1={y} x2={x - 20} y2={y - 40} stroke="#C8841C" strokeWidth="1" strokeDasharray="3" markerEnd="url(#arrow2)" />
                  <rect x={x - 65} y={y - 70} width="50" height="30" rx="6" fill="#FEF2F2" stroke="#C0432F" strokeWidth="1" />
                  <text x={x - 40} y={y - 51} textAnchor="middle" className="fill-danger" fontSize="8">Reject</text>
                  <rect x={x + 20} y={y - 70} width="50" height="30" rx="6" fill="#E8F5EF" stroke="#269D6A" strokeWidth="1" />
                  <text x={x + 45} y={y - 51} textAnchor="middle" className="fill-success" fontSize="8">Return</text>
                </g>
              )}
            </g>
          );
        })}
        <defs><marker id="arrow2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#9AA8A2" /></marker></defs>
      </svg>
    </div>
  );
}

function UseCasesDiagram({ locale }: { locale: 'en' | 'ar' }) {
  const actors = [
    { en: 'Employee', ar: 'موظف', ucs: ['Submit HR Request', 'View Profile', 'Track Status', 'Notifications'] },
    { en: 'Manager', ar: 'مدير', ucs: ['Employee UCs', 'Review & Approve', 'Team Workforce', 'Manager Dashboards'] },
    { en: 'HR', ar: 'موارد بشرية', ucs: ['Process Requests', 'Service Config', 'Workforce Info', 'HR Dashboards'] },
    { en: 'Retiree', ar: 'متقاعد', ucs: ['Login via USIP', 'Limited Services', 'Pension Statement'] },
    { en: 'Affiliated', ar: 'منتسب', ucs: ['Authorized Services', 'HR Inquiry'] },
    { en: 'Audit & Admins', ar: 'التدقيق والإداريون', ucs: ['Review Audit Logs', 'Manage User Access', 'Manage Service Config'] },
  ];
  const allUCs = ['Submit HR Request', 'View Profile/Employment', 'View Workforce', 'Review & Approve', 'Dashboards', 'Track Status', 'Notifications', 'Login via USIP', 'Manage Service Config', 'Retiree/Affiliated Services', 'Review Audit Logs', 'Manage User Access'];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-secondary">
        {t({ en: 'Actors mapped to their authorized use cases. Every actor authenticates via USIP; capabilities are bounded by role and employment status.', ar: 'ربط الأدوار بحالات الاستخدام المصرّح بها. كل دور يصادق عبر المنصة، والقدرات محدودة بالدور وحالة التوظيف.' }, locale)}
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase text-ink-secondary">{t({ en: 'Actors → Use Cases', ar: 'الأدوار ← حالات الاستخدام' }, locale)}</h4>
          <div className="space-y-2">
            {actors.map((a) => (
              <div key={a.en} className="rounded-lg border border-line p-3">
                <div className="mb-1.5 text-sm font-semibold text-primary-dark">{locale === 'ar' ? a.ar : a.en}</div>
                <div className="flex flex-wrap gap-1">
                  {a.ucs.map((uc) => <span key={uc} className="adpf-chip bg-primary-tint text-primary-dark">{uc}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase text-ink-secondary">{t({ en: 'All Use Cases', ar: 'كل حالات الاستخدام' }, locale)}</h4>
          <div className="flex flex-wrap gap-2">
            {allUCs.map((uc) => <span key={uc} className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-medium text-ink">{uc}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function LifecyclesDiagram({ locale }: { locale: 'en' | 'ar' }) {
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const accessFlow = ['Created', 'Active', 'Updated', 'Suspended', 'RetireeAccess', 'LimitedActive', 'Revoked', 'Expired', 'Terminated'];
  const requestFlow = ['Draft', 'Submitted', 'Validation', 'UnderReview', 'PendingApproval', 'Approved', 'Returned', 'Rejected', 'Processing', 'Completed', 'Closed'];
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-secondary">
        {t({ en: 'Side-by-side access and request lifecycle state machines. Click any state to see where it appears in the application.', ar: 'آلات حالات دورة حياة الوصول والطلب جنباً إلى جنب. انقر على أي حالة لرؤية مكان ظهورها في التطبيق.' }, locale)}
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h4 className="mb-3 font-semibold text-primary-dark">{t({ en: 'Access Lifecycle', ar: 'دورة حياة الوصول' }, locale)}</h4>
          <div className="flex flex-wrap items-center gap-1">
            {accessFlow.map((s, i) => (
              <div key={s} className="flex items-center gap-1">
                <button
                  onClick={() => setHighlighted(highlighted === s ? null : s)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${highlighted === s ? 'border-primary bg-primary text-white' : 'border-line bg-white text-ink-secondary hover:border-primary'}`}
                >
                  {s}
                </button>
                {i < accessFlow.length - 1 && <span className="text-ink-muted">→</span>}
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-primary-tint2 p-3 text-xs text-ink-secondary">
            {t({ en: 'Governed by Identity Mgmt. Visible in User Access management. Suspended/Revoked blocks protected services.', ar: 'تحكمها إدارة الهوية. مرئية في إدارة وصول المستخدمين. الإيقاف/الإلغاء يمنع الخدمات المحمية.' }, locale)}
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-primary-dark">{t({ en: 'Request Lifecycle', ar: 'دورة حياة الطلب' }, locale)}</h4>
          <div className="flex flex-wrap items-center gap-1">
            {requestFlow.map((s, i) => (
              <div key={s} className="flex items-center gap-1">
                <button
                  onClick={() => setHighlighted(highlighted === s ? null : s)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                    s === 'Returned' ? 'border-warning' : s === 'Rejected' ? 'border-danger' : ''
                  } ${highlighted === s ? 'bg-primary text-white border-primary' : 'border-line bg-white text-ink-secondary hover:border-primary'}`}
                >
                  {s}
                </button>
                {i < requestFlow.length - 1 && <span className="text-ink-muted">→</span>}
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-primary-tint2 p-3 text-xs text-ink-secondary">
            {t({ en: 'Visible in My Requests and Approvals. Returned = more info required; Rejected = terminal; Completed/Closed = terminal.', ar: 'مرئية في طلباتي والموافقات. الإرجاع = مطلوب معلومات؛ الرفض = نهائي؛ المكتمل/المغلق = نهائي.' }, locale)}
          </div>
        </div>
      </div>
      {highlighted && (
        <StateInfo highlighted={highlighted} locale={locale} />
      )}
    </div>
  );
}

const STATE_DESCRIPTIONS: Record<string, { en: string; ar: string }> = {
  Created: { en: 'account provisioned at joiner (User Access)', ar: 'تجهيز الحساب عند الانضمام' },
  Active: { en: 'user can authenticate and access authorized services', ar: 'يمكن للمستخدم المصادقة والوصول للخدمات المصرّح بها' },
  Suspended: { en: 'protected services blocked; visible in User Access', ar: 'الخدمات المحمية محظورة؛ مرئية في وصول المستخدمين' },
  Revoked: { en: 'access terminated; user cannot sign in', ar: 'تم إنهاء الوصول؛ لا يمكن للمستخدم الدخول' },
  Draft: { en: 'request being composed but not submitted', ar: 'الطلب قيد التحرير ولم يُقدّم' },
  Submitted: { en: 'request entered the system; routed by workflow', ar: 'دخل الطلب النظام؛ تم توجيهه' },
  PendingApproval: { en: 'awaiting manager decision (Approvals inbox)', ar: 'بانتظار قرار المدير' },
  Returned: { en: 'more information required from requester', ar: 'مطلوب معلومات إضافية من مقدم الطلب' },
  Rejected: { en: 'terminal — request denied', ar: 'نهائي — تم رفض الطلب' },
  Completed: { en: 'service fulfilled by HR', ar: 'تم تنفيذ الخدمة من الموارد البشرية' },
  Closed: { en: 'terminal — acknowledged / auto-closed', ar: 'نهائي — تم الإقرار / الإغلاق التلقائي' },
};

function StateInfo({ highlighted, locale }: { highlighted: string; locale: 'en' | 'ar' }) {
  const desc = STATE_DESCRIPTIONS[highlighted] ?? { en: 'see where this state is used in the app', ar: 'شاهد مكان استخدام هذه الحالة' };
  return (
    <div className="rounded-xl border border-primary/30 bg-primary-tint2 p-4 text-sm animate-fade-in">
      <strong className="text-primary-dark">{highlighted}</strong>
      <span className="text-ink-secondary"> — {desc[locale]}</span>
    </div>
  );
}

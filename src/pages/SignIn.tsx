import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, AlertCircle, Globe, ArrowRight } from 'lucide-react';
import { useApp, t } from '../store';
import { ROLE_LABELS } from '../rbac';
import { EMPLOYEES } from '../data/seed';
import { ADPFLogo } from '../components/Logo';
import { Avatar } from '../components/ui';
import type { Role } from '../types';

const ROLE_ORDER: Role[] = [
  'employee', 'manager', 'hr', 'retiree', 'affiliated',
  'system_admin', 'security_admin', 'auditor', 'administrator',
];

export function SignInPage() {
  const { locale, dispatch, session } = useApp();
  const navigate = useNavigate();
  const [showPersonas, setShowPersonas] = useState(false);
  const [error, setError] = useState('');
  const [orgId, setOrgId] = useState('');

  // MFA gate: show if pendingAuth exists
  const { pendingAuth } = useApp();

  if (pendingAuth) {
    return <MfaGate />;
  }

  if (session) {
    return null;
  }

  const handleSignIn = () => {
    if (!orgId.trim()) {
      setError('Please enter your organizational ID.');
      // Log failed attempt
      dispatch({
        type: 'ADD_AUDIT',
        event: {
          id: `ev-${Date.now()}`,
          timestamp: new Date().toISOString(),
          user: 'unknown',
          userId: 'unknown',
          role: 'employee' as Role,
          event: 'USIP Login Failed',
          category: 'identity',
          target: 'USIP Session',
          outcome: 'failure',
          component: 'USIP',
          detail: 'Empty organizational ID submitted.',
        },
      });
      return;
    }
    // Default: sign in as first employee (Ahmed) for generic SSO
    const employee = EMPLOYEES[0];
    dispatch({ type: 'START_AUTH', employeeId: employee.id, role: employee.role });
  };

  const pickPersona = (employeeId: string, role: Role) => {
    dispatch({ type: 'START_AUTH', employeeId, role });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F0F8F4] to-[#F5F8F6]">
      {/* Top bar */}
      <header className="flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <ADPFLogo size={36} />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-primary-dark">
              {t({ en: 'Abu Dhabi Pension Fund', ar: 'صندوق أبوظبي للتقاعد' }, locale)}
            </div>
            <div className="text-xs text-ink-secondary">
              {t({ en: 'Unified Sign-In Platform (USIP)', ar: 'منصة الدخول الموحدة' }, locale)}
            </div>
          </div>
        </div>
        <LocaleToggle />
      </header>

      {/* Main */}
      <main className="flex flex-1 items-center justify-center px-5 py-8">
        <div className="w-full max-w-md">
          <div className="adpf-card p-7 sm:p-8 animate-fade-in">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-tint">
                <ShieldCheck className="h-7 w-7 text-primary" />
              </div>
              <h1 className="text-xl font-bold text-ink">
                {t({ en: 'Sign In', ar: 'تسجيل الدخول' }, locale)}
              </h1>
              <p className="mt-1 text-sm text-ink-secondary">
                {t(STRINGS.signInWithSSO, locale)}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="adpf-label" htmlFor="orgId">
                  {t({ en: 'Organizational ID', ar: 'المعرف المؤسسي' }, locale)}
                </label>
                <input
                  id="orgId"
                  className="adpf-input"
                  value={orgId}
                  onChange={(e) => { setOrgId(e.target.value); setError(''); }}
                  placeholder="e.g. ADPF-1042"
                  autoComplete="username"
                />
              </div>
              <div>
                <label className="adpf-label" htmlFor="password">
                  {t({ en: 'Password', ar: 'كلمة المرور' }, locale)}
                </label>
                <input
                  id="password"
                  type="password"
                  className="adpf-input"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  defaultValue="demo"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-danger">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{t({ en: 'Unable to sign in. Please check your credentials and try again.', ar: 'تعذّر تسجيل الدخول. يرجى التحقق من بياناتك والمحاولة مرة أخرى.' }, locale)}</span>
                </div>
              )}

              <button className="adpf-btn-primary w-full" onClick={handleSignIn}>
                <Lock className="h-4 w-4" />
                {t({ en: 'Sign in with organizational account (SSO)', ar: 'الدخول بحساب المؤسسة (الدخول الموحد)' }, locale)}
              </button>

              <div className="relative py-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-line" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-xs text-ink-secondary">
                    {t({ en: 'Reviewer demo', ar: 'عرض تجريبي للمراجع' }, locale)}
                  </span>
                </div>
              </div>

              <button
                className="adpf-btn-secondary w-full"
                onClick={() => setShowPersonas((v) => !v)}
              >
                <Globe className="h-4 w-4" />
                {t({ en: 'Demo: Sign in as persona', ar: 'تجريبي: الدخول كشخصية' }, locale)}
              </button>
            </div>

            {showPersonas && (
              <div className="mt-4 space-y-2 animate-fade-in">
                <p className="text-xs font-medium text-ink-secondary">
                  {t({ en: 'Choose any of the 9 roles to explore the platform:', ar: 'اختر أي دور من الأدوار التسعة لاستكشاف المنصة:' }, locale)}
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {ROLE_ORDER.map((role) => {
                    const employee = EMPLOYEES.find((e) => e.role === role) ?? EMPLOYEES[0];
                    return (
                      <button
                        key={role}
                        onClick={() => pickPersona(employee.id, role)}
                        className="flex items-center gap-3 rounded-lg border border-line bg-white px-3 py-2.5 text-start transition hover:border-primary hover:bg-primary-tint2"
                      >
                        <Avatar name={employee.nameEn} color={employee.avatarColor} size={32} />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-medium text-ink">{employee.nameEn}</div>
                          <div className="truncate text-xs text-ink-secondary">
                            {ROLE_LABELS[role][locale]} · {employee.positionEn}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-ink-secondary rtl:rotate-180" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <p className="mt-4 px-2 text-center text-xs leading-relaxed text-ink-secondary">
            {t({ en: 'This is a secure government system. Unauthorized access is prohibited and monitored.', ar: 'هذا نظام حكومي آمن. الوصول غير المصرّح به ممنوع وخاضع للمراقبة.' }, locale)}
          </p>
        </div>
      </main>
    </div>
  );
}

const STRINGS = {
  signInWithSSO: { en: 'Sign in with organizational account (SSO)', ar: 'الدخول بحساب المؤسسة (الدخول الموحد)' },
};

function MfaGate() {
  const { locale, dispatch, pendingAuth } = useApp();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (!pendingAuth) return null;

  const handleVerify = () => {
    if (code.length !== 6) {
      setError(t({ en: 'Please enter the 6-digit code.', ar: 'يرجى إدخال الرمز المكوّن من 6 أرقام.' }, locale));
      return;
    }
    dispatch({ type: 'COMPLETE_AUTH' });
    navigate('/app');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#F0F8F4] to-[#F5F8F6] px-5">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <ADPFLogo size={40} />
        </div>
        <div className="adpf-card p-7 sm:p-8 animate-fade-in">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-tint">
              <ShieldCheck className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-xl font-bold text-ink">
              {t({ en: 'Multi-Factor Verification', ar: 'التحقق بخطوتين' }, locale)}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t({ en: 'Enter the 6-digit code from your authenticator app to continue. This step protects your account on every sign-in.', ar: 'أدخل الرمز المكوّن من 6 أرقام من تطبيق المصادقة للمتابعة. تحمي هذه الخطوة حسابك عند كل تسجيل دخول.' }, locale)}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="adpf-label" htmlFor="mfa">
                {t({ en: 'One-time code', ar: 'رمز التحقق' }, locale)}
              </label>
              <input
                id="mfa"
                className="adpf-input text-center text-2xl tracking-[0.5em] font-semibold"
                value={code}
                onChange={(e) => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setError(''); }}
                placeholder="000000"
                inputMode="numeric"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-danger">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button className="adpf-btn-primary w-full" onClick={handleVerify}>
              <ShieldCheck className="h-4 w-4" />
              {t({ en: 'Verify', ar: 'تحقق' }, locale)}
            </button>

            <div className="flex items-center justify-between text-sm">
              <button className="adpf-btn-ghost px-0 text-info" onClick={() => setCode('123456')}>
                {t({ en: 'Resend code', ar: 'إعادة إرسال الرمز' }, locale)}
              </button>
              <button className="adpf-btn-ghost px-0 text-ink-secondary" onClick={() => dispatch({ type: 'CANCEL_AUTH' })}>
                {t({ en: 'Cancel', ar: 'إلغاء' }, locale)}
              </button>
            </div>
            <p className="text-center text-xs text-ink-muted">
              {t({ en: 'Demo hint: enter any 6 digits, or click "Resend code" to autofill.', ar: 'تلميح تجريبي: أدخل أي 6 أرقام، أو اضغط "إعادة إرسال الرمز" للتعبئة التلقائية.' }, locale)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LocaleToggle() {
  const { locale, dispatch } = useApp();
  return (
    <button
      className="adpf-btn-ghost border border-line"
      onClick={() => dispatch({ type: 'SET_LOCALE', locale: locale === 'en' ? 'ar' : 'en' })}
      aria-label="Toggle language"
    >
      {locale === 'en' ? 'ع' : 'EN'}
    </button>
  );
}

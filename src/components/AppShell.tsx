import { useState, useMemo } from 'react';
import { useNavigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Briefcase, FileText, CheckSquare, Users, BarChart3,
  Bell, ShieldCheck, UserCog, Settings, User as UserIcon, Map, Menu,
  Search, LogOut, ChevronDown, Globe, X, ShieldAlert, Repeat,
} from 'lucide-react';
import { useApp, t } from '../store';
import { ROLE_CAPABILITIES, CAPABILITIES, ROLE_LABELS } from '../rbac';
import { EMPLOYEES } from '../data/seed';
import { Avatar } from './ui';
import { ADPFLogo } from './Logo';
import type { Role } from '../types';
import type { Capability } from '../rbac';

const NAV_ITEMS: { cap: Capability; icon: typeof LayoutDashboard; path: string }[] = [
  { cap: 'dashboard', icon: LayoutDashboard, path: '/app' },
  { cap: 'hr_services', icon: Briefcase, path: '/app/services' },
  { cap: 'my_requests', icon: FileText, path: '/app/my-requests' },
  { cap: 'approvals', icon: CheckSquare, path: '/app/approvals' },
  { cap: 'workforce', icon: Users, path: '/app/workforce' },
  { cap: 'reports', icon: BarChart3, path: '/app/reports' },
  { cap: 'notifications', icon: Bell, path: '/app/notifications' },
  { cap: 'audit', icon: ShieldCheck, path: '/app/audit' },
  { cap: 'user_access', icon: UserCog, path: '/app/user-access' },
  { cap: 'service_config', icon: Settings, path: '/app/service-config' },
  { cap: 'profile', icon: UserIcon, path: '/app/profile' },
  { cap: 'blueprint', icon: Map, path: '/app/blueprint' },
];

export function AppShell() {
  const { locale, session, currentEmployee, dispatch, notifications } = useApp();
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  if (!session || !currentEmployee) {
    navigate('/');
    return null;
  }

  const allowedNav = NAV_ITEMS.filter((item) => ROLE_CAPABILITIES[session.role].includes(item.cap));

  const myUnread = useMemo(
    () => notifications.filter((n) => n.recipientId === session.employeeId && !n.read).length,
    [notifications, session.employeeId],
  );

  const handleSignOut = () => {
    dispatch({ type: 'SIGN_OUT' });
    navigate('/');
  };

  const switchRole = (employeeId: string, role: Role) => {
    dispatch({ type: 'SWITCH_ROLE', role, employeeId });
    setRoleSwitcherOpen(false);
    setUserMenuOpen(false);
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-canvas">
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-white/95 px-4 backdrop-blur sm:px-6">
        <button
          className="adpf-btn-ghost p-2 lg:hidden"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <ADPFLogo size={32} />
          <div className="hidden leading-tight sm:block">
            <div className="text-sm font-semibold text-primary-dark">
              {t({ en: 'ADPF', ar: 'أبوظبي للتقاعد' }, locale)}
            </div>
            <div className="text-[11px] text-ink-secondary">
              {t({ en: 'USIP', ar: 'منصة الدخول الموحدة' }, locale)} · {ROLE_LABELS[session.role][locale]}
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mx-2 hidden max-w-md flex-1 md:block">
          <Search className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted ltr:left-3 rtl:right-3" />
          <input
            className="adpf-input ltr:pl-9 rtl:pr-9"
            placeholder={t({ en: 'Search services, requests, people…', ar: 'ابحث عن خدمات، طلبات، أشخاص…' }, locale)}
          />
        </div>

        <div className="ml-auto flex items-center gap-1">
          {/* Role switcher (demo) */}
          <button
            className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-ink-secondary transition hover:bg-primary-tint2 sm:flex"
            onClick={() => setRoleSwitcherOpen((v) => !v)}
            title={t({ en: 'Switch role (demo)', ar: 'تبديل الدور (تجريبي)' }, locale)}
          >
            <Repeat className="h-4 w-4" />
            <span className="hidden lg:inline">{t({ en: 'Role', ar: 'الدور' }, locale)}</span>
          </button>

          {/* Locale toggle */}
          <button
            className="adpf-btn-ghost p-2"
            onClick={() => dispatch({ type: 'SET_LOCALE', locale: locale === 'en' ? 'ar' : 'en' })}
            aria-label="Toggle language"
          >
            <Globe className="h-4 w-4" />
            <span className="text-xs font-semibold">{locale === 'en' ? 'ع' : 'EN'}</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              className="adpf-btn-ghost relative p-2"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {myUnread > 0 && (
                <span className="absolute -top-0.5 ltr:right-0.5 rtl:left-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                  {myUnread}
                </span>
              )}
            </button>
            {notifOpen && (
              <NotificationsPanel onClose={() => setNotifOpen(false)} />
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition hover:bg-primary-tint2"
              onClick={() => setUserMenuOpen((v) => !v)}
            >
              <Avatar name={currentEmployee.nameEn} color={currentEmployee.avatarColor} size={30} />
              <div className="hidden text-start leading-tight sm:block">
                <div className="max-w-[120px] truncate text-xs font-semibold text-ink">
                  {locale === 'ar' ? currentEmployee.nameAr : currentEmployee.nameEn}
                </div>
                <div className="text-[10px] text-ink-secondary">{ROLE_LABELS[session.role][locale]}</div>
              </div>
              <ChevronDown className="hidden h-4 w-4 text-ink-secondary sm:block" />
            </button>
            {userMenuOpen && (
              <div className="absolute end-0 top-full z-40 mt-1 w-56 overflow-hidden rounded-xl border border-line bg-white p-1 shadow-pop animate-fade-in">
                <button
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm hover:bg-primary-tint2"
                  onClick={() => { navigate('/app/profile'); setUserMenuOpen(false); }}
                >
                  <UserIcon className="h-4 w-4 text-ink-secondary" />
                  {t({ en: 'Profile', ar: 'الملف الشخصي' }, locale)}
                </button>
                <button
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm text-danger hover:bg-red-50"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-4 w-4 rtl:rotate-180" />
                  {t({ en: 'Sign out', ar: 'تسجيل الخروج' }, locale)}
                </button>
                <div className="mt-1 border-t border-line px-3 py-2">
                  <p className="text-[11px] leading-relaxed text-ink-secondary">
                    {t({ en: 'Single sign-out terminates all USIP sessions across connected services.', ar: 'تسجيل الخروج الموحد ينهي جميع جلسات منصة الدخول الموحدة عبر الخدمات المرتبطة.' }, locale)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Role switcher panel */}
      {roleSwitcherOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-20" onClick={() => setRoleSwitcherOpen(false)}>
          <div className="w-full max-w-md adpf-card p-5 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-ink">{t({ en: 'Switch role (demo)', ar: 'تبديل الدور (تجريبي)' }, locale)}</h3>
                <p className="text-xs text-ink-secondary">{t({ en: 'Re-runs authorization for any of the 9 roles.', ar: 'يعيد تشغيل التفويض لأي دور من الأدوار التسعة.' }, locale)}</p>
              </div>
              <button className="adpf-btn-ghost p-1" onClick={() => setRoleSwitcherOpen(false)}><X className="h-4 w-4" /></button>
            </div>
            <div className="grid max-h-80 grid-cols-1 gap-1.5 overflow-y-auto">
              {EMPLOYEES.map((emp) => (
                <button
                  key={emp.id + emp.role}
                  onClick={() => switchRole(emp.id, emp.role)}
                  className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-start transition hover:border-primary hover:bg-primary-tint2 ${emp.id === currentEmployee.id ? 'border-primary bg-primary-tint2' : 'border-line bg-white'}`}
                >
                  <Avatar name={emp.nameEn} color={emp.avatarColor} size={32} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-ink">{locale === 'ar' ? emp.nameAr : emp.nameEn}</div>
                    <div className="truncate text-xs text-ink-secondary">{ROLE_LABELS[emp.role][locale]} · {locale === 'ar' ? emp.positionAr : emp.positionEn}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 flex-col border-e border-line bg-white lg:flex">
          <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
            {allowedNav.map((item) => (
              <NavItem key={item.cap} to={item.path} icon={item.icon} label={CAPABILITIES[item.cap][locale]} />
            ))}
          </nav>
          <div className="border-t border-line p-3">
            <div className="flex items-center gap-2 rounded-lg bg-primary-tint2 px-3 py-2 text-xs text-primary-dark">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span className="leading-tight">
                {t({ en: 'Authorized session · audited', ar: 'جلسة مُعتمدة · خاضعة للتدقيق' }, locale)}
              </span>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 px-4 pb-24 pt-6 sm:px-6 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom tabs */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-line bg-white/95 px-1 backdrop-blur lg:hidden">
        {allowedNav.slice(0, 5).map((item) => (
          <NavLink
            key={item.cap}
            to={item.path}
            end={item.path === '/app'}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition ${isActive ? 'text-primary' : 'text-ink-secondary'}`
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="max-w-full truncate">{CAPABILITIES[item.cap][locale]}</span>
          </NavLink>
        ))}
      </nav>

      {/* Mobile nav drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" onClick={() => setMobileNavOpen(false)}>
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute start-0 top-0 h-full w-72 max-w-[80%] bg-white p-4 shadow-pop animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ADPFLogo size={28} />
                <span className="font-semibold text-primary-dark">{t({ en: 'ADPF', ar: 'أبوظبي للتقاعد' }, locale)}</span>
              </div>
              <button className="adpf-btn-ghost p-1" onClick={() => setMobileNavOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            <nav className="space-y-0.5">
              {allowedNav.map((item) => (
                <NavItem key={item.cap} to={item.path} icon={item.icon} label={CAPABILITIES[item.cap][locale]} onClick={() => setMobileNavOpen(false)} />
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}

function NavItem({ to, icon: Icon, label, onClick }: { to: string; icon: typeof LayoutDashboard; label: string; onClick?: () => void }) {
  const isActive = useLocation().pathname === to || (to !== '/app' && useLocation().pathname.startsWith(to));
  return (
    <NavLink
      to={to}
      end={to === '/app'}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-primary-tint text-primary-dark' : 'text-ink-secondary hover:bg-primary-tint2'}`}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <span className="truncate">{label}</span>
    </NavLink>
  );
}

function NotificationsPanel({ onClose }: { onClose: () => void }) {
  const { locale, session, notifications, dispatch } = useApp();
  const navigate = useNavigate();
  if (!session) return null;
  const mine = notifications.filter((n) => n.recipientId === session.employeeId).slice(0, 6);

  return (
    <>
      <div className="fixed inset-0 z-30" onClick={onClose} />
      <div className="absolute end-0 top-full z-40 mt-1 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-line bg-white shadow-pop animate-fade-in sm:w-96">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <h3 className="font-semibold text-ink">{t({ en: 'Notifications', ar: 'الإشعارات' }, locale)}</h3>
          <button className="text-xs font-medium text-info" onClick={() => dispatch({ type: 'MARK_ALL_READ', recipientId: session.employeeId })}>
            {t({ en: 'Mark all as read', ar: 'تعليم الكل كمقروء' }, locale)}
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {mine.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-ink-secondary">
              {t({ en: 'No notifications', ar: 'لا توجد إشعارات' }, locale)}
            </div>
          ) : (
            mine.map((n) => (
              <button
                key={n.id}
                onClick={() => {
                  dispatch({ type: 'MARK_NOTIFICATION_READ', id: n.id });
                  if (n.requestId) navigate(`/app/my-requests/${n.requestId}`);
                  onClose();
                }}
                className={`flex w-full items-start gap-3 border-b border-line px-4 py-3 text-start transition hover:bg-primary-tint2 ${!n.read ? 'bg-primary-tint2/60' : ''}`}
              >
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-transparent' : 'bg-primary'}`} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-ink">{locale === 'ar' ? n.titleAr : n.titleEn}</div>
                  <div className="truncate text-xs text-ink-secondary">{locale === 'ar' ? n.bodyAr : n.bodyEn}</div>
                </div>
              </button>
            ))
          )}
        </div>
        <button
          className="block w-full border-t border-line px-4 py-2.5 text-center text-xs font-medium text-info hover:bg-primary-tint2"
          onClick={() => { onClose(); navigate('/app/notifications'); }}
        >
          {t({ en: 'View all', ar: 'عرض الكل' }, locale)}
        </button>
      </div>
    </>
  );
}

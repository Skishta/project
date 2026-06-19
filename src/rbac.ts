import type { Role } from './types';

export const ROLE_LABELS: Record<Role, { en: string; ar: string }> = {
  employee: { en: 'Employee', ar: 'موظف' },
  manager: { en: 'Manager', ar: 'مدير' },
  hr: { en: 'HR Personnel', ar: 'موارد بشرية' },
  retiree: { en: 'Retiree', ar: 'متقاعد' },
  affiliated: { en: 'Affiliated User', ar: 'مستخدم منتسب' },
  system_admin: { en: 'System Administrator', ar: 'مسؤول النظام' },
  security_admin: { en: 'Security Administrator', ar: 'مسؤول الأمان' },
  auditor: { en: 'Auditor', ar: 'مدقق' },
  administrator: { en: 'Administrator', ar: 'مدير عام' },
};

export type Capability =
  | 'dashboard'
  | 'hr_services'
  | 'my_requests'
  | 'approvals'
  | 'workforce'
  | 'reports'
  | 'notifications'
  | 'audit'
  | 'user_access'
  | 'service_config'
  | 'profile'
  | 'blueprint';

export const CAPABILITIES: Record<Capability, { en: string; ar: string }> = {
  dashboard: { en: 'Dashboard', ar: 'لوحة التحكم' },
  hr_services: { en: 'HR Services', ar: 'خدمات الموارد البشرية' },
  my_requests: { en: 'My Requests', ar: 'طلباتي' },
  approvals: { en: 'Approvals', ar: 'الموافقات' },
  workforce: { en: 'Workforce', ar: 'القوى العاملة' },
  reports: { en: 'Reports & Dashboards', ar: 'التقارير ولوحات التحكم' },
  notifications: { en: 'Notifications', ar: 'الإشعارات' },
  audit: { en: 'Audit Log', ar: 'سجل التدقيق' },
  user_access: { en: 'User Access', ar: 'وصول المستخدمين' },
  service_config: { en: 'Service Config', ar: 'إعداد الخدمات' },
  profile: { en: 'Profile', ar: 'الملف الشخصي' },
  blueprint: { en: 'Solution Blueprint', ar: 'مخطط الحل' },
};

const all: Capability[] = ['dashboard', 'hr_services', 'my_requests', 'profile', 'notifications', 'blueprint'];

export const ROLE_CAPABILITIES: Record<Role, Capability[]> = {
  employee: [...all, 'workforce', 'reports'],
  manager: [...all, 'approvals', 'workforce', 'reports'],
  hr: [...all, 'approvals', 'workforce', 'reports'],
  retiree: ['dashboard', 'hr_services', 'my_requests', 'profile', 'notifications', 'blueprint'],
  affiliated: ['dashboard', 'hr_services', 'my_requests', 'profile', 'notifications', 'blueprint'],
  system_admin: ['dashboard', 'service_config', 'notifications', 'blueprint'],
  security_admin: ['dashboard', 'user_access', 'audit', 'service_config', 'notifications', 'blueprint'],
  auditor: ['dashboard', 'audit', 'reports', 'notifications', 'blueprint'],
  administrator: Object.keys(CAPABILITIES) as Capability[],
};

export function can(role: Role, capability: Capability): boolean {
  return ROLE_CAPABILITIES[role].includes(capability);
}

export function hasFullAccess(role: Role, area: 'workforce' | 'reports' | 'profile' | 'hr_requests'): boolean {
  if (role === 'manager') return area === 'workforce' || area === 'reports';
  if (role === 'hr') return true;
  return false;
}

export function isLimitedRole(role: Role): boolean {
  return role === 'retiree' || role === 'affiliated';
}

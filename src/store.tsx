import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import type {
  Employee,
  HRRequest,
  NotificationItem,
  AuditEvent,
  AccessAccount,
  LeaveBalance,
  AttendanceRecord,
  Shift,
  Role,
  Locale,
  RequestStatus,
} from './types';
import {
  EMPLOYEES,
  SERVICES,
  INITIAL_REQUESTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_EVENTS,
  ACCESS_ACCOUNTS,
  LEAVE_BALANCES,
  ATTENDANCE,
  SHIFTS,
} from './data/seed';

export interface Session {
  employeeId: string;
  role: Role;
  mfaVerified: boolean;
  loginAt: string;
}

interface AppState {
  session: Session | null;
  pendingAuth: { employeeId: string; role: Role } | null;
  locale: Locale;
  employees: Employee[];
  requests: HRRequest[];
  notifications: NotificationItem[];
  auditEvents: AuditEvent[];
  accessAccounts: AccessAccount[];
  leaveBalances: LeaveBalance[];
  attendance: AttendanceRecord[];
  shifts: Shift[];
}

type Action =
  | { type: 'START_AUTH'; employeeId: string; role: Role }
  | { type: 'CANCEL_AUTH' }
  | { type: 'COMPLETE_AUTH' }
  | { type: 'SIGN_OUT' }
  | { type: 'SWITCH_ROLE'; role: Role; employeeId: string }
  | { type: 'SET_LOCALE'; locale: Locale }
  | { type: 'SUBMIT_REQUEST'; request: HRRequest }
  | { type: 'ADVANCE_REQUEST'; id: string; status: RequestStatus; actor: Employee; comment?: string; assigneeName?: string }
  | { type: 'ADD_NOTIFICATION'; notification: NotificationItem }
  | { type: 'MARK_NOTIFICATION_READ'; id: string }
  | { type: 'MARK_ALL_READ'; recipientId: string }
  | { type: 'ADD_AUDIT'; event: AuditEvent }
  | { type: 'UPDATE_ACCESS_STATE'; employeeId: string; state: AccessAccount['state']; actor: Employee; note: string }
  | { type: 'RESET' };

const STORAGE_KEY = 'usip-adpf-state-v1';

const initialState: AppState = {
  session: null,
  pendingAuth: null,
  locale: 'en',
  employees: EMPLOYEES,
  requests: INITIAL_REQUESTS,
  notifications: INITIAL_NOTIFICATIONS,
  auditEvents: INITIAL_AUDIT_EVENTS,
  accessAccounts: ACCESS_ACCOUNTS,
  leaveBalances: LEAVE_BALANCES,
  attendance: ATTENDANCE,
  shifts: SHIFTS,
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...initialState,
      ...parsed,
      employees: EMPLOYEES,
      leaveBalances: LEAVE_BALANCES,
      attendance: ATTENDANCE,
      shifts: SHIFTS,
    };
  } catch {
    return initialState;
  }
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'START_AUTH':
      return { ...state, pendingAuth: { employeeId: action.employeeId, role: action.role } };
    case 'CANCEL_AUTH':
      return { ...state, pendingAuth: null };
    case 'COMPLETE_AUTH': {
      if (!state.pendingAuth) return state;
      const { employeeId, role } = state.pendingAuth;
      const employee = state.employees.find((e) => e.id === employeeId);
      const audit: AuditEvent = {
        id: `ev-${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: employee?.nameEn ?? 'unknown',
        userId: employeeId,
        role,
        event: 'USIP Login Success',
        category: 'identity',
        target: 'USIP Session',
        outcome: 'success',
        component: 'USIP',
        detail: 'MFA verified (authenticator app).',
      };
      return {
        ...state,
        pendingAuth: null,
        session: { employeeId, role, mfaVerified: true, loginAt: new Date().toISOString() },
        auditEvents: [audit, ...state.auditEvents],
      };
    }
    case 'SIGN_OUT': {
      const employee = state.session ? state.employees.find((e) => e.id === state.session!.employeeId) : null;
      if (!employee || !state.session) return { ...state, session: null };
      const audit: AuditEvent = {
        id: `ev-${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: employee.nameEn,
        userId: employee.id,
        role: state.session.role,
        event: 'USIP Logout',
        category: 'identity',
        target: 'USIP Session',
        outcome: 'success',
        component: 'USIP',
        detail: 'Single sign-out — session terminated.',
      };
      return { ...state, session: null, auditEvents: [audit, ...state.auditEvents] };
    }
    case 'SWITCH_ROLE': {
      const employee = state.employees.find((e) => e.id === action.employeeId);
      if (!employee) return state;
      const audit: AuditEvent = {
        id: `ev-${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: employee.nameEn,
        userId: employee.id,
        role: action.role,
        event: 'Role Switch (Demo)',
        category: 'admin',
        target: 'USIP Session',
        outcome: 'success',
        component: 'USIP',
        detail: `Re-authorized as ${action.role}.`,
      };
      return {
        ...state,
        session: state.session ? { ...state.session, role: action.role, employeeId: action.employeeId } : state.session,
        auditEvents: [audit, ...state.auditEvents],
      };
    }
    case 'SET_LOCALE':
      return { ...state, locale: action.locale };
    case 'SUBMIT_REQUEST':
      return { ...state, requests: [action.request, ...state.requests] };
    case 'ADVANCE_REQUEST': {
      const updated = state.requests.map((r) => {
        if (r.id !== action.id) return r;
        return {
          ...r,
          status: action.status,
          updatedAt: new Date().toISOString(),
          assigneeName: action.assigneeName ?? r.assigneeName,
          history: [
            ...r.history,
            {
              status: action.status,
              timestamp: new Date().toISOString(),
              actor: action.actor.nameEn,
              actorRole: action.actor.role,
              comment: action.comment,
            },
          ],
        };
      });
      return { ...state, requests: updated };
    }
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.notification, ...state.notifications] };
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map((n) => (n.id === action.id ? { ...n, read: true } : n)),
      };
    case 'MARK_ALL_READ':
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.recipientId === action.recipientId ? { ...n, read: true } : n,
        ),
      };
    case 'ADD_AUDIT':
      return { ...state, auditEvents: [action.event, ...state.auditEvents] };
    case 'UPDATE_ACCESS_STATE': {
      const account = state.accessAccounts.find((a) => a.employeeId === action.employeeId);
      if (!account) return state;
      const ts = new Date().toISOString();
      const updatedAccounts = state.accessAccounts.map((a) =>
        a.employeeId === action.employeeId
          ? {
              ...a,
              state: action.state,
              lastLogin: ts,
              lifecycleHistory: [
                ...a.lifecycleHistory,
                { state: action.state, timestamp: ts, actor: action.actor.nameEn, note: action.note },
              ],
            }
          : a,
      );
      const updatedEmployees = state.employees.map((e) =>
        e.id === action.employeeId ? { ...e, status: action.state } : e,
      );
      const audit: AuditEvent = {
        id: `ev-${Date.now()}`,
        timestamp: ts,
        user: action.actor.nameEn,
        userId: action.actor.id,
        role: action.actor.role,
        event: `Access State Change`,
        category: 'admin',
        target: `${action.employeeId}`,
        outcome: 'success',
        component: 'Identity Mgmt',
        detail: `Account moved to ${action.state}. ${action.note}`,
      };
      return { ...state, accessAccounts: updatedAccounts, employees: updatedEmployees, auditEvents: [audit, ...state.auditEvents] };
    }
    case 'RESET':
      return { ...initialState };
    default:
      return state;
  }
}

interface AppContextValue extends AppState {
  dispatch: React.Dispatch<Action>;
  currentEmployee: Employee | null;
  logAudit: (event: Omit<AuditEvent, 'id' | 'timestamp'>) => void;
  generateRef: (code: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    const { employees, leaveBalances, attendance, shifts, ...persistable } = state;
    void employees;
    void leaveBalances;
    void attendance;
    void shifts;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = state.locale;
    document.documentElement.dir = state.locale === 'ar' ? 'rtl' : 'ltr';
  }, [state.locale]);

  const currentEmployee = state.session
    ? state.employees.find((e) => e.id === state.session!.employeeId) ?? null
    : null;

  const logAudit = (event: Omit<AuditEvent, 'id' | 'timestamp'>) => {
    dispatch({ type: 'ADD_AUDIT', event: { ...event, id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, timestamp: new Date().toISOString() } });
  };

  const generateRef = (code: string) => {
    const num = Math.floor(48000 + Math.random() * 9999);
    return `ADPF-${code}-2026-00${num}`;
  };

  const value = useMemo<AppContextValue>(
    () => ({ ...state, dispatch, currentEmployee, logAudit, generateRef }),
    [state, currentEmployee],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function t(key: { en: string; ar: string }, locale: Locale): string {
  return key[locale];
}

export const REQUEST_FLOW: Record<string, RequestStatus[]> = {
  default: ['Draft', 'Submitted', 'Validation', 'UnderReview', 'PendingApproval', 'Approved', 'Processing', 'Completed', 'Closed'],
  noApproval: ['Draft', 'Submitted', 'Validation', 'Processing', 'Completed', 'Closed'],
  returned: ['Returned'],
  rejected: ['Rejected'],
};

export function requestFlowFor(service: (typeof SERVICES)[number]): RequestStatus[] {
  return service.requiresApproval ? REQUEST_FLOW.default : REQUEST_FLOW.noApproval;
}

export function isRequestTerminal(status: RequestStatus): boolean {
  return status === 'Closed' || status === 'Rejected';
}

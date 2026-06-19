export type Role =
  | 'employee'
  | 'manager'
  | 'hr'
  | 'retiree'
  | 'affiliated'
  | 'system_admin'
  | 'security_admin'
  | 'auditor'
  | 'administrator';

export type Locale = 'en' | 'ar';

export type RequestStatus =
  | 'Draft'
  | 'Submitted'
  | 'Validation'
  | 'UnderReview'
  | 'PendingApproval'
  | 'Approved'
  | 'Returned'
  | 'Rejected'
  | 'Processing'
  | 'Completed'
  | 'Closed';

export type AccessState =
  | 'Created'
  | 'Active'
  | 'Updated'
  | 'Suspended'
  | 'RetireeAccess'
  | 'AffiliatedAccess'
  | 'LimitedActive'
  | 'Revoked'
  | 'Expired'
  | 'Terminated';

export type EmploymentType = 'permanent' | 'contract' | 'consultant' | 'retiree' | 'affiliated';

export interface Employee {
  id: string;
  nameEn: string;
  nameAr: string;
  role: Role;
  employmentType: EmploymentType;
  positionEn: string;
  positionAr: string;
  department: string;
  departmentAr: string;
  email: string;
  phone: string;
  employeeNo: string;
  managerId: string | null;
  status: AccessState;
  hireDate: string;
  lastActive: string;
  avatarColor: string;
  city: string;
  nationality: string;
  team?: string[];
}

export interface ServiceDef {
  id: string;
  code: string; // LEA, SIC, etc.
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  icon: string;
  estTime: string;
  requiresApproval: boolean;
  roles: Role[];
  fields: ServiceField[];
}

export interface ServiceField {
  key: string;
  labelEn: string;
  labelAr: string;
  type: 'text' | 'date' | 'number' | 'select' | 'textarea';
  required: boolean;
  options?: { value: string; labelEn: string; labelAr: string }[];
  placeholderEn?: string;
}

export interface RequestHistoryEntry {
  status: RequestStatus;
  timestamp: string;
  actor: string;
  actorRole: Role;
  comment?: string;
}

export interface HRRequest {
  id: string;
  ref: string; // ADPF-LEA-2026-004812
  serviceCode: string;
  serviceNameEn: string;
  serviceNameAr: string;
  requesterId: string;
  requesterName: string;
  requesterNameAr: string;
  department: string;
  status: RequestStatus;
  submittedAt: string;
  updatedAt: string;
  assigneeId?: string;
  assigneeName?: string;
  priority: 'low' | 'medium' | 'high';
  fields: Record<string, string>;
  history: RequestHistoryEntry[];
  channel: 'web' | 'mobile' | 'email';
}

export interface NotificationItem {
  id: string;
  recipientId: string;
  type: 'submitted' | 'accepted' | 'approval_required' | 'approved' | 'rejected' | 'info_required' | 'completed' | 'info';
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
  requestId?: string;
  createdAt: string;
  read: boolean;
  channels: ('in_app' | 'email' | 'sms' | 'mobile')[];
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  user: string;
  userId: string;
  role: Role;
  event: string;
  category: 'identity' | 'business' | 'admin' | 'access';
  target: string;
  outcome: 'success' | 'failure' | 'denied';
  component: 'USIP' | 'HR Web' | 'HR Mobile' | 'Identity Mgmt' | 'Audit';
  detail?: string;
}

export interface AccessAccount {
  employeeId: string;
  state: AccessState;
  role: Role;
  lastLogin: string;
  assignedAt: string;
  lifecycleHistory: { state: AccessState; timestamp: string; actor: string; note: string }[];
}

export interface LeaveBalance {
  employeeId: string;
  annual: { total: number; used: number };
  sick: { total: number; used: number };
  compassionate: { total: number; used: number };
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'present' | 'late' | 'absent' | 'remote' | 'leave';
  hours: number;
}

export interface Shift {
  id: string;
  employeeId: string;
  day: string;
  start: string;
  end: string;
  type: 'morning' | 'evening' | 'off';
}

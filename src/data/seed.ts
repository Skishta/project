import type {
  Employee,
  ServiceDef,
  HRRequest,
  NotificationItem,
  AuditEvent,
  AccessAccount,
  LeaveBalance,
  AttendanceRecord,
  Shift,
} from '../types';

export const EMPLOYEES: Employee[] = [
  {
    id: 'e1', nameEn: 'Ahmed Al Mansoori', nameAr: 'أحمد المنصوري', role: 'employee',
    employmentType: 'permanent', positionEn: 'Pensions Analyst', positionAr: 'محلل المعاشات',
    department: 'Pensions Operations', departmentAr: 'عمليات المعاشات',
    email: 'ahmed.mansoori@adpf.gov.ae', phone: '+971 50 123 4567', employeeNo: 'ADPF-1042',
    managerId: 'e2', status: 'Active', hireDate: '2019-03-15', lastActive: '2026-06-19T08:12:00Z',
    avatarColor: '#269D6A', city: 'Abu Dhabi', nationality: 'UAE', team: ['t1'],
  },
  {
    id: 'e2', nameEn: 'Fatima Al Zaabi', nameAr: 'فاطمة الزعابي', role: 'manager',
    employmentType: 'permanent', positionEn: 'Team Lead, Pensions Operations', positionAr: 'قائد فريق عمليات المعاشات',
    department: 'Pensions Operations', departmentAr: 'عمليات المعاشات',
    email: 'fatima.zaabi@adpf.gov.ae', phone: '+971 50 234 5678', employeeNo: 'ADPF-1087',
    managerId: 'e5', status: 'Active', hireDate: '2016-09-01', lastActive: '2026-06-19T07:55:00Z',
    avatarColor: '#2B6CB0', city: 'Abu Dhabi', nationality: 'UAE',
    team: ['e1', 'e3', 'e4', 'e6', 'e7', 'e8'],
  },
  {
    id: 'e3', nameEn: 'Khalid Al Nahyan', nameAr: 'خالد النهيان', role: 'employee',
    employmentType: 'permanent', positionEn: 'Senior Investment Officer', positionAr: 'مسؤول استثمار أول',
    department: 'Investments', departmentAr: 'الاستثمارات',
    email: 'khalid.nahyan@adpf.gov.ae', phone: '+971 50 345 6789', employeeNo: 'ADPF-1102',
    managerId: 'e2', status: 'Active', hireDate: '2018-01-22', lastActive: '2026-06-18T16:40:00Z',
    avatarColor: '#C8841C', city: 'Abu Dhabi', nationality: 'UAE',
  },
  {
    id: 'e4', nameEn: 'Sara Al Marri', nameAr: 'سارة المري', role: 'employee',
    employmentType: 'contract', positionEn: 'Member Services Specialist', positionAr: 'أخصائي خدمات الأعضاء',
    department: 'Member Services', departmentAr: 'خدمات الأعضاء',
    email: 'sara.marri@adpf.gov.ae', phone: '+971 50 456 7890', employeeNo: 'ADPF-1156',
    managerId: 'e2', status: 'Active', hireDate: '2022-07-04', lastActive: '2026-06-19T09:01:00Z',
    avatarColor: '#9D6A26', city: 'Al Ain', nationality: 'UAE',
  },
  {
    id: 'e5', nameEn: 'Omar Al Suwaidi', nameAr: 'عمر السويدي', role: 'hr',
    employmentType: 'permanent', positionEn: 'HR Manager', positionAr: 'مدير الموارد البشرية',
    department: 'Human Resources', departmentAr: 'الموارد البشرية',
    email: 'omar.suwaidi@adpf.gov.ae', phone: '+971 50 567 8901', employeeNo: 'ADPF-1001',
    managerId: null, status: 'Active', hireDate: '2014-04-10', lastActive: '2026-06-19T08:30:00Z',
    avatarColor: '#14503A', city: 'Abu Dhabi', nationality: 'UAE',
  },
  {
    id: 'e6', nameEn: 'Aisha Al Hashimi', nameAr: 'عائشة الهاشمي', role: 'employee',
    employmentType: 'permanent', positionEn: 'Claims Processor', positionAr: 'معالج المطالبات',
    department: 'Pensions Operations', departmentAr: 'عمليات المعاشات',
    email: 'aisha.hashimi@adpf.gov.ae', phone: '+971 50 678 9012', employeeNo: 'ADPF-1190',
    managerId: 'e2', status: 'Active', hireDate: '2021-11-18', lastActive: '2026-06-19T08:45:00Z',
    avatarColor: '#6A4C93', city: 'Abu Dhabi', nationality: 'UAE',
  },
  {
    id: 'e7', nameEn: 'Younes Al Otaibi', nameAr: 'يونس العتيبي', role: 'employee',
    employmentType: 'permanent', positionEn: 'Compliance Officer', positionAr: 'مسؤول الامتثال',
    department: 'Legal', departmentAr: 'الشؤون القانونية',
    email: 'younes.otaibi@adpf.gov.ae', phone: '+971 50 789 0123', employeeNo: 'ADPF-1203',
    managerId: 'e2', status: 'Active', hireDate: '2020-02-03', lastActive: '2026-06-18T14:20:00Z',
    avatarColor: '#2D6A4F', city: 'Abu Dhabi', nationality: 'Saudi Arabia',
  },
  {
    id: 'e8', nameEn: 'Mariam Al Dhaheri', nameAr: 'مريم الظاهري', role: 'employee',
    employmentType: 'permanent', positionEn: 'Finance Analyst', positionAr: 'محلل مالي',
    department: 'Finance', departmentAr: 'المالية',
    email: 'mariam.dhaheri@adpf.gov.ae', phone: '+971 50 890 1234', employeeNo: 'ADPF-1215',
    managerId: 'e2', status: 'Active', hireDate: '2017-06-12', lastActive: '2026-06-19T07:30:00Z',
    avatarColor: '#7B2D26', city: 'Abu Dhabi', nationality: 'UAE',
  },
  {
    id: 'e9', nameEn: 'Hamad Al Kuwaiti', nameAr: 'حمد الكواري', role: 'employee',
    employmentType: 'permanent', positionEn: 'IT Specialist', positionAr: 'أخصائي تقنية معلومات',
    department: 'Information Technology', departmentAr: 'تقنية المعلومات',
    email: 'hamad.kuwaiti@adpf.gov.ae', phone: '+971 50 901 2345', employeeNo: 'ADPF-1234',
    managerId: 'e5', status: 'Active', hireDate: '2019-09-30', lastActive: '2026-06-19T06:15:00Z',
    avatarColor: '#1D3557', city: 'Abu Dhabi', nationality: 'UAE',
  },
  {
    id: 'e10', nameEn: 'Noura Al Mansouri', nameAr: 'نورة المنصوري', role: 'manager',
    employmentType: 'permanent', positionEn: 'Director, Corporate Support', positionAr: 'مدير دعم الشركات',
    department: 'Corporate Support', departmentAr: 'دعم الشركات',
    email: 'noura.mansouri@adpf.gov.ae', phone: '+971 50 012 3456', employeeNo: 'ADPF-0987',
    managerId: null, status: 'Active', hireDate: '2013-01-05', lastActive: '2026-06-19T05:50:00Z',
    avatarColor: '#40916C', city: 'Abu Dhabi', nationality: 'UAE', team: ['e11'],
  },
  {
    id: 'e11', nameEn: 'Abdullah Al Falasi', nameAr: 'عبد الله الفلاسي', role: 'employee',
    employmentType: 'permanent', positionEn: 'Admin Coordinator', positionAr: 'منسق إداري',
    department: 'Corporate Support', departmentAr: 'دعم الشركات',
    email: 'abdullah.falasi@adpf.gov.ae', phone: '+971 50 112 3456', employeeNo: 'ADPF-1245',
    managerId: 'e10', status: 'Active', hireDate: '2020-08-14', lastActive: '2026-06-18T15:00:00Z',
    avatarColor: '#588157', city: 'Abu Dhabi', nationality: 'UAE',
  },
  {
    id: 'e12', nameEn: 'Hessa Al Rashedi', nameAr: 'حصة الرشيدي', role: 'retiree',
    employmentType: 'retiree', positionEn: 'Retired Member Services Officer', positionAr: 'موظف خدمات أعضاء متقاعد',
    department: 'Member Services', departmentAr: 'خدمات الأعضاء',
    email: 'hessa.rashedi@adpf.gov.ae', phone: '+971 50 210 9876', employeeNo: 'ADPF-0876',
    managerId: null, status: 'RetireeAccess', hireDate: '1998-03-01', lastActive: '2026-06-17T10:00:00Z',
    avatarColor: '#C0432F', city: 'Sharjah', nationality: 'UAE',
  },
  {
    id: 'e13', nameEn: 'Dr. James Whitfield', nameAr: 'د. جيمس ويتفيلد', role: 'affiliated',
    employmentType: 'consultant', positionEn: 'External Investment Consultant', positionAr: 'مستشار استثمار خارجي',
    department: 'Investments', departmentAr: 'الاستثمارات',
    email: 'j.whitfield@advisor-partner.com', phone: '+971 55 555 1212', employeeNo: 'EXT-0031',
    managerId: null, status: 'AffiliatedAccess', hireDate: '2024-01-15', lastActive: '2026-06-18T11:30:00Z',
    avatarColor: '#2B6CB0', city: 'Dubai', nationality: 'United Kingdom',
  },
  {
    id: 'e14', nameEn: 'Salama Al Neyadi', nameAr: 'سلمة النيادي', role: 'security_admin',
    employmentType: 'permanent', positionEn: 'Security Administrator', positionAr: 'مسؤول الأمان',
    department: 'Information Technology', departmentAr: 'تقنية المعلومات',
    email: 'salama.neyadi@adpf.gov.ae', phone: '+971 50 312 4455', employeeNo: 'ADPF-0070',
    managerId: 'e5', status: 'Active', hireDate: '2015-05-20', lastActive: '2026-06-19T08:00:00Z',
    avatarColor: '#14503A', city: 'Abu Dhabi', nationality: 'UAE',
  },
  {
    id: 'e15', nameEn: 'Tariq Al Shehhi', nameAr: 'طارق الشحّي', role: 'auditor',
    employmentType: 'permanent', positionEn: 'Internal Auditor', positionAr: 'مدقق داخلي',
    department: 'Corporate Support', departmentAr: 'دعم الشركات',
    email: 'tariq.shehhi@adpf.gov.ae', phone: '+971 50 412 5566', employeeNo: 'ADPF-0082',
    managerId: 'e10', status: 'Active', hireDate: '2016-10-11', lastActive: '2026-06-19T07:15:00Z',
    avatarColor: '#64748B', city: 'Abu Dhabi', nationality: 'UAE',
  },
];

export const SERVICES: ServiceDef[] = [
  {
    id: 'svc-leave', code: 'LEA', nameEn: 'Annual Leave Request', nameAr: 'طلب إجازة سنوية',
    descEn: 'Submit a request for annual leave entitlement.', descAr: 'تقديم طلب للاستفادة من الإجازة السنوية.',
    icon: 'calendar', estTime: '2-3 business days', requiresApproval: true,
    roles: ['employee', 'manager', 'hr'],
    fields: [
      { key: 'startDate', labelEn: 'Start Date', labelAr: 'تاريخ البداية', type: 'date', required: true },
      { key: 'endDate', labelEn: 'End Date', labelAr: 'تاريخ النهاية', type: 'date', required: true },
      { key: 'days', labelEn: 'Number of Days', labelAr: 'عدد الأيام', type: 'number', required: true },
      {
        key: 'type', labelEn: 'Leave Type', labelAr: 'نوع الإجازة', type: 'select', required: true,
        options: [
          { value: 'annual', labelEn: 'Annual Leave', labelAr: 'إجازة سنوية' },
          { value: 'emergency', labelEn: 'Emergency Leave', labelAr: 'إجازة طارئة' },
          { value: 'compassionate', labelEn: 'Compassionate Leave', labelAr: 'إجازة عارضة' },
        ],
      },
      { key: 'notes', labelEn: 'Notes / Reason', labelAr: 'ملاحظات / السبب', type: 'textarea', required: false, placeholderEn: 'Optional details for your manager' },
    ],
  },
  {
    id: 'svc-sick', code: 'SIC', nameEn: 'Sick Leave', nameAr: 'إجازة مرضية',
    descEn: 'Report sick leave with supporting medical documentation.', descAr: 'الإبلاغ عن إجازة مرضية مع المستندات الطبية.',
    icon: 'heart', estTime: '1-2 business days', requiresApproval: true,
    roles: ['employee', 'manager', 'hr'],
    fields: [
      { key: 'startDate', labelEn: 'Start Date', labelAr: 'تاريخ البداية', type: 'date', required: true },
      { key: 'endDate', labelEn: 'End Date', labelAr: 'تاريخ النهاية', type: 'date', required: true },
      { key: 'days', labelEn: 'Number of Days', labelAr: 'عدد الأيام', type: 'number', required: true },
      { key: 'reason', labelEn: 'Medical Reason', labelAr: 'السبب الطبي', type: 'text', required: true },
    ],
  },
  {
    id: 'svc-attendance', code: 'ATT', nameEn: 'Attendance Correction', nameAr: 'تصحيح الحضور',
    descEn: 'Request correction of an attendance record (missed punch, wrong time).', descAr: 'طلب تصحيح سجل الحضور (تسجيل فائت أو وقت خاطئ).',
    icon: 'clock', estTime: '1 business day', requiresApproval: true,
    roles: ['employee', 'manager', 'hr'],
    fields: [
      { key: 'date', labelEn: 'Date to Correct', labelAr: 'التاريخ للتصحيح', type: 'date', required: true },
      { key: 'correctCheckIn', labelEn: 'Correct Check-in Time', labelAr: 'وقت الدخول الصحيح', type: 'text', required: true },
      { key: 'correctCheckOut', labelEn: 'Correct Check-out Time', labelAr: 'وقت الخروج الصحيح', type: 'text', required: true },
      { key: 'reason', labelEn: 'Reason for Correction', labelAr: 'سبب التصحيح', type: 'textarea', required: true },
    ],
  },
  {
    id: 'svc-emp-cert', code: 'EMP', nameEn: 'Employment Certificate', nameAr: 'شهادة توظيف',
    descEn: 'Request an official employment certificate.', descAr: 'طلب شهادة توظيف رسمية.',
    icon: 'file', estTime: '1 business day', requiresApproval: false,
    roles: ['employee', 'manager', 'hr', 'retiree'],
    fields: [
      { key: 'purpose', labelEn: 'Purpose of Certificate', labelAr: 'الغاية من الشهادة', type: 'text', required: true },
      { key: 'language', labelEn: 'Language', labelAr: 'اللغة', type: 'select', required: true, options: [
        { value: 'en', labelEn: 'English', labelAr: 'إنجليزي' },
        { value: 'ar', labelEn: 'Arabic', labelAr: 'عربي' },
        { value: 'bilingual', labelEn: 'Bilingual', labelAr: 'ثنائي اللغة' },
      ] },
    ],
  },
  {
    id: 'svc-salary-cert', code: 'SAL', nameEn: 'Salary Certificate', nameAr: 'شهادة راتب',
    descEn: 'Request an official salary certificate for banking or visa purposes.', descAr: 'طلب شهادة راتب رسمية لأغراض بنكية أو تأشيرة.',
    icon: 'wallet', estTime: '1 business day', requiresApproval: false,
    roles: ['employee', 'manager', 'hr'],
    fields: [
      { key: 'purpose', labelEn: 'Purpose', labelAr: 'الغاية', type: 'textarea', required: true },
      { key: 'language', labelEn: 'Language', labelAr: 'اللغة', type: 'select', required: true, options: [
        { value: 'en', labelEn: 'English', labelAr: 'إنجليزي' },
        { value: 'ar', labelEn: 'Arabic', labelAr: 'عربي' },
        { value: 'bilingual', labelEn: 'Bilingual', labelAr: 'ثنائي اللغة' },
      ] },
    ],
  },
  {
    id: 'svc-exp-cert', code: 'EXP', nameEn: 'Experience Certificate', nameAr: 'شهادة خبرة',
    descEn: 'Request an experience/service certificate documenting tenure.', descAr: 'طلب شهادة خبرة توثّق مدة الخدمة.',
    icon: 'award', estTime: '2 business days', requiresApproval: false,
    roles: ['employee', 'manager', 'hr', 'retiree'],
    fields: [
      { key: 'purpose', labelEn: 'Purpose', labelAr: 'الغاية', type: 'text', required: true },
      { key: 'language', labelEn: 'Language', labelAr: 'اللغة', type: 'select', required: true, options: [
        { value: 'en', labelEn: 'English', labelAr: 'إنجليزي' },
        { value: 'ar', labelEn: 'Arabic', labelAr: 'عربي' },
        { value: 'bilingual', labelEn: 'Bilingual', labelAr: 'ثنائي اللغة' },
      ] },
    ],
  },
  {
    id: 'svc-update-info', code: 'UPI', nameEn: 'Update Personal Info', nameAr: 'تحديث المعلومات الشخصية',
    descEn: 'Request an update to personal details (phone, address, contact).', descAr: 'طلب تحديث المعلومات الشخصية (الهاتف، العنوان، التواصل).',
    icon: 'user', estTime: '1 business day', requiresApproval: false,
    roles: ['employee', 'manager', 'hr'],
    fields: [
      { key: 'field', labelEn: 'Field to Update', labelAr: 'الحقل للتحديث', type: 'select', required: true, options: [
        { value: 'phone', labelEn: 'Phone Number', labelAr: 'رقم الهاتف' },
        { value: 'address', labelEn: 'Home Address', labelAr: 'عنوان السكن' },
        { value: 'email', labelEn: 'Personal Email', labelAr: 'البريد الإلكتروني الشخصي' },
        { value: 'emergency', labelEn: 'Emergency Contact', labelAr: 'جهة اتصال الطوارئ' },
      ] },
      { key: 'newValue', labelEn: 'New Value', labelAr: 'القيمة الجديدة', type: 'text', required: true },
    ],
  },
  {
    id: 'svc-inquiry', code: 'INQ', nameEn: 'HR Inquiry', nameAr: 'استفسار موارد بشرية',
    descEn: 'General HR inquiry question.', descAr: 'استفسار عام للموارد البشرية.',
    icon: 'help', estTime: '1-2 business days', requiresApproval: false,
    roles: ['employee', 'manager', 'hr', 'retiree', 'affiliated'],
    fields: [
      { key: 'topic', labelEn: 'Topic', labelAr: 'الموضوع', type: 'select', required: true, options: [
        { value: 'policy', labelEn: 'HR Policy', labelAr: 'سياسة الموارد البشرية' },
        { value: 'benefits', labelEn: 'Benefits', labelAr: 'المزايا' },
        { value: 'payroll', labelEn: 'Payroll', labelAr: 'الرواتب' },
        { value: 'other', labelEn: 'Other', labelAr: 'أخرى' },
      ] },
      { key: 'question', labelEn: 'Your Question', labelAr: 'سؤالك', type: 'textarea', required: true },
    ],
  },
  {
    id: 'svc-loan', code: 'LON', nameEn: 'Loan / Advance Inquiry', nameAr: 'استفسار قرض / سلفة',
    descEn: 'Inquire about eligibility for a loan or salary advance.', descAr: 'الاستفسار عن أهلية القرض أو السلفة.',
    icon: 'banknote', estTime: '3 business days', requiresApproval: true,
    roles: ['employee', 'manager', 'hr'],
    fields: [
      { key: 'amount', labelEn: 'Amount (AED)', labelAr: 'المبلغ (درهم)', type: 'number', required: true },
      { key: 'type', labelEn: 'Type', labelAr: 'النوع', type: 'select', required: true, options: [
        { value: 'advance', labelEn: 'Salary Advance', labelAr: 'سلفة راتب' },
        { value: 'loan', labelEn: 'Personal Loan', labelAr: 'قرض شخصي' },
      ] },
      { key: 'reason', labelEn: 'Reason', labelAr: 'السبب', type: 'textarea', required: true },
    ],
  },
  {
    id: 'svc-pension', code: 'PEN', nameEn: 'Pension Statement', nameAr: 'كشف المعاش',
    descEn: 'Request a pension statement (retiree service).', descAr: 'طلب كشف معاش (خدمة المتقاعدين).',
    icon: 'landmark', estTime: '2 business days', requiresApproval: false,
    roles: ['retiree'],
    fields: [
      { key: 'period', labelEn: 'Statement Period', labelAr: 'فترة الكشف', type: 'select', required: true, options: [
        { value: 'current', labelEn: 'Current Year', labelAr: 'السنة الحالية' },
        { value: 'last', labelEn: 'Last Year', labelAr: 'السنة الماضية' },
        { value: 'custom', labelEn: 'Custom Range', labelAr: 'نطاق مخصص' },
      ] },
      { key: 'language', labelEn: 'Language', labelAr: 'اللغة', type: 'select', required: true, options: [
        { value: 'ar', labelEn: 'Arabic', labelAr: 'عربي' },
        { value: 'bilingual', labelEn: 'Bilingual', labelAr: 'ثنائي اللغة' },
      ] },
    ],
  },
];

export const LEAVE_BALANCES: LeaveBalance[] = EMPLOYEES
  .filter((e) => ['employee', 'manager', 'hr'].includes(e.role))
  .map((e, i) => ({
    employeeId: e.id,
    annual: { total: 30, used: [12, 8, 15, 5, 18, 7, 22, 9][i % 8] || 10 },
    sick: { total: 10, used: [2, 0, 3, 1, 5, 0, 1, 2][i % 8] || 1 },
    compassionate: { total: 5, used: [0, 1, 0, 0, 2, 0, 0, 1][i % 8] || 0 },
  }));

export const ATTENDANCE: AttendanceRecord[] = [
  { id: 'a1', employeeId: 'e1', date: '2026-06-19', checkIn: '07:48', checkOut: '16:30', status: 'present', hours: 8.7 },
  { id: 'a2', employeeId: 'e2', date: '2026-06-19', checkIn: '07:55', checkOut: '16:32', status: 'present', hours: 8.6 },
  { id: 'a3', employeeId: 'e1', date: '2026-06-18', checkIn: '08:20', checkOut: '16:30', status: 'late', hours: 8.2 },
  { id: 'a4', employeeId: 'e4', date: '2026-06-18', checkIn: '—', checkOut: '—', status: 'leave', hours: 0 },
  { id: 'a5', employeeId: 'e6', date: '2026-06-19', checkIn: '08:30', checkOut: '16:30', status: 'remote', hours: 8.0 },
  { id: 'a6', employeeId: 'e3', date: '2026-06-17', checkIn: '—', checkOut: '—', status: 'absent', hours: 0 },
  { id: 'a7', employeeId: 'e8', date: '2026-06-19', checkIn: '07:30', checkOut: '16:45', status: 'present', hours: 9.2 },
];

export const SHIFTS: Shift[] = [
  { id: 's1', employeeId: 'e1', day: '2026-06-20', start: '07:30', end: '16:30', type: 'morning' },
  { id: 's2', employeeId: 'e4', day: '2026-06-20', start: '08:00', end: '17:00', type: 'morning' },
  { id: 's3', employeeId: 'e6', day: '2026-06-20', start: '09:00', end: '18:00', type: 'morning' },
  { id: 's4', employeeId: 'e6', day: '2026-06-21', start: '—', end: '—', type: 'off' },
  { id: 's5', employeeId: 'e1', day: '2026-06-22', start: '13:00', end: '22:00', type: 'evening' },
];

const now = '2026-06-19T08:30:00Z';

const seedHistory = (
  items: [status: import('../types').RequestStatus, ts: string, actor: string, role: import('../types').Role, comment?: string][]
) => items.map(([status, timestamp, actor, actorRole, comment]) => ({ status, timestamp, actor, actorRole, comment }));

export const INITIAL_REQUESTS: HRRequest[] = [
  {
    id: 'r1', ref: 'ADPF-LEA-2026-004812', serviceCode: 'LEA', serviceNameEn: 'Annual Leave Request', serviceNameAr: 'طلب إجازة سنوية',
    requesterId: 'e1', requesterName: 'Ahmed Al Mansoori', requesterNameAr: 'أحمد المنصوري', department: 'Pensions Operations',
    status: 'PendingApproval', submittedAt: '2026-06-17T09:12:00Z', updatedAt: now, assigneeId: 'e2', assigneeName: 'Fatima Al Zaabi',
    priority: 'medium', channel: 'web',
    fields: { startDate: '2026-07-06', endDate: '2026-07-10', days: '4', type: 'annual', notes: 'Family vacation' },
    history: seedHistory([
      ['Submitted', '2026-06-17T09:12:00Z', 'Ahmed Al Mansoori', 'employee'],
      ['Validation', '2026-06-17T09:13:00Z', 'System', 'administrator', 'Eligibility validated'],
      ['UnderReview', '2026-06-17T10:00:00Z', 'System', 'administrator', 'Routed to line manager'],
      ['PendingApproval', '2026-06-17T10:01:00Z', 'System', 'administrator', 'Awaiting manager decision'],
    ]),
  },
  {
    id: 'r2', ref: 'ADPF-LEA-2026-004795', serviceCode: 'LEA', serviceNameEn: 'Annual Leave Request', serviceNameAr: 'طلب إجازة سنوية',
    requesterId: 'e4', requesterName: 'Sara Al Marri', requesterNameAr: 'سارة المري', department: 'Member Services',
    status: 'Returned', submittedAt: '2026-06-15T11:00:00Z', updatedAt: '2026-06-16T14:30:00Z', assigneeId: 'e2', assigneeName: 'Fatima Al Zaabi',
    priority: 'high', channel: 'mobile',
    fields: { startDate: '2026-06-25', endDate: '2026-07-05', days: '10', type: 'annual', notes: '' },
    history: seedHistory([
      ['Submitted', '2026-06-15T11:00:00Z', 'Sara Al Marri', 'employee'],
      ['Validation', '2026-06-15T11:01:00Z', 'System', 'administrator'],
      ['PendingApproval', '2026-06-15T11:10:00Z', 'System', 'administrator'],
      ['Returned', '2026-06-16T14:30:00Z', 'Fatima Al Zaabi', 'manager', 'Please attach backup coverage plan for Member Services desk while on leave.'],
    ]),
  },
  {
    id: 'r3', ref: 'ADPF-SIC-2026-004512', serviceCode: 'SIC', serviceNameEn: 'Sick Leave', serviceNameAr: 'إجازة مرضية',
    requesterId: 'e3', requesterName: 'Khalid Al Nahyan', requesterNameAr: 'خالد النهيان', department: 'Investments',
    status: 'Rejected', submittedAt: '2026-06-12T08:00:00Z', updatedAt: '2026-06-13T10:15:00Z', assigneeId: 'e2', assigneeName: 'Fatima Al Zaabi',
    priority: 'medium', channel: 'web',
    fields: { startDate: '2026-06-11', endDate: '2026-06-13', days: '3', reason: 'Flu' },
    history: seedHistory([
      ['Submitted', '2026-06-12T08:00:00Z', 'Khalid Al Nahyan', 'employee'],
      ['PendingApproval', '2026-06-12T08:10:00Z', 'System', 'administrator'],
      ['Rejected', '2026-06-13T10:15:00Z', 'Fatima Al Zaabi', 'manager', 'No medical certificate provided. Please resubmit with doctor report.'],
    ]),
  },
  {
    id: 'r4', ref: 'ADPF-EMP-2026-004601', serviceCode: 'EMP', serviceNameEn: 'Employment Certificate', serviceNameAr: 'شهادة توظيف',
    requesterId: 'e8', requesterName: 'Mariam Al Dhaheri', requesterNameAr: 'مريم الظاهري', department: 'Finance',
    status: 'Completed', submittedAt: '2026-06-05T13:00:00Z', updatedAt: '2026-06-06T10:00:00Z',
    priority: 'low', channel: 'web',
    fields: { purpose: 'Visa application', language: 'bilingual' },
    history: seedHistory([
      ['Submitted', '2026-06-05T13:00:00Z', 'Mariam Al Dhaheri', 'employee'],
      ['Processing', '2026-06-05T14:00:00Z', 'Omar Al Suwaidi', 'hr'],
      ['Completed', '2026-06-06T10:00:00Z', 'Omar Al Suwaidi', 'hr', 'Certificate issued and emailed.'],
    ]),
  },
  {
    id: 'r5', ref: 'ADPF-SAL-2026-004588', serviceCode: 'SAL', serviceNameEn: 'Salary Certificate', serviceNameAr: 'شهادة راتب',
    requesterId: 'e1', requesterName: 'Ahmed Al Mansoori', requesterNameAr: 'أحمد المنصوري', department: 'Pensions Operations',
    status: 'Closed', submittedAt: '2026-05-28T09:30:00Z', updatedAt: '2026-05-30T11:00:00Z',
    priority: 'low', channel: 'mobile',
    fields: { purpose: 'Bank loan application', language: 'ar' },
    history: seedHistory([
      ['Submitted', '2026-05-28T09:30:00Z', 'Ahmed Al Mansoori', 'employee'],
      ['Processing', '2026-05-28T14:00:00Z', 'Omar Al Suwaidi', 'hr'],
      ['Completed', '2026-05-30T10:00:00Z', 'Omar Al Suwaidi', 'hr'],
      ['Closed', '2026-05-30T11:00:00Z', 'System', 'administrator', 'Requester acknowledged.'],
    ]),
  },
  {
    id: 'r6', ref: 'ADPF-INQ-2026-004840', serviceCode: 'INQ', serviceNameEn: 'HR Inquiry', serviceNameAr: 'استفسار موارد بشرية',
    requesterId: 'e6', requesterName: 'Aisha Al Hashimi', requesterNameAr: 'عائشة الهاشمي', department: 'Pensions Operations',
    status: 'Processing', submittedAt: '2026-06-18T15:00:00Z', updatedAt: '2026-06-18T16:00:00Z', assigneeId: 'e5', assigneeName: 'Omar Al Suwaidi',
    priority: 'low', channel: 'web',
    fields: { topic: 'benefits', question: 'What is the process to add a dependent to my health insurance?' },
    history: seedHistory([
      ['Submitted', '2026-06-18T15:00:00Z', 'Aisha Al Hashimi', 'employee'],
      ['Processing', '2026-06-18T16:00:00Z', 'Omar Al Suwaidi', 'hr'],
    ]),
  },
  {
    id: 'r7', ref: 'ADPF-ATT-2026-004821', serviceCode: 'ATT', serviceNameEn: 'Attendance Correction', serviceNameAr: 'تصحيح الحضور',
    requesterId: 'e1', requesterName: 'Ahmed Al Mansoori', requesterNameAr: 'أحمد المنصوري', department: 'Pensions Operations',
    status: 'Submitted', submittedAt: '2026-06-19T07:50:00Z', updatedAt: '2026-06-19T07:50:00Z',
    priority: 'medium', channel: 'web',
    fields: { date: '2026-06-18', correctCheckIn: '07:45', correctCheckOut: '16:30', reason: 'Missed morning punch due to building access issue' },
    history: seedHistory([
      ['Submitted', '2026-06-19T07:50:00Z', 'Ahmed Al Mansoori', 'employee'],
    ]),
  },
  {
    id: 'r8', ref: 'ADPF-LEA-2026-004762', serviceCode: 'LEA', serviceNameEn: 'Annual Leave Request', serviceNameAr: 'طلب إجازة سنوية',
    requesterId: 'e6', requesterName: 'Aisha Al Hashimi', requesterNameAr: 'عائشة الهاشمي', department: 'Pensions Operations',
    status: 'Approved', submittedAt: '2026-06-14T10:00:00Z', updatedAt: '2026-06-15T09:00:00Z', assigneeId: 'e2', assigneeName: 'Fatima Al Zaabi',
    priority: 'medium', channel: 'web',
    fields: { startDate: '2026-08-01', endDate: '2026-08-07', days: '6', type: 'annual', notes: 'Summer break' },
    history: seedHistory([
      ['Submitted', '2026-06-14T10:00:00Z', 'Aisha Al Hashimi', 'employee'],
      ['PendingApproval', '2026-06-14T10:05:00Z', 'System', 'administrator'],
      ['Approved', '2026-06-15T09:00:00Z', 'Fatima Al Zaabi', 'manager', 'Approved. Enjoy your break.'],
    ]),
  },
  {
    id: 'r9', ref: 'ADPF-LON-2026-004700', serviceCode: 'LON', serviceNameEn: 'Loan / Advance Inquiry', serviceNameAr: 'استفسار قرض / سلفة',
    requesterId: 'e8', requesterName: 'Mariam Al Dhaheri', requesterNameAr: 'مريم الظاهري', department: 'Finance',
    status: 'PendingApproval', submittedAt: '2026-06-18T11:00:00Z', updatedAt: '2026-06-18T11:05:00Z', assigneeId: 'e2', assigneeName: 'Fatima Al Zaabi',
    priority: 'high', channel: 'web',
    fields: { amount: '15000', type: 'advance', reason: 'Unexpected medical expense' },
    history: seedHistory([
      ['Submitted', '2026-06-18T11:00:00Z', 'Mariam Al Dhaheri', 'employee'],
      ['Validation', '2026-06-18T11:05:00Z', 'System', 'administrator', 'Within advance limits. Routed to manager.'],
      ['PendingApproval', '2026-06-18T11:05:00Z', 'System', 'administrator'],
    ]),
  },
  {
    id: 'r10', ref: 'ADPF-UPI-2026-004845', serviceCode: 'UPI', serviceNameEn: 'Update Personal Info', serviceNameAr: 'تحديث المعلومات الشخصية',
    requesterId: 'e3', requesterName: 'Khalid Al Nahyan', requesterNameAr: 'خالد النهيان', department: 'Investments',
    status: 'Completed', submittedAt: '2026-06-10T09:00:00Z', updatedAt: '2026-06-10T13:00:00Z',
    priority: 'low', channel: 'mobile',
    fields: { field: 'phone', newValue: '+971 50 345 6789' },
    history: seedHistory([
      ['Submitted', '2026-06-10T09:00:00Z', 'Khalid Al Nahyan', 'employee'],
      ['Processing', '2026-06-10T10:00:00Z', 'Omar Al Suwaidi', 'hr'],
      ['Completed', '2026-06-10T13:00:00Z', 'Omar Al Suwaidi', 'hr', 'Personal info updated in HR Core.'],
    ]),
  },
  {
    id: 'r11', ref: 'ADPF-EMP-2026-004833', serviceCode: 'EMP', serviceNameEn: 'Employment Certificate', serviceNameAr: 'شهادة توظيف',
    requesterId: 'e12', requesterName: 'Hessa Al Rashedi', requesterNameAr: 'حصة الرشيدي', department: 'Member Services',
    status: 'Processing', submittedAt: '2026-06-17T12:00:00Z', updatedAt: '2026-06-17T14:00:00Z', assigneeId: 'e5', assigneeName: 'Omar Al Suwaidi',
    priority: 'low', channel: 'web',
    fields: { purpose: 'Pension documentation', language: 'ar' },
    history: seedHistory([
      ['Submitted', '2026-06-17T12:00:00Z', 'Hessa Al Rashedi', 'retiree'],
      ['Processing', '2026-06-17T14:00:00Z', 'Omar Al Suwaidi', 'hr'],
    ]),
  },
  {
    id: 'r12', ref: 'ADPF-PEN-2026-004820', serviceCode: 'PEN', serviceNameEn: 'Pension Statement', serviceNameAr: 'كشف المعاش',
    requesterId: 'e12', requesterName: 'Hessa Al Rashedi', requesterNameAr: 'حصة الرشيدي', department: 'Member Services',
    status: 'Closed', submittedAt: '2026-06-03T10:00:00Z', updatedAt: '2026-06-05T09:00:00Z',
    priority: 'low', channel: 'web',
    fields: { period: 'current', language: 'ar' },
    history: seedHistory([
      ['Submitted', '2026-06-03T10:00:00Z', 'Hessa Al Rashedi', 'retiree'],
      ['Processing', '2026-06-03T11:00:00Z', 'Omar Al Suwaidi', 'hr'],
      ['Completed', '2026-06-05T08:00:00Z', 'Omar Al Suwaidi', 'hr', 'Pension statement issued.'],
      ['Closed', '2026-06-05T09:00:00Z', 'System', 'administrator'],
    ]),
  },
];

export const ACCESS_ACCOUNTS: AccessAccount[] = EMPLOYEES.map((e, i) => ({
  employeeId: e.id,
  state: e.status,
  role: e.role,
  lastLogin: e.lastActive,
  assignedAt: e.hireDate,
  lifecycleHistory: [
    { state: 'Created', timestamp: e.hireDate, actor: 'Identity Mgmt', note: 'Account provisioned (joiner).' },
    { state: 'Active', timestamp: e.hireDate, actor: 'Identity Mgmt', note: 'Activated on first day.' },
    ...(e.role === 'retiree' ? [{ state: 'RetireeAccess' as const, timestamp: '2024-01-01', actor: 'Identity Mgmt', note: 'Transitioned to retiree access on retirement.' }] : []),
    ...(e.role === 'affiliated' ? [{ state: 'AffiliatedAccess' as const, timestamp: '2024-01-15', actor: 'Identity Mgmt', note: 'Affiliated consultant onboarding.' }] : []),
    ...(i === 7 ? [{ state: 'Suspended' as const, timestamp: '2026-05-01', actor: 'Salama Al Neyadi', note: 'Temporary suspension — access review.' }, { state: 'Active' as const, timestamp: '2026-05-10', actor: 'Salama Al Neyadi', note: 'Reinstated after review.' }] : []),
  ],
}));

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', recipientId: 'e2', type: 'approval_required', titleEn: 'Leave request awaiting your approval', titleAr: 'طلب إجازة بانتظار موافقتك', bodyEn: 'Ahmed Al Mansoori requested 4 days annual leave (ADPF-LEA-2026-004812).', bodyAr: 'طلب أحمد المنصوري 4 أيام إجازة سنوية.', requestId: 'r1', createdAt: '2026-06-17T10:01:00Z', read: false, channels: ['in_app', 'mobile', 'email'] },
  { id: 'n2', recipientId: 'e1', type: 'submitted', titleEn: 'Request submitted', titleAr: 'تم تقديم الطلب', bodyEn: 'Your attendance correction ADPF-ATT-2026-004821 was submitted.', bodyAr: 'تم تقديم تصحيح الحضور الخاص بك.', requestId: 'r7', createdAt: '2026-06-19T07:50:00Z', read: false, channels: ['in_app', 'mobile'] },
  { id: 'n3', recipientId: 'e4', type: 'info_required', titleEn: 'More information required', titleAr: 'مطلوب معلومات إضافية', bodyEn: 'Your leave request ADPF-LEA-2026-004795 was returned. Please add a coverage plan.', bodyAr: 'تم إرجاع طلب إجازتك. يرجى إضافة خطة تغطية.', requestId: 'r2', createdAt: '2026-06-16T14:30:00Z', read: false, channels: ['in_app', 'email', 'sms'] },
  { id: 'n4', recipientId: 'e8', type: 'completed', titleEn: 'Request completed', titleAr: 'اكتمل الطلب', bodyEn: 'Your employment certificate ADPF-EMP-2026-004601 has been issued.', bodyAr: 'تم إصدار شهادة التوظيف الخاصة بك.', requestId: 'r4', createdAt: '2026-06-06T10:00:00Z', read: true, channels: ['in_app', 'email'] },
  { id: 'n5', recipientId: 'e3', type: 'rejected', titleEn: 'Request rejected', titleAr: 'تم رفض الطلب', bodyEn: 'Your sick leave ADPF-SIC-2026-004512 was rejected. Reason: no medical certificate.', bodyAr: 'تم رفض إجازتك المرضية. السبب: لا توجد شهادة طبية.', requestId: 'r3', createdAt: '2026-06-13T10:15:00Z', read: true, channels: ['in_app', 'email', 'sms'] },
  { id: 'n6', recipientId: 'e2', type: 'approval_required', titleEn: 'Salary advance awaiting approval', titleAr: 'سلفة راتب بانتظار الموافقة', bodyEn: 'Mariam Al Dhaheri requested a 15,000 AED salary advance (ADPF-LON-2026-004700).', bodyAr: 'طلبت مريم الظاهري سلفة راتب بقيمة 15,000 درهم.', requestId: 'r9', createdAt: '2026-06-18T11:05:00Z', read: false, channels: ['in_app', 'mobile'] },
  { id: 'n7', recipientId: 'e6', type: 'approved', titleEn: 'Your leave was approved', titleAr: 'تمت الموافقة على إجازتك', bodyEn: 'Your annual leave ADPF-LEA-2026-004762 was approved by your manager.', bodyAr: 'تمت الموافقة على إجازتك السنوية من قبل مديرك.', requestId: 'r8', createdAt: '2026-06-15T09:00:00Z', read: true, channels: ['in_app', 'email'] },
  { id: 'n8', recipientId: 'e15', type: 'info', titleEn: 'Audit retention report', titleAr: 'تقرير الاحتفاظ بالتدقيق', bodyEn: 'Q2 audit retention archive scheduled for 2026-06-30.', bodyAr: 'أرشيف الاحتفاظ بالتدقيق للربع الثاني 2026-06-30.', createdAt: '2026-06-18T08:00:00Z', read: false, channels: ['in_app', 'email'] },
  { id: 'n9', recipientId: 'e14', type: 'info', titleEn: '3 access reviews pending', titleAr: '3 مراجعات وصول معلقة', bodyEn: '3 accounts require access review this week.', bodyAr: '3 حسابات تتطلب مراجعة وصول هذا الأسبوع.', createdAt: '2026-06-19T06:00:00Z', read: false, channels: ['in_app'] },
  { id: 'n10', recipientId: 'e5', type: 'info', titleEn: 'New HR inquiries in queue', titleAr: 'استفسارات موارد بشرية جديدة في قائمة الانتظار', bodyEn: '2 HR inquiries are awaiting your response.', bodyAr: 'هناك استفساران للموارد البشرية بانتظار ردك.', createdAt: '2026-06-18T16:01:00Z', read: false, channels: ['in_app'] },
];

export const INITIAL_AUDIT_EVENTS: AuditEvent[] = [
  { id: 'ev1', timestamp: '2026-06-19T08:12:00Z', user: 'Ahmed Al Mansoori', userId: 'e1', role: 'employee', event: 'USIP Login Success', category: 'identity', target: 'USIP Session', outcome: 'success', component: 'USIP', detail: 'MFA verified (authenticator app).' },
  { id: 'ev2', timestamp: '2026-06-19T08:13:00Z', user: 'Ahmed Al Mansoori', userId: 'e1', role: 'employee', event: 'View HR Services Catalog', category: 'business', target: 'HR Web', outcome: 'success', component: 'HR Web' },
  { id: 'ev3', timestamp: '2026-06-19T07:50:00Z', user: 'Ahmed Al Mansoori', userId: 'e1', role: 'employee', event: 'Submit HR Request', category: 'business', target: 'ADPF-ATT-2026-004821', outcome: 'success', component: 'HR Web', detail: 'Attendance Correction → Submitted.' },
  { id: 'ev4', timestamp: '2026-06-18T16:01:00Z', user: 'Aisha Al Hashimi', userId: 'e6', role: 'employee', event: 'Submit HR Request', category: 'business', target: 'ADPF-INQ-2026-004840', outcome: 'success', component: 'HR Web', detail: 'HR Inquiry → Submitted.' },
  { id: 'ev5', timestamp: '2026-06-17T10:01:00Z', user: 'System', userId: 'system', role: 'administrator', event: 'Request Routing', category: 'business', target: 'ADPF-LEA-2026-004812', outcome: 'success', component: 'HR Web', detail: 'Routed to manager Fatima Al Zaabi.' },
  { id: 'ev6', timestamp: '2026-06-16T14:30:00Z', user: 'Fatima Al Zaabi', userId: 'e2', role: 'manager', event: 'Request Decision — Return', category: 'business', target: 'ADPF-LEA-2026-004795', outcome: 'success', component: 'HR Web', detail: 'Returned for coverage plan.' },
  { id: 'ev7', timestamp: '2026-06-13T10:15:00Z', user: 'Fatima Al Zaabi', userId: 'e2', role: 'manager', event: 'Request Decision — Reject', category: 'business', target: 'ADPF-SIC-2026-004512', outcome: 'success', component: 'HR Web', detail: 'Rejected — no medical certificate.' },
  { id: 'ev8', timestamp: '2026-06-12T07:30:00Z', user: 'unknown', userId: 'unknown', role: 'employee', event: 'USIP Login Failed', category: 'identity', target: 'USIP Session', outcome: 'failure', component: 'USIP', detail: 'Invalid credentials. Generic error shown.' },
  { id: 'ev9', timestamp: '2026-06-12T07:32:00Z', user: 'unknown', userId: 'unknown', role: 'employee', event: 'Access Denied', category: 'access', target: 'HR Web Dashboard', outcome: 'denied', component: 'USIP', detail: 'Anonymous access attempt blocked.' },
  { id: 'ev10', timestamp: '2026-06-15T09:00:00Z', user: 'Fatima Al Zaabi', userId: 'e2', role: 'manager', event: 'Request Decision — Approve', category: 'business', target: 'ADPF-LEA-2026-004762', outcome: 'success', component: 'HR Web', detail: 'Leave approved (6 days).' },
  { id: 'ev11', timestamp: '2026-06-11T09:00:00Z', user: 'Salama Al Neyadi', userId: 'e14', role: 'security_admin', event: 'Account Access Review', category: 'admin', target: 'e8 — Mariam Al Dhaheri', outcome: 'success', component: 'Identity Mgmt', detail: 'Reviewed Active state.' },
  { id: 'ev12', timestamp: '2026-06-10T13:00:00Z', user: 'Omar Al Suwaidi', userId: 'e5', role: 'hr', event: 'Request Completed', category: 'business', target: 'ADPF-UPI-2026-004845', outcome: 'success', component: 'HR Web', detail: 'Personal info updated in HR Core.' },
  { id: 'ev13', timestamp: '2026-06-09T08:00:00Z', user: 'Salama Al Neyadi', userId: 'e14', role: 'security_admin', event: 'Role Assignment', category: 'admin', target: 'e15 — Tariq Al Shehhi', outcome: 'success', component: 'Identity Mgmt', detail: 'Assigned Auditor role.' },
  { id: 'ev14', timestamp: '2026-06-08T14:00:00Z', user: 'Tariq Al Shehhi', userId: 'e15', role: 'auditor', event: 'Audit Log Export', category: 'admin', target: 'Audit Log', outcome: 'success', component: 'Audit', detail: 'Exported Q2 audit events (CSV).' },
  { id: 'ev15', timestamp: '2026-06-05T09:00:00Z', user: 'System', userId: 'system', role: 'administrator', event: 'Request Closed', category: 'business', target: 'ADPF-PEN-2026-004820', outcome: 'success', component: 'HR Web', detail: 'Auto-closed after acknowledgement.' },
];

export type UserRole = 'founder' | 'partner';

export type PartnershipTab =
  | 'dashboard'
  | 'daily'
  | 'tasks'
  | 'crm'
  | 'finance'
  | 'evaluation'
  | 'decision';

export type AttendanceStatus = 'present' | 'half_day' | 'absent' | 'leave';
export type ReportReviewStatus =
  | 'pending_review'
  | 'approved'
  | 'clarification_requested'
  | 'rejected';

export interface VisitGeoTag {
  label: string;
  lat?: number;
  lng?: number;
  consentedAt: string;
}

export interface DailyReport {
  id: string;
  date: string; // YYYY-MM-DD
  dayNumber: number; // 1..60
  loginTime: string; // HH:mm
  workStartTime: string; // HH:mm
  workEndTime: string; // HH:mm
  workingHours: number;
  assignedTaskIds: string[];
  completedTaskIds: string[];
  completedTasksSummary: string;
  retailerVisitsCount: number;
  newLeadsCount: number;
  ordersGeneratedCount: number;
  ordersGeneratedValue: number;
  paymentCollectionsAmount: number;
  problemsEncountered: string;
  tomorrowsPlan: string;
  supportingNotes: string;
  evidenceRef: string;
  visitLocation?: VisitGeoTag;
  attendanceStatus: AttendanceStatus;
  submittedAt: string; // ISO
  submittedBeforeEod: boolean;
  founderStatus: ReportReviewStatus;
  founderFeedback?: string;
  reviewedAt?: string;
}

export type TaskCategory =
  | 'Sales'
  | 'Retailer acquisition'
  | 'Customer follow-up'
  | 'Procurement'
  | 'Inventory'
  | 'Packaging coordination'
  | 'Delivery'
  | 'Finance'
  | 'Administration';

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TaskStatus =
  | 'Pending'
  | 'In Progress'
  | 'Completed'
  | 'Overdue'
  | 'Rejected';
export type TaskApprovalStatus = 'pending_review' | 'approved' | 'rejected';

export interface PartnerTask {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  assignedTo: 'Proposed Partner' | 'Founder & Partner';
  priority: TaskPriority;
  dueDate: string; // YYYY-MM-DD
  status: TaskStatus;
  completionNotes: string;
  evidence: string;
  founderApproval: TaskApprovalStatus;
  founderRemarks?: string;
  missedDeadlineCount: number;
  reopenedCount: number;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export type LeadStage =
  | 'New'
  | 'Contacted'
  | 'Interested'
  | 'Sample Given'
  | 'First Paid Order'
  | 'Active Retailer'
  | 'Repeat Customer';

export type RetailerCategory =
  | 'Supermarket'
  | 'Provision Store'
  | 'Dry Fish Specialist'
  | 'Hotel / Catering'
  | 'Wholesale Sub-dealer';

export type PaymentStatus = 'Unpaid' | 'Partial' | 'Paid';
export type PaymentMode = 'Cash' | 'UPI' | 'Bank Transfer';

export interface RetailerVisitLog {
  id: string;
  date: string; // YYYY-MM-DD
  notes: string;
  outcome: string;
  locationLabel?: string;
  lat?: number;
  lng?: number;
  consented?: boolean;
}

export interface RetailerOrderRecord {
  id: string;
  date: string; // YYYY-MM-DD
  productSummary: string;
  amount: number;
  paidAmount: number;
  paymentStatus: PaymentStatus;
  paymentMode?: PaymentMode;
  isFirstOrder: boolean;
  isRepeatOrder: boolean;
  approvedByFounder: boolean;
  collectionDate?: string;
  stockBatchNote?: string;
}

export interface RetailerLead {
  id: string;
  retailerName: string;
  contactPerson: string;
  phone: string;
  location: string;
  category: RetailerCategory;
  stage: LeadStage;
  firstContactDate: string;
  followUpDate: string;
  productInterest: string;
  sampleProvided: boolean;
  sampleDetails?: string;
  firstOrderDate?: string;
  totalOrderValue: number;
  paidAmount: number;
  paymentStatus: PaymentStatus;
  repeatOrdersCount: number;
  customerFeedback: string;
  visits: RetailerVisitLog[];
  orders: RetailerOrderRecord[];
  createdAt: string;
  updatedAt: string;
}

export type ExpenseCategory =
  | 'Fuel & Travel'
  | 'Sample Distribution'
  | 'Packaging & Supplies'
  | 'Procurement / Freight'
  | 'Market Promotion'
  | 'Administration';

export type ExpenseApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface ExpenseRecord {
  id: string;
  date: string;
  category: ExpenseCategory;
  description: string;
  amount: number;
  paymentMode: PaymentMode;
  evidenceRef: string;
  submittedBy: UserRole;
  approvalStatus: ExpenseApprovalStatus;
  founderNote?: string;
  approvedAt?: string;
}

export type CapitalEntryType =
  | 'Capital Deposit'
  | 'Working Capital Advance'
  | 'Partner Evaluation Compensation';

export type CapitalVerificationStatus = 'pending' | 'verified' | 'disputed';

export interface CapitalContribution {
  id: string;
  date: string;
  party: 'Founder' | 'Proposed Partner';
  type: CapitalEntryType;
  amount: number;
  mode: PaymentMode;
  reference: string;
  notes: string;
  verificationStatus: CapitalVerificationStatus;
  verifiedAt?: string;
}

export type EvaluationCategoryKey =
  | 'commitment'
  | 'execution'
  | 'sales'
  | 'financial'
  | 'teamwork';

export interface IndicatorScore {
  key: string;
  label: string;
  founderScore: number | null;
  note: string;
}

export interface CategoryEvaluation {
  key: EvaluationCategoryKey;
  title: string;
  weight: number; // Percentage summing to 100
  founderScore: number | null; // 0-100 assigned by Founder
  writtenEvidence: string;
  indicators: IndicatorScore[];
  updatedAt?: string;
}

export interface PrivateFounderNote {
  id: string;
  createdAt: string;
  dayNumber: number;
  category: EvaluationCategoryKey | 'general';
  sentiment: 'positive' | 'watch' | 'risk';
  note: string;
}

export type FinalDecisionStatus =
  | 'pending'
  | 'approve_partnership'
  | 'extend_evaluation'
  | 'decline_partnership';

export interface LegalChecklist {
  partnershipDeedDrafted: boolean;
  capitalAuditCompleted: boolean;
  financialRecordsReconciled: boolean;
  roleCharterSigned: boolean;
  founderFinalSignoff: boolean;
}

export interface FinalDecisionRecord {
  status: FinalDecisionStatus;
  decisionDate?: string;
  rationale: string;
  proposedEquityTerms: string;
  legalChecklist: LegalChecklist;
  decidedBy?: string;
}

export interface EvaluationConfig {
  founderName: string;
  partnerName: string;
  partnerPhone: string;
  partnerLoginId: string;
  partnerPasscode: string;
  marketFocus: string;
  startDate: string; // YYYY-MM-DD
  totalDays: number; // 60
  agreedMonthlyCompensation: number;
  intendedFounderCapital: number;
  intendedPartnerCapital: number;
  founderPin: string;
  initialOwnershipAllocated: boolean; // Always false during evaluation
}

export interface PartnershipState {
  config: EvaluationConfig;
  dailyReports: DailyReport[];
  tasks: PartnerTask[];
  retailers: RetailerLead[];
  expenses: ExpenseRecord[];
  capitalEntries: CapitalContribution[];
  evaluations: Record<EvaluationCategoryKey, CategoryEvaluation>;
  privateNotes: PrivateFounderNote[];
  finalDecision: FinalDecisionRecord;
  lastPartnerLoginAt?: string;
  lastUpdatedAt: string;
}

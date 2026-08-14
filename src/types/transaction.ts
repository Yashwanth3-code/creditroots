export type TransactionType = 
  | 'INFORMAL_LOAN'
  | 'REPAYMENT'
  | 'ADJUSTMENT'
  | 'DISPUTE';

export type TransactionStatus = 
  | 'PENDING'
  | 'UNDER_INVESTIGATION'
  | 'CERTIFIED'
  | 'CONFLICT_DETECTED'
  | 'ESCALATED'
  | 'DISPUTED';

export type PaymentMethod = 
  | 'UPI'
  | 'BANK_TRANSFER'
  | 'CASH'
  | 'OTHER';

export type EvidenceStatus = 
  | 'NONE'
  | 'PARTIAL'
  | 'AVAILABLE'
  | 'MULTIPLE_SOURCES';

export type TransactionVerificationStatus = 
  | 'NOT_STARTED'
  | 'PENDING'
  | 'IN_PROGRESS'
  | 'VERIFIED'
  | 'REQUIRES_REVIEW';

export interface Transaction {
  id: string;
  borrowerId: string;
  borrowerName: string;
  lenderId: string;
  lenderName: string;
  amount: number;
  type: TransactionType;
  transactionDate: string;
  dueDate: string;
  paymentMethod: PaymentMethod;
  purpose: string;
  status: TransactionStatus;
  evidenceStatus: EvidenceStatus;
  verificationStatus: TransactionVerificationStatus;
  parentTransactionId?: string | null;
  reference: string;
  createdAt: string;
  fingerprint: string;
}

export interface BorrowerSummary {
  borrowerId: string;
  borrowerName: string;
  totalLoans: number;
  totalRepaid: number;
  outstandingBalance: number;
}

export interface LenderSummary {
  lenderId: string;
  lenderName: string;
  totalDisbursed: number;
  totalRecovered: number;
  activeLoansCount: number;
}

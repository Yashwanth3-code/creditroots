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

import { FinancialStatus, RiskLevel } from './index';

export interface BorrowerEntity {
  id: string;
  name: string;
  city: string;
  business: string;
}

export interface LenderEntity {
  id: string;
  name: string;
  type: string;
  regNumber?: string;
}

export interface BorrowerSummary {
  borrowerId: string;
  borrowerName: string;
  city: string;
  business: string;
  totalLoans: number;
  totalRepaid: number;
  outstandingBalance: number;
  activeLoansCount: number;
  completedLoansCount: number;
  counterpartiesCount: number;
  repaymentRate: number;
  riskScore: number;
  riskLevel: RiskLevel;
  status: FinancialStatus;
  transactions: Transaction[];
}

export interface LenderSummary {
  lenderId: string;
  lenderName: string;
  type: string;
  regNumber?: string;
  totalDisbursed: number;
  totalRecovered: number;
  outstandingExposure: number;
  activeLoansCount: number;
  activeBorrowersCount: number;
  recoveryRate: number;
  trustScore: number;
  status: FinancialStatus;
  transactions: Transaction[];
}


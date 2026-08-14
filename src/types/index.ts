export type FinancialStatus = 
  | 'CERTIFIED'
  | 'UNDER_INVESTIGATION'
  | 'MORE_EVIDENCE_REQUIRED'
  | 'ESCALATED'
  | 'DISPUTED'
  | 'VERIFIED'
  | 'CONFLICT_DETECTED'
  | 'REVOKED'
  | 'EXPIRED';

export type EvidenceClass = 
  | 'BANK_STATEMENT'
  | 'UPI_LEDGER'
  | 'INFORMAL_MEMO'
  | 'GST_RETURN'
  | 'UTILITY_RECEIPT'
  | 'SUPPLIER_INVOICE'
  | 'TRADE_RECEIVABLE'
  | 'SELF_DECLARATION';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type ConsentState = 'ACTIVE' | 'PENDING_APPROVAL' | 'REVOKED' | 'EXPIRED';

export type VerificationPipelineStage = 
  | 'INGESTION'
  | 'SIGNATURE_VERIFICATION'
  | 'CROSS_REFERENCE'
  | 'COUNTERPARTY_MATCH'
  | 'RISK_SCORING'
  | 'CERTIFICATION';

export type NavRouteId = 
  | 'overview'
  | 'ledger'
  | 'verification'
  | 'evidence'
  | 'borrowers'
  | 'lenders'
  | 'risk_fraud'
  | 'credit_records'
  | 'consents'
  | 'audit';

export interface NavRoute {
  id: NavRouteId;
  label: string;
  badge?: string;
  iconName: string;
  description: string;
}

export interface TransactionRecord {
  id: string;
  timestamp: string;
  counterparty: string;
  counterpartyId: string;
  amount: number;
  currency: string;
  status: FinancialStatus;
  evidenceClass: EvidenceClass;
  confidenceScore: number; // 0 to 100
  riskLevel: RiskLevel;
  settlementDate: string;
  auditHash: string;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  event: string;
  actor: string;
  targetId: string;
  status: FinancialStatus;
  hashDigest: string;
}

export interface MetricSummary {
  label: string;
  value: string;
  subtext?: string;
  trend?: 'positive' | 'negative' | 'neutral';
  status?: FinancialStatus;
}

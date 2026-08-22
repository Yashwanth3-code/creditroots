import { EvidenceClass, FinancialStatus, RiskLevel } from './index';
import { Transaction } from './transaction';

export interface EvidenceDocument {
  id: string;
  transactionId?: string;
  borrowerId: string;
  borrowerName: string;
  lenderId?: string;
  lenderName?: string;
  evidenceClass: EvidenceClass;
  title: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  sha256Digest: string;
  ocrConfidence: number; // 0 to 100
  extractedAmount?: number;
  extractedDate?: string;
  extractedReference?: string;
  status: FinancialStatus;
  summary: string;
}

export interface AgentToolCallLog {
  id: string;
  toolName: string;
  inputParams: Record<string, any>;
  outputResult: string;
  status: 'SUCCESS' | 'WARNING' | 'FAILED';
  executionTimeMs: number;
  timestamp: string;
}

export interface VerificationSignal {
  id: string;
  name: string;
  weight: number; // 0 to 100
  matched: boolean;
  score: number;
  details: string;
}

export type AgentStageId = 
  | 'INGESTION'
  | 'IDENTITY'
  | 'DUAL_CONFIRM'
  | 'CASH_FLOW'
  | 'TRUST_SCORE'
  | 'EVIDENCE'
  | 'AGENT_AI'
  | 'CERTIFY';

export interface VerificationJob {
  id: string;
  transactionId: string;
  transaction: Transaction;
  title: string;
  borrowerName: string;
  lenderName: string;
  amount: number;
  startedAt: string;
  completedAt?: string;
  currentStage: AgentStageId;
  stageProgress: Record<AgentStageId, 'pending' | 'active' | 'completed' | 'failed'>;
  overallConfidenceScore: number;
  riskLevel: RiskLevel;
  status: FinancialStatus;
  signals: VerificationSignal[];
  toolCalls: AgentToolCallLog[];
  agentDecision: string;
  agentReasoning: string;
  auditHash: string;
}

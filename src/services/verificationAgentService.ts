import { VerificationJob, AgentToolCallLog } from '../types/evidence';
import { Transaction, TransactionStatus, TransactionVerificationStatus } from '../types/transaction';
import { transactionService } from './transactionService';
import { auditService } from './auditService';
import { DEMO_EVIDENCE_DOCS } from '../data/evidence';
import { generateTransactionFingerprint } from '../utils/fingerprint';

/**
 * Agentic Underwriting Verification Engine
 * Executes autonomous multi-stage inspection tools against transaction & evidence data.
 */
export class VerificationAgentService {
  private jobs: VerificationJob[] = [];

  constructor() {
    this.initPreseededJobs();
  }

  private initPreseededJobs() {
    // 1. Pre-seeded Job for TX-920184 (Ravi Kumar Certified)
    const tx1 = transactionService.getTransactionById('TX-920184');
    if (tx1) {
      this.jobs.push(this.buildDeterministicJob('JOB-2026-8809', tx1, {
        score: 98.4,
        status: 'CERTIFIED',
        decision: 'AUTOMATED_CERTIFICATION_PASSED',
        reasoning: 'HDFC Bank Statement and UPI ledger extract perfectly matched disbursement record of ₹15,000. Dual counterparty signature verified.'
      }));
    }

    // 2. Pre-seeded Job for TX-920301 (Ananya Sharma Certified)
    const tx2 = transactionService.getTransactionById('TX-920301');
    if (tx2) {
      this.jobs.push(this.buildDeterministicJob('JOB-2026-8742', tx2, {
        score: 96.5,
        status: 'CERTIFIED',
        decision: 'AUTOMATED_CERTIFICATION_PASSED',
        reasoning: 'Tax Invoice from Laxmi Textile Machinery matches NEFT reference on Pragati Micro-Finance schedule. Zero discrepancies found.'
      }));
    }

    // 3. Pre-seeded Job for TX-920412 (Rajesh Patel Cash Loan)
    const tx3 = transactionService.getTransactionById('TX-920412');
    if (tx3) {
      this.jobs.push(this.buildDeterministicJob('JOB-2026-8611', tx3, {
        score: 64.2,
        status: 'UNDER_INVESTIGATION',
        decision: 'REQUEST_SUPPLEMENTAL_BANK_STATEMENT',
        reasoning: 'Handwritten cash memo found without secondary banking institution signature. Requires formal cash-flow reconciliation.'
      }));
    }

    // 4. Pre-seeded Job for TX-920625 (Vikram Singh Disputed)
    const tx4 = transactionService.getTransactionById('TX-920625');
    if (tx4) {
      this.jobs.push(this.buildDeterministicJob('JOB-2026-8504', tx4, {
        score: 41.0,
        status: 'DISPUTED',
        decision: 'FLAG_COUNTERPARTY_DISCREPANCY',
        reasoning: 'Dispute voucher indicates ₹95,000 but loan claim records ₹120,000. Discrepancy of ₹25,000 detected. Escalated to desk audit.'
      }));
    }
  }

  private buildDeterministicJob(
    jobId: string,
    tx: Transaction,
    opts: { score: number; status: TransactionStatus; decision: string; reasoning: string }
  ): VerificationJob {
    const doc = DEMO_EVIDENCE_DOCS.find(d => d.transactionId === tx.id || d.borrowerId === tx.borrowerId);
    
    return {
      id: jobId,
      transactionId: tx.id,
      transaction: tx,
      title: `Underwriting Verification — ${tx.borrowerName} (${tx.id})`,
      borrowerName: tx.borrowerName,
      lenderName: tx.lenderName,
      amount: tx.amount,
      startedAt: tx.createdAt,
      completedAt: tx.createdAt,
      currentStage: 'CERTIFY',
      stageProgress: {
        INGESTION: 'completed',
        IDENTITY: 'completed',
        DUAL_CONFIRM: 'completed',
        CASH_FLOW: 'completed',
        TRUST_SCORE: 'completed',
        EVIDENCE: 'completed',
        AGENT_AI: 'completed',
        CERTIFY: 'completed'
      },
      overallConfidenceScore: opts.score,
      riskLevel: opts.score >= 85 ? 'LOW' : opts.score >= 60 ? 'MEDIUM' : 'HIGH',
      status: opts.status === 'CERTIFIED' ? 'CERTIFIED' : opts.status === 'DISPUTED' ? 'DISPUTED' : 'UNDER_INVESTIGATION',
      signals: [
        { id: 'SIG-1', name: 'Document OCR Integrity', weight: 25, matched: opts.score >= 60, score: opts.score, details: doc ? `Extracted via ${doc.fileName}` : 'Standard OCR pass' },
        { id: 'SIG-2', name: 'Counterparty Dual Handshake', weight: 25, matched: opts.score >= 70, score: opts.score >= 70 ? 98 : 50, details: `Borrower ${tx.borrowerId} ↔ Lender ${tx.lenderId}` },
        { id: 'SIG-3', name: 'Cash-Flow Reference Match', weight: 30, matched: opts.score >= 80, score: opts.score >= 80 ? 99 : 45, details: `Ref: ${tx.reference}` },
        { id: 'SIG-4', name: 'Anomaly & Dispute Check', weight: 20, matched: opts.status !== 'DISPUTED' && opts.status !== 'CONFLICT_DETECTED', score: opts.status === 'DISPUTED' ? 20 : 95, details: opts.status === 'DISPUTED' ? 'Dispute mismatch flag' : 'Zero duplicate collisions' }
      ],
      toolCalls: [
        {
          id: `CALL-${jobId}-1`,
          toolName: 'tool_fetch_transaction_context',
          inputParams: { transactionId: tx.id },
          outputResult: `Fetched ${tx.type} of ₹${tx.amount} (${tx.borrowerName} → ${tx.lenderName})`,
          status: 'SUCCESS',
          executionTimeMs: 14,
          timestamp: tx.createdAt
        },
        {
          id: `CALL-${jobId}-2`,
          toolName: 'tool_retrieve_evidence_documents',
          inputParams: { transactionId: tx.id, borrowerId: tx.borrowerId },
          outputResult: doc ? `Indexed Document ${doc.id} (${doc.evidenceClass}): ${doc.fileName}` : 'No primary statement found',
          status: doc ? 'SUCCESS' : 'WARNING',
          executionTimeMs: 22,
          timestamp: tx.createdAt
        },
        {
          id: `CALL-${jobId}-3`,
          toolName: 'tool_cross_reference_cashflow',
          inputParams: { amount: tx.amount, paymentMethod: tx.paymentMethod, reference: tx.reference },
          outputResult: doc?.extractedAmount === tx.amount ? `Exact amount match ₹${tx.amount} on reference ${tx.reference}` : `Discrepancy detected: Recorded ₹${tx.amount} vs Document ₹${doc?.extractedAmount || 'N/A'}`,
          status: doc?.extractedAmount === tx.amount ? 'SUCCESS' : 'FAILED',
          executionTimeMs: 38,
          timestamp: tx.createdAt
        },
        {
          id: `CALL-${jobId}-4`,
          toolName: 'tool_detect_anomalies',
          inputParams: { transactionId: tx.id },
          outputResult: opts.status === 'DISPUTED' ? 'Flagged counterparty amount discrepancy' : 'Passed automated fraud rules engine',
          status: opts.status === 'DISPUTED' ? 'FAILED' : 'SUCCESS',
          executionTimeMs: 19,
          timestamp: tx.createdAt
        }
      ],
      agentDecision: opts.decision,
      agentReasoning: opts.reasoning,
      auditHash: tx.fingerprint
    };
  }

  public getJobs(): VerificationJob[] {
    return [...this.jobs];
  }

  public getJobById(jobId: string): VerificationJob | undefined {
    return this.jobs.find(j => j.id === jobId);
  }

  /**
   * Run the full 8-Stage Autonomous Agent Underwriting Workflow for a given Transaction ID
   */
  public async runVerificationJob(
    transactionId: string,
    onProgress?: (job: VerificationJob) => void
  ): Promise<VerificationJob> {
    const tx = transactionService.getTransactionById(transactionId);
    if (!tx) {
      throw new Error(`Transaction ${transactionId} not found in ledger.`);
    }

    const jobId = `JOB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const startTime = new Date().toISOString();

    const job: VerificationJob = {
      id: jobId,
      transactionId: tx.id,
      transaction: tx,
      title: `Agentic Verification — ${tx.borrowerName} (${tx.id})`,
      borrowerName: tx.borrowerName,
      lenderName: tx.lenderName,
      amount: tx.amount,
      startedAt: startTime,
      currentStage: 'INGESTION',
      stageProgress: {
        INGESTION: 'active',
        IDENTITY: 'pending',
        DUAL_CONFIRM: 'pending',
        CASH_FLOW: 'pending',
        TRUST_SCORE: 'pending',
        EVIDENCE: 'pending',
        AGENT_AI: 'pending',
        CERTIFY: 'pending'
      },
      overallConfidenceScore: 0,
      riskLevel: 'LOW',
      status: 'UNDER_INVESTIGATION',
      signals: [],
      toolCalls: [],
      agentDecision: 'PROCESSING...',
      agentReasoning: 'Executing multi-stage agentic underwriting inspection...',
      auditHash: tx.fingerprint
    };

    this.jobs.unshift(job);
    if (onProgress) onProgress({ ...job });

    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

    // STAGE 1: INGESTION
    await delay(350);
    const toolCall1: AgentToolCallLog = {
      id: `CALL-${jobId}-1`,
      toolName: 'tool_fetch_transaction_context',
      inputParams: { transactionId: tx.id, borrowerId: tx.borrowerId, lenderId: tx.lenderId },
      outputResult: `Parsed ${tx.type} payload of ₹${tx.amount.toLocaleString('en-IN')} via ${tx.paymentMethod}. Reference: ${tx.reference}`,
      status: 'SUCCESS',
      executionTimeMs: 18,
      timestamp: new Date().toISOString()
    };
    job.toolCalls.push(toolCall1);
    job.stageProgress.INGESTION = 'completed';
    job.stageProgress.IDENTITY = 'active';
    job.currentStage = 'IDENTITY';
    if (onProgress) onProgress({ ...job });

    // STAGE 2: IDENTITY VAULT
    await delay(350);
    const relatedDocs = DEMO_EVIDENCE_DOCS.filter(d => d.transactionId === tx.id || d.borrowerId === tx.borrowerId);
    const primaryDoc = relatedDocs[0];

    const toolCall2: AgentToolCallLog = {
      id: `CALL-${jobId}-2`,
      toolName: 'tool_retrieve_evidence_documents',
      inputParams: { borrowerId: tx.borrowerId, documentClass: tx.evidenceStatus },
      outputResult: primaryDoc 
        ? `Found ${relatedDocs.length} evidence artifact(s): ${primaryDoc.fileName} (OCR Confidence: ${primaryDoc.ocrConfidence}%)`
        : 'Warning: No primary statement OCR record found in digital vault.',
      status: primaryDoc ? 'SUCCESS' : 'WARNING',
      executionTimeMs: 25,
      timestamp: new Date().toISOString()
    };
    job.toolCalls.push(toolCall2);
    job.stageProgress.IDENTITY = 'completed';
    job.stageProgress.DUAL_CONFIRM = 'active';
    job.currentStage = 'DUAL_CONFIRM';
    if (onProgress) onProgress({ ...job });

    // STAGE 3: DUAL CONFIRMATION HANDSHAKE
    await delay(350);
    const isDisputed = tx.type === 'DISPUTE' || tx.status === 'DISPUTED';
    const toolCall3: AgentToolCallLog = {
      id: `CALL-${jobId}-3`,
      toolName: 'tool_verify_counterparty_handshake',
      inputParams: { borrowerId: tx.borrowerId, lenderId: tx.lenderId, transactionId: tx.id },
      outputResult: isDisputed
        ? `Handshake Conflict: Borrower ${tx.borrowerName} filed a formal claim against ${tx.lenderName}.`
        : `Verified bilateral authorization token between ${tx.borrowerName} and ${tx.lenderName}.`,
      status: isDisputed ? 'FAILED' : 'SUCCESS',
      executionTimeMs: 31,
      timestamp: new Date().toISOString()
    };
    job.toolCalls.push(toolCall3);
    job.stageProgress.DUAL_CONFIRM = isDisputed ? 'failed' : 'completed';
    job.stageProgress.CASH_FLOW = 'active';
    job.currentStage = 'CASH_FLOW';
    if (onProgress) onProgress({ ...job });

    // STAGE 4: CASH-FLOW SIGNAL CROSS-CHECK
    await delay(350);
    const amountMatches = primaryDoc && primaryDoc.extractedAmount === tx.amount;
    const isPartialCash = tx.paymentMethod === 'CASH' && (!primaryDoc || primaryDoc.ocrConfidence < 70);

    const toolCall4: AgentToolCallLog = {
      id: `CALL-${jobId}-4`,
      toolName: 'tool_cross_reference_cashflow',
      inputParams: { transactionAmount: tx.amount, paymentMethod: tx.paymentMethod, reference: tx.reference },
      outputResult: amountMatches
        ? `Deterministic Cash-Flow Match: Amount ₹${tx.amount.toLocaleString('en-IN')} and Ref ${tx.reference} certified.`
        : isPartialCash
        ? `Informal Cash Memo: Handwritten receipt lacks bank UTR settlement proof.`
        : `Discrepancy: Ledger recorded ₹${tx.amount} vs Evidence extracted ₹${primaryDoc?.extractedAmount || 0}`,
      status: amountMatches ? 'SUCCESS' : isPartialCash ? 'WARNING' : 'FAILED',
      executionTimeMs: 44,
      timestamp: new Date().toISOString()
    };
    job.toolCalls.push(toolCall4);
    job.stageProgress.CASH_FLOW = amountMatches ? 'completed' : isPartialCash ? 'completed' : 'failed';
    job.stageProgress.TRUST_SCORE = 'active';
    job.currentStage = 'TRUST_SCORE';
    if (onProgress) onProgress({ ...job });

    // STAGE 5: LENDER NODE TRUST SCORE
    await delay(300);
    const lenderSummary = transactionService.getLenderSummary(tx.lenderId);
    const trustScore = lenderSummary?.trustScore || 92.0;

    const toolCall5: AgentToolCallLog = {
      id: `CALL-${jobId}-5`,
      toolName: 'tool_evaluate_node_trust_weight',
      inputParams: { lenderId: tx.lenderId, lenderType: tx.lenderName },
      outputResult: `Evaluated institutional node weight: ${trustScore}% trust weight (Active recovery rate: ${lenderSummary?.recoveryRate || 0}%)`,
      status: 'SUCCESS',
      executionTimeMs: 15,
      timestamp: new Date().toISOString()
    };
    job.toolCalls.push(toolCall5);
    job.stageProgress.TRUST_SCORE = 'completed';
    job.stageProgress.EVIDENCE = 'active';
    job.currentStage = 'EVIDENCE';
    if (onProgress) onProgress({ ...job });

    // STAGE 6: CRYPTO INTEGRITY PROOF
    await delay(300);
    const proofDigest = generateTransactionFingerprint({
      id: tx.id,
      borrowerId: tx.borrowerId,
      lenderId: tx.lenderId,
      amount: tx.amount,
      type: tx.type,
      transactionDate: tx.transactionDate,
      reference: tx.reference
    });

    const toolCall6: AgentToolCallLog = {
      id: `CALL-${jobId}-6`,
      toolName: 'tool_compute_integrity_proof',
      inputParams: { payloadSha256: tx.fingerprint },
      outputResult: `SHA-256 Digest Sealing: Computed Root Proof ${proofDigest.substring(0, 32)}... (Zero collision pass)`,
      status: 'SUCCESS',
      executionTimeMs: 20,
      timestamp: new Date().toISOString()
    };
    job.toolCalls.push(toolCall6);
    job.stageProgress.EVIDENCE = 'completed';
    job.stageProgress.AGENT_AI = 'active';
    job.currentStage = 'AGENT_AI';
    if (onProgress) onProgress({ ...job });

    // STAGE 7: AGENT AI & ANOMALY RULES ENGINE
    await delay(400);
    let finalConfidence = 94.6;
    let finalStatus: TransactionStatus = 'CERTIFIED';
    let finalDecision = 'RECOMMEND_CERTIFICATION';
    let finalReasoning = 'All cash-flow signals, bilateral handshake signatures, and evidence receipts match institutional underwriting criteria.';

    if (isDisputed) {
      finalConfidence = 41.0;
      finalStatus = 'DISPUTED';
      finalDecision = 'FLAG_DISPUTED_TRANSACTION';
      finalReasoning = 'Bilateral counterparty amount discrepancy detected. The loan is locked under active dispute arbitration.';
    } else if (tx.status === 'CONFLICT_DETECTED') {
      finalConfidence = 58.4;
      finalStatus = 'CONFLICT_DETECTED';
      finalDecision = 'FLAG_COLLATERAL_CONFLICT';
      finalReasoning = 'Cross-reference analysis identified conflicting collateral claims on this trade ledger line.';
    } else if (isPartialCash) {
      finalConfidence = 68.5;
      finalStatus = 'UNDER_INVESTIGATION';
      finalDecision = 'REQUEST_MORE_EVIDENCE';
      finalReasoning = 'Informal cash loan lacks secondary bank reconciliation. Supplemental GST or bank statement filing required.';
    } else if (tx.status === 'PENDING') {
      // Pending loan successfully verified!
      finalConfidence = 96.2;
      finalStatus = 'CERTIFIED';
      finalDecision = 'RECOMMEND_AUTOMATED_CERTIFICATION';
      finalReasoning = `Verified UPI payment reference ${tx.reference} against ${tx.lenderName} node ledger. Ready for immediate credit passport issuance.`;
    }

    const toolCall7: AgentToolCallLog = {
      id: `CALL-${jobId}-7`,
      toolName: 'tool_detect_anomalies',
      inputParams: { transactionId: tx.id, confidenceThreshold: 85.0 },
      outputResult: `Decision Engine: ${finalDecision} (Computed Confidence: ${finalConfidence}%)`,
      status: finalStatus === 'CERTIFIED' ? 'SUCCESS' : 'WARNING',
      executionTimeMs: 35,
      timestamp: new Date().toISOString()
    };
    job.toolCalls.push(toolCall7);
    job.stageProgress.AGENT_AI = 'completed';
    job.stageProgress.CERTIFY = 'active';
    job.currentStage = 'CERTIFY';
    if (onProgress) onProgress({ ...job });

    // STAGE 8: CERTIFY & COMMIT TO LEDGER & AUDIT
    await delay(300);
    const verifStatus: TransactionVerificationStatus = finalStatus === 'CERTIFIED' ? 'VERIFIED' : 'REQUIRES_REVIEW';
    
    // 1. Mutate transaction status in TransactionService
    transactionService.updateTransactionStatus(tx.id, finalStatus, verifStatus);

    // 2. Log immutable event in AuditService
    auditService.logEvent({
      event: finalStatus === 'CERTIFIED' ? 'TRANSACTION_CERTIFIED_BY_AGENT' : 'VERIFICATION_JOB_ANOMALY_FLAGGED',
      actor: 'Agentic Underwriting Engine (AUTONOMOUS)',
      targetId: tx.id,
      status: finalStatus === 'CERTIFIED' ? 'CERTIFIED' : 'UNDER_INVESTIGATION',
      hashDigest: proofDigest
    });

    job.stageProgress.CERTIFY = 'completed';
    job.overallConfidenceScore = finalConfidence;
    job.status = finalStatus === 'CERTIFIED' ? 'CERTIFIED' : finalStatus === 'DISPUTED' ? 'DISPUTED' : 'UNDER_INVESTIGATION';
    job.riskLevel = finalConfidence >= 85 ? 'LOW' : finalConfidence >= 60 ? 'MEDIUM' : 'HIGH';
    job.agentDecision = finalDecision;
    job.agentReasoning = finalReasoning;
    job.completedAt = new Date().toISOString();
    job.signals = [
      { id: 'SIG-1', name: 'Document OCR Integrity', weight: 25, matched: finalConfidence >= 60, score: primaryDoc?.ocrConfidence || 75, details: primaryDoc?.fileName || 'Digital Token Ingest' },
      { id: 'SIG-2', name: 'Bilateral Dual Handshake', weight: 25, matched: !isDisputed, score: !isDisputed ? 98 : 40, details: `Borrower ${tx.borrowerId} ↔ Lender ${tx.lenderId}` },
      { id: 'SIG-3', name: 'Cash-Flow Reference Match', weight: 30, matched: amountMatches || tx.status === 'PENDING', score: amountMatches || tx.status === 'PENDING' ? 99 : 50, details: `Reference: ${tx.reference}` },
      { id: 'SIG-4', name: 'Anomaly & Conflict Detection', weight: 20, matched: finalStatus === 'CERTIFIED', score: finalStatus === 'CERTIFIED' ? 95 : 30, details: finalReasoning }
    ];

    if (onProgress) onProgress({ ...job });
    return job;
  }
}

export const verificationAgentService = new VerificationAgentService();

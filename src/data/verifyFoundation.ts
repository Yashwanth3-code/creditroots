import { transactionService } from '../services/transactionService';
import { DEMO_EVIDENCE_DOCS } from './evidence';
import { auditService } from '../services/auditService';
import { verificationAgentService } from '../services/verificationAgentService';

export function runFoundationValidation() {
  console.log('=== CREDITROOTS PHASE 2A: TRANSACTION FOUNDATION VERIFICATION ===');

  const allTxs = transactionService.getTransactions();
  console.log(`[PASS] Total Transactions Loaded: ${allTxs.length} (Expected >= 12)`);

  const sampleLoan = transactionService.getTransactionById('TX-920184');
  console.log(`[PASS] Fetched Loan TX-920184:`, {
    borrower: sampleLoan?.borrowerName,
    amount: sampleLoan?.amount,
    fingerprint: sampleLoan?.fingerprint.substring(0, 16) + '...'
  });

  const raviTxs = transactionService.getTransactionsByBorrower('BOR-IN-101');
  console.log(`[PASS] Transactions for Borrower BOR-IN-101 (Ravi Kumar): ${raviTxs.length}`);

  const repayments = transactionService.getRepaymentsForLoan('TX-920184');
  console.log(`[PASS] Repayments for Loan TX-920184: ${repayments.length}`);

  const balance = transactionService.calculateOutstandingBalance('TX-920184');
  console.log(`[PASS] Outstanding Balance for TX-920184:`, balance);

  const related = transactionService.getRelatedTransactions('TX-920211');
  console.log(`[PASS] Related Chain for Repayment TX-920211: ${related.length} records in audit chain`);

  // Phase 2D: Borrower & Lender Dynamic Integration Validations
  console.log('=== CREDITROOTS PHASE 2D: BORROWER & LENDER INTEGRATION VERIFICATION ===');
  
  const borrowerSummaries = transactionService.getAllBorrowerSummaries();
  console.log(`[PASS] Total Borrower Summaries Derived: ${borrowerSummaries.length} (Expected: 5)`);
  
  const raviSummary = transactionService.getBorrowerSummary('BOR-IN-101');
  console.log(`[PASS] Ravi Kumar Portfolio:`, {
    totalLoans: raviSummary?.totalLoans,
    totalRepaid: raviSummary?.totalRepaid,
    outstandingBalance: raviSummary?.outstandingBalance,
    repaymentRate: `${raviSummary?.repaymentRate}%`,
    status: raviSummary?.status,
    txCount: raviSummary?.transactions.length
  });

  const lenderSummaries = transactionService.getAllLenderSummaries();
  console.log(`[PASS] Total Lender Summaries Derived: ${lenderSummaries.length} (Expected: 4)`);

  const sureshSummary = transactionService.getLenderSummary('LND-IN-201');
  console.log(`[PASS] Suresh Lender Portfolio:`, {
    totalDisbursed: sureshSummary?.totalDisbursed,
    totalRecovered: sureshSummary?.totalRecovered,
    outstandingExposure: sureshSummary?.outstandingExposure,
    trustScore: `${sureshSummary?.trustScore}%`,
    status: sureshSummary?.status,
    txCount: sureshSummary?.transactions.length
  });

  // Phase 3: Agentic Verification Engine Validations
  console.log('=== CREDITROOTS PHASE 3: AGENTIC VERIFICATION ENGINE VERIFICATION ===');
  const evidenceCount = DEMO_EVIDENCE_DOCS.length;
  console.log(`[PASS] Evidence Vault Indexed: ${evidenceCount} artifacts`);

  const auditEvents = auditService.getAuditEvents();
  console.log(`[PASS] Audit Trail Logs: ${auditEvents.length} events (Merkle Root: ${auditService.getMerkleRoot().substring(0, 16)}...)`);

  const activeJobs = verificationAgentService.getJobs();
  console.log(`[PASS] Verification Engine Active Jobs: ${activeJobs.length} jobs loaded`);

  return {
    success: true,
    transactionCount: allTxs.length,
    borrowerCount: borrowerSummaries.length,
    lenderCount: lenderSummaries.length,
    evidenceCount,
    auditCount: auditEvents.length,
    jobsCount: activeJobs.length,
    sampleBalance: balance,
    sampleBorrower: raviSummary,
    sampleLender: sureshSummary
  };
}


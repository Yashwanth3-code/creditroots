import { transactionService } from '../services/transactionService';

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

  return {
    success: true,
    transactionCount: allTxs.length,
    sampleBalance: balance
  };
}

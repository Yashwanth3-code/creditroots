import { Transaction, TransactionStatus, TransactionVerificationStatus, BorrowerSummary, LenderSummary } from '../types/transaction';
import { DEMO_TRANSACTIONS, DEMO_BORROWERS, DEMO_LENDERS } from '../data/transactions';

/**
 * Service Layer for CreditRoots Transaction Data Foundation
 * Operates independently from UI components.
 */
export class TransactionService {
  private transactions: Transaction[];

  constructor(initialData: Transaction[] = DEMO_TRANSACTIONS) {
    this.transactions = [...initialData];
  }

  /**
   * Update verification status and status of a transaction
   */
  public updateTransactionStatus(
    id: string,
    status: TransactionStatus,
    verificationStatus: TransactionVerificationStatus
  ): Transaction | undefined {
    const txIndex = this.transactions.findIndex(t => t.id === id);
    if (txIndex === -1) return undefined;

    this.transactions[txIndex] = {
      ...this.transactions[txIndex],
      status,
      verificationStatus
    };

    return this.transactions[txIndex];
  }

  /**
   * Fetch all registered transactions
   */
  public getTransactions(): Transaction[] {
    return [...this.transactions];
  }

  /**
   * Fetch a single transaction by its unique ID (e.g. 'TX-920184')
   */
  public getTransactionById(id: string): Transaction | undefined {
    return this.transactions.find(tx => tx.id === id);
  }

  /**
   * Fetch all transactions associated with a given borrower ID
   */
  public getTransactionsByBorrower(borrowerId: string): Transaction[] {
    return this.transactions.filter(tx => tx.borrowerId === borrowerId);
  }

  /**
   * Fetch all transactions associated with a given lender ID
   */
  public getTransactionsByLender(lenderId: string): Transaction[] {
    return this.transactions.filter(tx => tx.lenderId === lenderId);
  }

  /**
   * Fetch repayments and adjustments associated with a loan ID
   */
  public getRepaymentsForLoan(loanId: string): Transaction[] {
    return this.transactions.filter(
      tx => tx.parentTransactionId === loanId && (tx.type === 'REPAYMENT' || tx.type === 'ADJUSTMENT')
    );
  }

  /**
   * Fetch parent transaction and child repayments/adjustments/disputes for a given transaction ID
   */
  public getRelatedTransactions(id: string): Transaction[] {
    const current = this.getTransactionById(id);
    if (!current) return [];

    const related: Transaction[] = [];

    // If this transaction has a parent, include the parent loan
    if (current.parentTransactionId) {
      const parent = this.getTransactionById(current.parentTransactionId);
      if (parent) related.push(parent);
    }

    // Include the target transaction itself
    related.push(current);

    // Include child repayments or adjustments referencing this transaction ID
    const children = this.transactions.filter(tx => tx.parentTransactionId === current.id);
    children.forEach(child => {
      if (!related.some(r => r.id === child.id)) {
        related.push(child);
      }
    });

    return related;
  }

  /**
   * Calculate outstanding balance for a loan transaction ID
   * Balance = (Original Loan Amount) - (Sum of Certified/Pending Repayments) + (Adjustments)
   */
  public calculateOutstandingBalance(loanId: string): {
    loanId: string;
    originalAmount: number;
    totalRepaid: number;
    totalAdjustments: number;
    outstandingBalance: number;
    status: string;
  } {
    const loan = this.getTransactionById(loanId);
    if (!loan) {
      return {
        loanId,
        originalAmount: 0,
        totalRepaid: 0,
        totalAdjustments: 0,
        outstandingBalance: 0,
        status: 'NOT_FOUND'
      };
    }

    const childTransactions = this.transactions.filter(tx => tx.parentTransactionId === loanId);
    
    const totalRepaid = childTransactions
      .filter(tx => tx.type === 'REPAYMENT' && tx.status !== 'DISPUTED')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const totalAdjustments = childTransactions
      .filter(tx => tx.type === 'ADJUSTMENT')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const outstandingBalance = Math.max(0, loan.amount - totalRepaid + totalAdjustments);

    return {
      loanId,
      originalAmount: loan.amount,
      totalRepaid,
      totalAdjustments,
      outstandingBalance,
      status: loan.status
    };
  }

  /**
   * Calculate comprehensive loan volume, repayment rate, risk assessment and active transactions for a borrower
   */
  public getBorrowerSummary(borrowerId: string): BorrowerSummary | undefined {
    const borrower = DEMO_BORROWERS.find(b => b.id === borrowerId);
    if (!borrower) return undefined;

    const borrowerTxs = this.getTransactionsByBorrower(borrowerId);
    const loans = borrowerTxs.filter(tx => tx.type === 'INFORMAL_LOAN');
    const totalLoans = loans.reduce((sum, tx) => sum + tx.amount, 0);
    const totalRepaid = borrowerTxs
      .filter(tx => tx.type === 'REPAYMENT' && tx.status !== 'DISPUTED')
      .reduce((sum, tx) => sum + tx.amount, 0);

    let outstandingBalance = 0;
    let activeLoansCount = 0;
    let completedLoansCount = 0;

    loans.forEach(loan => {
      const bal = this.calculateOutstandingBalance(loan.id);
      if (bal.outstandingBalance > 0) {
        outstandingBalance += bal.outstandingBalance;
        activeLoansCount++;
      } else if (bal.totalRepaid > 0) {
        completedLoansCount++;
      }
    });

    // If borrower has disputes without a parent loan counted yet, include disputed amounts in exposure
    const disputeTxs = borrowerTxs.filter(tx => tx.type === 'DISPUTE' && !tx.parentTransactionId);
    disputeTxs.forEach(d => {
      outstandingBalance += d.amount;
      activeLoansCount++;
    });

    const uniqueLenders = new Set(borrowerTxs.map(tx => tx.lenderId));
    const counterpartiesCount = uniqueLenders.size;

    const repaymentRate = totalLoans > 0 
      ? Math.min(100, Math.round((totalRepaid / totalLoans) * 100)) 
      : 0;

    // Determine status from transaction states
    let status: BorrowerSummary['status'] = 'CERTIFIED';
    let riskScore = 18;
    let riskLevel: BorrowerSummary['riskLevel'] = 'LOW';

    if (borrowerTxs.some(tx => tx.status === 'DISPUTED')) {
      status = 'DISPUTED';
      riskScore = 82;
      riskLevel = 'HIGH';
    } else if (borrowerTxs.some(tx => tx.status === 'CONFLICT_DETECTED')) {
      status = 'CONFLICT_DETECTED';
      riskScore = 74;
      riskLevel = 'HIGH';
    } else if (borrowerTxs.some(tx => tx.status === 'UNDER_INVESTIGATION' || tx.verificationStatus === 'REQUIRES_REVIEW')) {
      status = 'UNDER_INVESTIGATION';
      riskScore = 52;
      riskLevel = 'MEDIUM';
    } else if (borrowerTxs.some(tx => tx.status === 'PENDING' || tx.verificationStatus === 'IN_PROGRESS')) {
      status = 'MORE_EVIDENCE_REQUIRED';
      riskScore = 35;
      riskLevel = 'LOW';
    } else {
      status = 'VERIFIED';
      riskScore = Math.max(10, 100 - repaymentRate);
      riskLevel = 'LOW';
    }

    return {
      borrowerId: borrower.id,
      borrowerName: borrower.name,
      city: borrower.city,
      business: borrower.business,
      totalLoans,
      totalRepaid,
      outstandingBalance,
      activeLoansCount,
      completedLoansCount,
      counterpartiesCount,
      repaymentRate,
      riskScore,
      riskLevel,
      status,
      transactions: borrowerTxs.sort((a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime())
    };
  }

  /**
   * Fetch rich summaries for all registered borrowers
   */
  public getAllBorrowerSummaries(): BorrowerSummary[] {
    return DEMO_BORROWERS.map(b => this.getBorrowerSummary(b.id)!).filter(Boolean);
  }

  /**
   * Calculate total disbursed, recovered, trust metrics and transaction log for a lender
   */
  public getLenderSummary(lenderId: string): LenderSummary | undefined {
    const lender = DEMO_LENDERS.find(l => l.id === lenderId);
    if (!lender) return undefined;

    const lenderTxs = this.getTransactionsByLender(lenderId);
    const loans = lenderTxs.filter(tx => tx.type === 'INFORMAL_LOAN');
    const totalDisbursed = loans.reduce((sum, tx) => sum + tx.amount, 0);
    const totalRecovered = lenderTxs
      .filter(tx => tx.type === 'REPAYMENT' && tx.status !== 'DISPUTED')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const outstandingExposure = Math.max(0, totalDisbursed - totalRecovered);

    const activeLoans = loans.filter(tx => this.calculateOutstandingBalance(tx.id).outstandingBalance > 0);
    const activeLoansCount = activeLoans.length;

    const uniqueBorrowers = new Set(lenderTxs.map(tx => tx.borrowerId));
    const activeBorrowersCount = uniqueBorrowers.size;

    const recoveryRate = totalDisbursed > 0 
      ? Math.min(100, Math.round((totalRecovered / totalDisbursed) * 100)) 
      : 0;

    let status: LenderSummary['status'] = 'CERTIFIED';
    let trustScore = 98.5;

    if (lenderTxs.some(tx => tx.status === 'DISPUTED' || tx.status === 'CONFLICT_DETECTED')) {
      status = 'UNDER_INVESTIGATION';
      trustScore = 88.4;
    } else if (lenderTxs.some(tx => tx.status === 'PENDING' || tx.verificationStatus === 'IN_PROGRESS')) {
      status = 'VERIFIED';
      trustScore = 94.2;
    } else {
      status = 'CERTIFIED';
      trustScore = 99.2;
    }

    const regNumbers: Record<string, string> = {
      'LND-IN-201': 'PRV/CREDIT/2026/011',
      'LND-IN-202': 'RBI/NBFC/ND/2024/8812',
      'LND-IN-203': 'COOP/FIN/2025/4401',
      'LND-IN-204': 'TRD/SYND/2026/092'
    };

    return {
      lenderId: lender.id,
      lenderName: lender.name,
      type: lender.type,
      regNumber: regNumbers[lender.id] || `REG-${lender.id}`,
      totalDisbursed,
      totalRecovered,
      outstandingExposure,
      activeLoansCount,
      activeBorrowersCount,
      recoveryRate,
      trustScore,
      status,
      transactions: lenderTxs.sort((a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime())
    };
  }

  /**
   * Fetch rich summaries for all registered lenders
   */
  public getAllLenderSummaries(): LenderSummary[] {
    return DEMO_LENDERS.map(l => this.getLenderSummary(l.id)!).filter(Boolean);
  }
}

// Singleton export instance for convenience across the platform
export const transactionService = new TransactionService();


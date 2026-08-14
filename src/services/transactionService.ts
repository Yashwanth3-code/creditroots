import { Transaction, BorrowerSummary, LenderSummary } from '../types/transaction';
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
   * Calculate total loan volume and outstanding debt for a borrower
   */
  public getBorrowerSummary(borrowerId: string): BorrowerSummary | undefined {
    const borrower = DEMO_BORROWERS.find(b => b.id === borrowerId);
    if (!borrower) return undefined;

    const borrowerTxs = this.getTransactionsByBorrower(borrowerId);
    const loans = borrowerTxs.filter(tx => tx.type === 'INFORMAL_LOAN');
    const totalLoans = loans.reduce((sum, tx) => sum + tx.amount, 0);
    const totalRepaid = borrowerTxs.filter(tx => tx.type === 'REPAYMENT').reduce((sum, tx) => sum + tx.amount, 0);
    const outstandingBalance = Math.max(0, totalLoans - totalRepaid);

    return {
      borrowerId: borrower.id,
      borrowerName: borrower.name,
      totalLoans,
      totalRepaid,
      outstandingBalance
    };
  }

  /**
   * Calculate total disbursed and active loan count for a lender
   */
  public getLenderSummary(lenderId: string): LenderSummary | undefined {
    const lender = DEMO_LENDERS.find(l => l.id === lenderId);
    if (!lender) return undefined;

    const lenderTxs = this.getTransactionsByLender(lenderId);
    const loans = lenderTxs.filter(tx => tx.type === 'INFORMAL_LOAN');
    const totalDisbursed = loans.reduce((sum, tx) => sum + tx.amount, 0);
    const totalRecovered = lenderTxs.filter(tx => tx.type === 'REPAYMENT').reduce((sum, tx) => sum + tx.amount, 0);
    const activeLoansCount = loans.filter(tx => tx.status !== 'CERTIFIED' || this.calculateOutstandingBalance(tx.id).outstandingBalance > 0).length;

    return {
      lenderId: lender.id,
      lenderName: lender.name,
      totalDisbursed,
      totalRecovered,
      activeLoansCount
    };
  }
}

// Singleton export instance for convenience across the platform
export const transactionService = new TransactionService();

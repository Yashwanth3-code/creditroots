import { Transaction } from '../types/transaction';
import { generateTransactionFingerprint } from '../utils/fingerprint';

// 5 Borrower Entities
export const DEMO_BORROWERS = [
  { id: 'BOR-IN-101', name: 'Ravi Kumar', city: 'Jaipur', business: 'Kumar Hardware & Tools' },
  { id: 'BOR-IN-102', name: 'Ananya Sharma', city: 'Indore', business: 'Sharma Textiles & Garments' },
  { id: 'BOR-IN-103', name: 'Rajesh Patel', city: 'Ahmedabad', business: 'Patel Auto Spares' },
  { id: 'BOR-IN-104', name: 'Meena Verma', city: 'Bhopal', business: 'Verma General Store' },
  { id: 'BOR-IN-105', name: 'Vikram Singh', city: 'Ludhiana', business: 'Singh Handloom Works' }
];

// 4 Lender Entities
export const DEMO_LENDERS = [
  { id: 'LND-IN-201', name: 'Suresh Lender (Private Credit)', type: 'INFORMAL_LENDER' },
  { id: 'LND-IN-202', name: 'Pragati Micro-Finance NBFC', type: 'NBFC' },
  { id: 'LND-IN-203', name: 'Capital Finance Hub', type: 'COOPERATIVE' },
  { id: 'LND-IN-204', name: 'Balaji Trade Credit Syndicate', type: 'TRADE_CREDITOR' }
];

// Raw transaction records (fingerprint will be appended automatically)
const rawTransactions: Omit<Transaction, 'fingerprint'>[] = [
  // 1. Informal Loan — Ravi Kumar from Suresh Lender (Certified)
  {
    id: 'TX-920184',
    borrowerId: 'BOR-IN-101',
    borrowerName: 'Ravi Kumar',
    lenderId: 'LND-IN-201',
    lenderName: 'Suresh Lender',
    amount: 15000.00,
    type: 'INFORMAL_LOAN',
    transactionDate: '2026-06-01',
    dueDate: '2026-09-01',
    paymentMethod: 'UPI',
    purpose: 'Working Capital & Raw Material Stock',
    status: 'CERTIFIED',
    evidenceStatus: 'MULTIPLE_SOURCES',
    verificationStatus: 'VERIFIED',
    parentTransactionId: null,
    reference: 'UPI/20260601/RVK-SL-101',
    createdAt: '2026-06-01T10:30:00Z'
  },
  // 2. Repayment for TX-920184 — Partial Repayment by Ravi Kumar
  {
    id: 'TX-920211',
    borrowerId: 'BOR-IN-101',
    borrowerName: 'Ravi Kumar',
    lenderId: 'LND-IN-201',
    lenderName: 'Suresh Lender',
    amount: 5000.00,
    type: 'REPAYMENT',
    transactionDate: '2026-07-01',
    dueDate: '2026-07-01',
    paymentMethod: 'UPI',
    purpose: 'Monthly Interest & Partial Principal Repayment',
    status: 'CERTIFIED',
    evidenceStatus: 'AVAILABLE',
    verificationStatus: 'VERIFIED',
    parentTransactionId: 'TX-920184',
    reference: 'UPI/20260701/RVK-REP-500',
    createdAt: '2026-07-01T14:15:00Z'
  },
  // 3. Second Repayment for TX-920184 — Partial Repayment by Ravi Kumar
  {
    id: 'TX-920288',
    borrowerId: 'BOR-IN-101',
    borrowerName: 'Ravi Kumar',
    lenderId: 'LND-IN-201',
    lenderName: 'Suresh Lender',
    amount: 5000.00,
    type: 'REPAYMENT',
    transactionDate: '2026-08-01',
    dueDate: '2026-08-01',
    paymentMethod: 'BANK_TRANSFER',
    purpose: 'Second Tranche Loan Repayment',
    status: 'CERTIFIED',
    evidenceStatus: 'AVAILABLE',
    verificationStatus: 'VERIFIED',
    parentTransactionId: 'TX-920184',
    reference: 'IMPS/20260801/RVK-TR-5000',
    createdAt: '2026-08-01T11:20:00Z'
  },
  // 4. Informal Loan — Ananya Sharma from Pragati Micro-Finance (Certified)
  {
    id: 'TX-920301',
    borrowerId: 'BOR-IN-102',
    borrowerName: 'Ananya Sharma',
    lenderId: 'LND-IN-202',
    lenderName: 'Pragati Micro-Finance NBFC',
    amount: 184000.00,
    type: 'INFORMAL_LOAN',
    transactionDate: '2026-05-15',
    dueDate: '2026-11-15',
    paymentMethod: 'BANK_TRANSFER',
    purpose: 'Textile Machinery Expansion Credit',
    status: 'CERTIFIED',
    evidenceStatus: 'MULTIPLE_SOURCES',
    verificationStatus: 'VERIFIED',
    parentTransactionId: null,
    reference: 'NEFT/20260515/PMF-ANS-884',
    createdAt: '2026-05-15T09:00:00Z'
  },
  // 5. Repayment for TX-920301 — Ananya Sharma Repayment
  {
    id: 'TX-920340',
    borrowerId: 'BOR-IN-102',
    borrowerName: 'Ananya Sharma',
    lenderId: 'LND-IN-202',
    lenderName: 'Pragati Micro-Finance NBFC',
    amount: 45000.00,
    type: 'REPAYMENT',
    transactionDate: '2026-06-15',
    dueDate: '2026-06-15',
    paymentMethod: 'BANK_TRANSFER',
    purpose: 'Q2 EMI Installment',
    status: 'CERTIFIED',
    evidenceStatus: 'AVAILABLE',
    verificationStatus: 'VERIFIED',
    parentTransactionId: 'TX-920301',
    reference: 'RTGS/20260615/ANS-EMI-4500',
    createdAt: '2026-06-15T16:45:00Z'
  },
  // 6. Informal Loan — Rajesh Patel from Capital Finance Hub (Under Investigation / Requires Review)
  {
    id: 'TX-920412',
    borrowerId: 'BOR-IN-103',
    borrowerName: 'Rajesh Patel',
    lenderId: 'LND-IN-203',
    lenderName: 'Capital Finance Hub',
    amount: 65500.00,
    type: 'INFORMAL_LOAN',
    transactionDate: '2026-07-10',
    dueDate: '2026-10-10',
    paymentMethod: 'CASH',
    purpose: 'Auto Parts Stock Clearance',
    status: 'UNDER_INVESTIGATION',
    evidenceStatus: 'PARTIAL',
    verificationStatus: 'REQUIRES_REVIEW',
    parentTransactionId: null,
    reference: 'MEMO/20260710/RJP-CFH-655',
    createdAt: '2026-07-10T12:00:00Z'
  },
  // 7. Informal Loan — Meena Verma from Balaji Trade Credit (Pending)
  {
    id: 'TX-920510',
    borrowerId: 'BOR-IN-104',
    borrowerName: 'Meena Verma',
    lenderId: 'LND-IN-204',
    lenderName: 'Balaji Trade Credit Syndicate',
    amount: 32000.00,
    type: 'INFORMAL_LOAN',
    transactionDate: '2026-08-10',
    dueDate: '2026-11-10',
    paymentMethod: 'UPI',
    purpose: 'FMCG Grocery Inventory Order',
    status: 'PENDING',
    evidenceStatus: 'PARTIAL',
    verificationStatus: 'IN_PROGRESS',
    parentTransactionId: null,
    reference: 'UPI/20260810/MNV-BTC-320',
    createdAt: '2026-08-10T08:30:00Z'
  },
  // 8. Disputed Loan — Vikram Singh from Suresh Lender (Disputed / Conflict Detected)
  {
    id: 'TX-920625',
    borrowerId: 'BOR-IN-105',
    borrowerName: 'Vikram Singh',
    lenderId: 'LND-IN-201',
    lenderName: 'Suresh Lender',
    amount: 120000.00,
    type: 'DISPUTE',
    transactionDate: '2026-06-20',
    dueDate: '2026-09-20',
    paymentMethod: 'CASH',
    purpose: 'Handloom Yarn Bulk Purchase Disputed Amount',
    status: 'DISPUTED',
    evidenceStatus: 'PARTIAL',
    verificationStatus: 'REQUIRES_REVIEW',
    parentTransactionId: null,
    reference: 'DISP/20260620/VKS-SL-120',
    createdAt: '2026-06-20T15:10:00Z'
  },
  // 9. Informal Loan — Vikram Singh from Pragati Micro-Finance (Escalated / Conflict Detected)
  {
    id: 'TX-920701',
    borrowerId: 'BOR-IN-105',
    borrowerName: 'Vikram Singh',
    lenderId: 'LND-IN-202',
    lenderName: 'Pragati Micro-Finance NBFC',
    amount: 75000.00,
    type: 'INFORMAL_LOAN',
    transactionDate: '2026-07-25',
    dueDate: '2026-10-25',
    paymentMethod: 'BANK_TRANSFER',
    purpose: 'Weaving Mill Overhaul Loan',
    status: 'CONFLICT_DETECTED',
    evidenceStatus: 'MULTIPLE_SOURCES',
    verificationStatus: 'REQUIRES_REVIEW',
    parentTransactionId: null,
    reference: 'NEFT/20260725/VKS-PMF-750',
    createdAt: '2026-07-25T11:40:00Z'
  },
  // 10. Adjustment Transaction for TX-920412 — Rajesh Patel
  {
    id: 'TX-920805',
    borrowerId: 'BOR-IN-103',
    borrowerName: 'Rajesh Patel',
    lenderId: 'LND-IN-203',
    lenderName: 'Capital Finance Hub',
    amount: -5500.00,
    type: 'ADJUSTMENT',
    transactionDate: '2026-07-15',
    dueDate: '2026-07-15',
    paymentMethod: 'OTHER',
    purpose: 'Damaged Spares Return Ledger Adjustment',
    status: 'CERTIFIED',
    evidenceStatus: 'AVAILABLE',
    verificationStatus: 'VERIFIED',
    parentTransactionId: 'TX-920412',
    reference: 'ADJ/20260715/RJP-ADJ-55',
    createdAt: '2026-07-15T14:00:00Z'
  },
  // 11. Informal Loan — Ravi Kumar from Balaji Trade Credit (Pending / Verification In Progress)
  {
    id: 'TX-920912',
    borrowerId: 'BOR-IN-101',
    borrowerName: 'Ravi Kumar',
    lenderId: 'LND-IN-204',
    lenderName: 'Balaji Trade Credit Syndicate',
    amount: 28000.00,
    type: 'INFORMAL_LOAN',
    transactionDate: '2026-08-12',
    dueDate: '2026-11-12',
    paymentMethod: 'UPI',
    purpose: 'Hardware Store Seasonal Inventory Stock',
    status: 'PENDING',
    evidenceStatus: 'PARTIAL',
    verificationStatus: 'IN_PROGRESS',
    parentTransactionId: null,
    reference: 'UPI/20260812/RVK-BTC-280',
    createdAt: '2026-08-12T13:25:00Z'
  },
  // 12. Repayment for TX-920701 — Vikram Singh Partial Repayment
  {
    id: 'TX-921004',
    borrowerId: 'BOR-IN-105',
    borrowerName: 'Vikram Singh',
    lenderId: 'LND-IN-202',
    lenderName: 'Pragati Micro-Finance NBFC',
    amount: 15000.00,
    type: 'REPAYMENT',
    transactionDate: '2026-08-05',
    dueDate: '2026-08-05',
    paymentMethod: 'BANK_TRANSFER',
    purpose: 'Mill Overhaul Partial Repayment',
    status: 'UNDER_INVESTIGATION',
    evidenceStatus: 'PARTIAL',
    verificationStatus: 'PENDING',
    parentTransactionId: 'TX-920701',
    reference: 'IMPS/20260805/VKS-REP-150',
    createdAt: '2026-08-05T17:10:00Z'
  }
];

// Export DEMO_TRANSACTIONS with deterministic fingerprints
export const DEMO_TRANSACTIONS: Transaction[] = rawTransactions.map(tx => ({
  ...tx,
  fingerprint: generateTransactionFingerprint({
    id: tx.id,
    borrowerId: tx.borrowerId,
    lenderId: tx.lenderId,
    amount: tx.amount,
    type: tx.type,
    transactionDate: tx.transactionDate,
    reference: tx.reference
  })
}));

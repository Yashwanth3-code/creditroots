import React from 'react';
import { FinancialStatus } from '../types';
import { transactionService } from '../services/transactionService';
import { SectionHeader } from '../components/SectionHeader';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { TransactionAmount } from '../components/TransactionAmount';
import { TransactionID } from '../components/TransactionID';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { VerificationStatus } from '../components/VerificationStatus';
import { Timeline, TimelineItem } from '../components/Timeline';
import { ActionButton } from '../components/ActionButton';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Building2, 
  CreditCard, 
  Key, 
  FileText, 
  Receipt,
  AlertTriangle,
  PieChart
} from 'lucide-react';

interface TransactionDetailViewProps {
  transactionId: string;
  onBackToLedger: () => void;
  onSelectTransaction: (id: string) => void;
}

export const TransactionDetailView: React.FC<TransactionDetailViewProps> = ({
  transactionId,
  onBackToLedger,
  onSelectTransaction
}) => {
  const transaction = transactionService.getTransactionById(transactionId);

  // Fallback for invalid transaction ID
  if (!transaction) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <SectionHeader
          title="TRANSACTION RECORD"
          tag="NOT FOUND"
          actions={
            <ActionButton variant="secondary" icon={<ArrowLeft size={12} />} onClick={onBackToLedger}>
              RETURN TO LEDGER
            </ActionButton>
          }
        />

        <div className="cr-route-placeholder" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <div style={{ color: 'var(--cr-amber-light)', display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
            <AlertTriangle size={32} />
          </div>
          <h2 className="cr-placeholder-title" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
            TRANSACTION NOT FOUND
          </h2>
          <p className="cr-placeholder-desc" style={{ margin: '0 auto 1.5rem auto' }}>
            No financial record matching Transaction ID <code style={{ color: 'var(--cr-cobalt-light)', fontFamily: 'var(--cr-font-mono)' }}>"{transactionId}"</code> was found in the CreditRoots ledger network.
          </p>
          <div>
            <ActionButton variant="primary" icon={<ArrowLeft size={12} />} onClick={onBackToLedger}>
              RETURN TO LEDGER DIRECTORY
            </ActionButton>
          </div>
        </div>
      </div>
    );
  }

  // Calculate dynamic loan balance if this is a loan
  const isLoan = transaction.type === 'INFORMAL_LOAN';
  const balanceData = isLoan ? transactionService.calculateOutstandingBalance(transaction.id) : null;
  const relatedRepayments = isLoan ? transactionService.getRepaymentsForLoan(transaction.id) : [];

  // Map TransactionStatus to UI FinancialStatus
  const mapStatusToFinancialStatus = (status: string): FinancialStatus => {
    switch (status) {
      case 'CERTIFIED': return 'CERTIFIED';
      case 'UNDER_INVESTIGATION': return 'UNDER_INVESTIGATION';
      case 'CONFLICT_DETECTED': return 'CONFLICT_DETECTED';
      case 'ESCALATED': return 'ESCALATED';
      case 'DISPUTED': return 'DISPUTED';
      default: return 'VERIFIED';
    }
  };

  // Construct financial lifecycle timeline
  const timelineItems: TimelineItem[] = [
    {
      id: 'step-1',
      timestamp: `${transaction.transactionDate} 09:00:00 UTC`,
      title: `${transaction.type.replace('_', ' ')} RECORDED`,
      subtitle: `Reference: ${transaction.reference} via ${transaction.paymentMethod}`,
      status: 'VERIFIED',
      detail: `Counterparties: ${transaction.borrowerName} (Borrower) → ${transaction.lenderName} (Lender)`
    },
    {
      id: 'step-2',
      timestamp: `${transaction.transactionDate} 09:01:15 UTC`,
      title: 'DETERMINISTIC FINGERPRINT GENERATED',
      subtitle: `SHA-256 Audit Digest Computed`,
      status: 'CERTIFIED',
      detail: `Digest: ${transaction.fingerprint.substring(0, 32)}...`
    },
    {
      id: 'step-3',
      timestamp: `${transaction.createdAt}`,
      title: `EVIDENCE STATUS: ${transaction.evidenceStatus.replace('_', ' ')}`,
      subtitle: `Verification Pipeline State: ${transaction.verificationStatus}`,
      status: mapStatusToFinancialStatus(transaction.status)
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Top Section Header */}
      <SectionHeader
        title={`TRANSACTION RECORD: ${transaction.id}`}
        tag={transaction.type}
        actions={
          <ActionButton variant="secondary" icon={<ArrowLeft size={12} />} onClick={onBackToLedger}>
            RETURN TO LEDGER
          </ActionButton>
        }
      />

      {/* Main Financial Record Overview Card */}
      <div style={{
        backgroundColor: 'var(--cr-panel-bg)',
        border: '1px solid var(--cr-border-strong)',
        borderRadius: 3,
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {/* Header Strip */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--cr-border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <TransactionID id={transaction.id} />
            <FinancialStatusBadge status={mapStatusToFinancialStatus(transaction.status)} />
            <EvidenceBadge evidenceClass="INFORMAL_MEMO" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--cr-text-secondary)', fontFamily: 'var(--cr-font-mono)' }}>RECORDED AMOUNT:</span>
            <TransactionAmount amount={transaction.amount} mode={transaction.type === 'REPAYMENT' ? 'positive' : 'neutral'} />
          </div>
        </div>

        {/* Dense Financial Key Value Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          backgroundColor: 'var(--cr-navy-dark)',
          padding: '1rem',
          border: '1px solid var(--cr-border-subtle)',
          borderRadius: 3
        }}>
          {/* Borrower */}
          <div>
            <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
              <User size={11} /> BORROWER
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{transaction.borrowerName}</div>
            <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-cobalt-light)' }}>{transaction.borrowerId}</div>
          </div>

          {/* Lender */}
          <div>
            <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Building2 size={11} /> LENDER
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{transaction.lenderName}</div>
            <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-cobalt-light)' }}>{transaction.lenderId}</div>
          </div>

          {/* Transaction Date */}
          <div>
            <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Calendar size={11} /> TRANSACTION DATE
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, fontFamily: 'var(--cr-font-mono)' }}>{transaction.transactionDate}</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--cr-text-tertiary)' }}>DUE: {transaction.dueDate}</div>
          </div>

          {/* Payment Method */}
          <div>
            <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
              <CreditCard size={11} /> PAYMENT METHOD
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{transaction.paymentMethod}</div>
            <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-secondary)' }}>REF: {transaction.reference}</div>
          </div>
        </div>

        {/* Purpose & Parent Reference */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>PURPOSE / STATEMENT MEMO</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--cr-text-primary)', backgroundColor: 'var(--cr-navy-mid)', padding: '0.5rem 0.75rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 2 }}>
            {transaction.purpose}
          </div>
        </div>

        {/* Parent Transaction Link (if repayment or adjustment) */}
        {transaction.parentTransactionId && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--cr-cobalt-bg)',
            border: '1px solid var(--cr-cobalt-border)',
            padding: '0.6rem 0.85rem',
            borderRadius: 3
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={14} color="var(--cr-cobalt-light)" />
              <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>PARENT LOAN REFERENCE:</span>
              <TransactionID id={transaction.parentTransactionId} onSelect={onSelectTransaction} />
            </div>
            <ActionButton variant="outline" onClick={() => onSelectTransaction(transaction.parentTransactionId!)}>
              INSPECT ORIGINAL LOAN
            </ActionButton>
          </div>
        )}

        {/* Verification Pipeline Stepper */}
        <div style={{ marginTop: '0.5rem' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', marginBottom: 6 }}>
            VERIFICATION PIPELINE STAGE
          </div>
          <VerificationStatus currentStage={
            transaction.verificationStatus === 'VERIFIED' ? 'CERTIFICATION' :
            transaction.verificationStatus === 'IN_PROGRESS' ? 'CROSS_REFERENCE' : 'INGESTION'
          } />
        </div>

        {/* Tamper-Evident SHA-256 Audit Fingerprint Block */}
        <div style={{
          backgroundColor: 'var(--cr-navy-mid)',
          border: '1px solid var(--cr-border-strong)',
          padding: '0.75rem 1rem',
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--cr-emerald-light)', fontSize: '0.7rem', fontWeight: 600, fontFamily: 'var(--cr-font-mono)' }}>
            <Key size={12} />
            <span>CRYPTOGRAPHIC FINGERPRINT (SHA-256 DIGEST DEMO)</span>
          </div>
          <div style={{
            fontFamily: 'var(--cr-font-mono)',
            fontSize: '0.72rem',
            color: 'var(--cr-text-primary)',
            wordBreak: 'break-all',
            letterSpacing: '0.04em',
            backgroundColor: 'var(--cr-navy-dark)',
            padding: '6px 10px',
            border: '1px solid var(--cr-border-subtle)',
            borderRadius: 2
          }}>
            {transaction.fingerprint}
          </div>
          <div style={{ fontSize: '0.65rem', color: 'var(--cr-text-tertiary)', marginTop: 2 }}>
            ● Deterministic checksum calculated over Transaction ID, Counterparties, Monetary Amount, and Reference Code.
          </div>
        </div>
      </div>

      {/* Dynamic Loan Balance Calculator (If Loan) */}
      {isLoan && balanceData && (
        <div style={{
          backgroundColor: 'var(--cr-panel-bg)',
          border: '1px solid var(--cr-border-strong)',
          borderRadius: 3,
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <PieChart size={15} color="var(--cr-cobalt-light)" />
            <h3 style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.04em' }}>
              DYNAMIC LOAN BALANCE CALCULATOR
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.85rem'
          }}>
            <div style={{ backgroundColor: 'var(--cr-navy-dark)', padding: '0.75rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
              <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>ORIGINAL LOAN AMOUNT</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 4 }}>
                <TransactionAmount amount={balanceData.originalAmount} mode="neutral" />
              </div>
            </div>

            <div style={{ backgroundColor: 'var(--cr-navy-dark)', padding: '0.75rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
              <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>TOTAL CERTIFIED REPAID</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 4 }}>
                <TransactionAmount amount={balanceData.totalRepaid} mode="positive" />
              </div>
            </div>

            <div style={{ backgroundColor: 'var(--cr-navy-dark)', padding: '1px 1px', border: '1px solid var(--cr-amber-border)', borderRadius: 3, background: 'var(--cr-amber-bg)' }}>
              <div style={{ padding: '0.75rem' }}>
                <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-amber-light)', fontWeight: 600 }}>OUTSTANDING BALANCE</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: 4 }}>
                  <TransactionAmount amount={balanceData.outstandingBalance} mode={balanceData.outstandingBalance > 0 ? 'negative' : 'positive'} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Related Repayments Section (If Loan) */}
      {isLoan && (
        <div style={{
          backgroundColor: 'var(--cr-panel-bg)',
          border: '1px solid var(--cr-border-strong)',
          borderRadius: 3,
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Receipt size={15} color="var(--cr-emerald-light)" />
              <h3 style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                RELATED REPAYMENTS & ADJUSTMENTS ({relatedRepayments.length})
              </h3>
            </div>
          </div>

          {relatedRepayments.length === 0 ? (
            <div style={{ fontSize: '0.75rem', color: 'var(--cr-text-tertiary)', padding: '1rem', textAlign: 'center', backgroundColor: 'var(--cr-navy-dark)', borderRadius: 2 }}>
              NO REPAYMENT RECORDS FOUND FOR THIS LOAN TRANSACTION.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {relatedRepayments.map(rep => (
                <div
                  key={rep.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: 'var(--cr-navy-dark)',
                    border: '1px solid var(--cr-border-subtle)',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 3,
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <TransactionID id={rep.id} onSelect={onSelectTransaction} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{rep.type}</span>
                    <span style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.68rem', color: 'var(--cr-text-tertiary)' }}>{rep.transactionDate}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <TransactionAmount amount={rep.amount} mode="positive" />
                    <FinancialStatusBadge status={mapStatusToFinancialStatus(rep.status)} />
                    <ActionButton variant="outline" onClick={() => onSelectTransaction(rep.id)}>
                      INSPECT REPAYMENT
                    </ActionButton>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Lifecycle Timeline */}
      <div style={{
        backgroundColor: 'var(--cr-panel-bg)',
        border: '1px solid var(--cr-border-strong)',
        borderRadius: 3,
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem'
      }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.04em' }}>
          TRANSACTION AUDIT LIFELINE
        </h3>
        <Timeline items={timelineItems} />
      </div>
    </div>
  );
};

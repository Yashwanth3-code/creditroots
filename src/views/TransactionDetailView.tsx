import React, { useState } from 'react';
import { FinancialStatus } from '../types';
import { transactionService } from '../services/transactionService';
import { verificationAgentService } from '../services/verificationAgentService';
import { SectionHeader } from '../components/SectionHeader';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { TransactionID } from '../components/TransactionID';
import { VerificationProgressTracker } from '../components/charts/VerificationProgressTracker';
import { EvidenceNetworkGraph } from '../components/charts/EvidenceNetworkGraph';
import { ActionButton } from '../components/ActionButton';
import { useCountUp } from '../utils/animation';
import { 
  ArrowLeft, 
  Building2, 
  Key, 
  AlertTriangle, 
  PieChart, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  CheckCircle2 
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
  const [showFingerprint, setShowFingerprint] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [confirmationNotice, setConfirmationNotice] = useState<string | null>(null);
  const [, setTick] = useState(0);

  const transaction = transactionService.getTransactionById(transactionId);

  const handleRunAgentVerification = async () => {
    if (!transaction || isVerifying) return;
    setIsVerifying(true);
    try {
      await verificationAgentService.runVerificationJob(transaction.id);
      setTick(t => t + 1);
    } catch (err) {
      console.error('Agent verification failed:', err);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleConfirmLoan = () => {
    if (!transaction) return;
    transactionService.updateTransactionStatus(transaction.id, 'CERTIFIED', 'VERIFIED');
    setConfirmationNotice('Loan agreement successfully confirmed and committed to the CreditRoots ledger.');
    setTick(t => t + 1);
  };

  const handleDisputeLoan = () => {
    if (!transaction) return;
    transactionService.updateTransactionStatus(transaction.id, 'DISPUTED', 'REQUIRES_REVIEW');
    setConfirmationNotice('Loan details flagged as disputed. An underwriting desk investigator has been assigned.');
    setTick(t => t + 1);
  };

  if (!transaction) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <SectionHeader
          title="TRANSACTION RECORD"
          tag="NOT FOUND"
          actions={
            <ActionButton variant="secondary" icon={<ArrowLeft size={13} />} onClick={onBackToLedger}>
              RETURN TO LEDGER
            </ActionButton>
          }
        />

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', textAlign: 'center', padding: '3.5rem 1.5rem', boxShadow: 'var(--cr-card-shadow)' }}>
          <AlertTriangle size={36} style={{ margin: '0 auto 0.75rem auto', color: '#DC2626' }} />
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            TRANSACTION RECORD NOT FOUND
          </h2>
          <p style={{ fontSize: '0.78rem', color: 'var(--cr-text-secondary)', marginBottom: '1.5rem' }}>
            No financial record matching Transaction ID <code style={{ fontFamily: 'var(--cr-font-mono)', fontWeight: 700 }}>"{transactionId}"</code> was found in the CreditRoots ledger network.
          </p>
          <ActionButton variant="primary" icon={<ArrowLeft size={13} />} onClick={onBackToLedger}>
            RETURN TO LEDGER DIRECTORY
          </ActionButton>
        </div>
      </div>
    );
  }

  const isLoan = transaction.type === 'INFORMAL_LOAN';
  const balanceData = isLoan ? transactionService.calculateOutstandingBalance(transaction.id) : null;
  const relatedRepayments = isLoan ? transactionService.getRepaymentsForLoan(transaction.id) : [];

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

  const rawFormattedAmount = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(transaction.amount);
  const formattedAmount = useCountUp(`₹${rawFormattedAmount}`, 750, 40);

  const monthlyPaymentAmount = Math.round(transaction.amount / 10);
  const rawFormattedMonthly = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(monthlyPaymentAmount);
  const formattedMonthly = useCountUp(`₹${rawFormattedMonthly}`, 750, 80);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Navigation Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <button
          onClick={onBackToLedger}
          style={{
            background: 'none',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.75rem',
            fontFamily: 'var(--cr-font-mono)',
            fontWeight: 800,
            color: 'var(--cr-text-secondary)',
            cursor: 'pointer',
            padding: 0
          }}
        >
          <ArrowLeft size={14} />
          <span>BACK TO LEDGER QUEUE</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {transaction.status !== 'CERTIFIED' && (
            <ActionButton 
              variant="primary" 
              icon={isVerifying ? <Activity size={13} className="animate-spin" /> : <Cpu size={13} />} 
              onClick={handleRunAgentVerification}
              disabled={isVerifying}
            >
              {isVerifying ? 'AGENT VERIFYING...' : 'RUN AGENT VERIFICATION'}
            </ActionButton>
          )}
        </div>
      </div>

      {confirmationNotice && (
        <div style={{
          backgroundColor: '#E6F4EA',
          border: '1px solid #A7F3D0',
          borderRadius: 'var(--cr-radius-md)',
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: '0.82rem',
          color: '#059669',
          fontWeight: 700
        }}>
          <CheckCircle2 size={16} />
          <span>{confirmationNotice}</span>
        </div>
      )}

      {/* Main Container: 2-Column Responsive Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
        gap: '1.5rem',
        alignItems: 'start'
      }}>
        {/* CARD 1: Action Required Verification Card (Exact match to Reference Image 2) */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--cr-radius-xl)',
          border: '1px solid var(--cr-border-subtle)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          boxShadow: 'var(--cr-card-shadow-hover)'
        }}>
          {/* Tech Graphic & Blue Icon Container */}
          <div style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            backgroundColor: 'var(--cr-primary)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px -4px rgba(13, 93, 243, 0.45)'
          }}>
            <Building2 size={36} />
          </div>

          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A', letterSpacing: '-0.02em', margin: 0 }}>
              Action Required
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--cr-text-secondary)', marginTop: 4, margin: '4px 0 0 0' }}>
              Please verify the loan details recorded by your lender.
            </p>
          </div>

          {/* Inner Structured Loan Card */}
          <div style={{
            width: '100%',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--cr-border-subtle)',
            borderRadius: 'var(--cr-radius-lg)',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 800, letterSpacing: '0.08em' }}>
                  LENDER
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A' }}>
                  {transaction.lenderName}
                </div>
              </div>

              <FinancialStatusBadge status={mapStatusToFinancialStatus(transaction.status)} />
            </div>

            <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--cr-text-secondary)', fontFamily: 'var(--cr-font-mono)' }}>Principal Amount</span>
                <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>
                  {formattedAmount}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--cr-text-secondary)', fontFamily: 'var(--cr-font-mono)' }}>Repayment Term</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>10 months</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--cr-text-secondary)', fontFamily: 'var(--cr-font-mono)' }}>Monthly Payment</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>{formattedMonthly}/mo</span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.65rem', fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>
              TXN: #{transaction.reference}
            </div>
          </div>

          {/* Consent Blue Callout (Exact match to Reference Image 2) */}
          <div style={{
            width: '100%',
            backgroundColor: 'var(--cr-primary-light)',
            border: '1px solid var(--cr-primary-border)',
            borderRadius: 'var(--cr-radius-md)',
            padding: '0.85rem 1rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem'
          }}>
            <ShieldCheck size={18} color="var(--cr-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
            <span style={{ fontSize: '0.74rem', color: '#1E3A8A', lineHeight: 1.45, fontWeight: 500 }}>
              By confirming, you agree that these details accurately reflect your agreement with the lender. This action is recorded securely.
            </span>
          </div>

          {/* Action Buttons: Confirm Loan & Dispute Details */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <button
              onClick={handleConfirmLoan}
              style={{
                width: '100%',
                backgroundColor: 'var(--cr-primary)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 'var(--cr-radius-md)',
                padding: '12px 16px',
                fontWeight: 800,
                fontSize: '0.82rem',
                fontFamily: 'var(--cr-font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                cursor: 'pointer',
                boxShadow: 'var(--cr-btn-shadow)',
                transition: 'all 0.15s ease'
              }}
            >
              <CheckCircle2 size={16} />
              <span>CONFIRM LOAN</span>
            </button>

            <button
              onClick={handleDisputeLoan}
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                color: '#DC2626',
                border: '1.5px solid #FECACA',
                borderRadius: 'var(--cr-radius-md)',
                padding: '11px 16px',
                fontWeight: 800,
                fontSize: '0.82rem',
                fontFamily: 'var(--cr-font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <AlertTriangle size={16} />
              <span>DISPUTE DETAILS</span>
            </button>
          </div>
        </div>

        {/* CARD 2: Metadata, Verification Evidence & Repayment Chain */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Verification Progress Tracker */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.5rem', boxShadow: 'var(--cr-card-shadow)' }}>
            <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-secondary)', marginBottom: '0.85rem' }}>
              UNDERWRITING VERIFICATION PIPELINE STAGE
            </div>
            <VerificationProgressTracker currentStage={
              transaction.verificationStatus === 'VERIFIED' ? 'CERTIFICATION' :
              transaction.verificationStatus === 'IN_PROGRESS' ? 'CROSS_REFERENCE' : 'INGESTION'
            } />
          </div>

          {/* Evidence Relationship Graph */}
          <EvidenceNetworkGraph
            borrowerName={transaction.borrowerName}
            lenderName={transaction.lenderName}
            transactionId={transaction.id}
            amount={`₹${formattedAmount}`}
            evidenceClass={transaction.evidenceStatus}
            hashDigest={transaction.fingerprint}
          />

          {/* Dynamic Loan Balance (If Loan) */}
          {isLoan && balanceData && (
            <div style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--cr-border-subtle)',
              borderRadius: 'var(--cr-radius-lg)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              boxShadow: 'var(--cr-card-shadow)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PieChart size={18} color="var(--cr-primary)" />
                <h3 style={{ fontSize: '0.9rem', fontWeight: 800, letterSpacing: '0.02em', margin: 0 }}>
                  DYNAMIC LOAN REPAYMENT BALANCE
                </h3>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '0.85rem'
              }}>
                <div style={{ backgroundColor: 'var(--cr-gray-50)', padding: '0.85rem 1rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 8 }}>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>ORIGINAL LOAN</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0F172A' }}>₹{balanceData.originalAmount.toLocaleString('en-IN')}</div>
                </div>

                <div style={{ backgroundColor: 'var(--cr-gray-50)', padding: '0.85rem 1rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 8 }}>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>TOTAL REPAID</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#059669' }}>₹{balanceData.totalRepaid.toLocaleString('en-IN')}</div>
                </div>

                <div style={{ backgroundColor: 'var(--cr-gray-50)', padding: '0.85rem 1rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 8 }}>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>OUTSTANDING</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0F172A' }}>₹{balanceData.outstandingBalance.toLocaleString('en-IN')}</div>
                </div>
              </div>

              {/* Linked Repayments List */}
              {relatedRepayments.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--cr-border-subtle)', paddingTop: '0.85rem' }}>
                  <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-secondary)' }}>
                    LINKED REPAYMENT TRANSACTIONS ({relatedRepayments.length})
                  </div>
                  {relatedRepayments.map(rep => (
                    <div
                      key={rep.id}
                      onClick={() => onSelectTransaction(rep.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: 'var(--cr-gray-50)',
                        padding: '8px 12px',
                        borderRadius: 6,
                        border: '1px solid var(--cr-border-subtle)',
                        cursor: 'pointer'
                      }}
                    >
                      <TransactionID id={rep.id} onSelect={onSelectTransaction} />
                      <span style={{ fontSize: '0.78rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: '#059669' }}>
                        -₹{rep.amount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Cryptographic SHA-256 Digest Card */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--cr-border-subtle)',
            borderRadius: 'var(--cr-radius-lg)',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            boxShadow: 'var(--cr-card-shadow)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', fontWeight: 800, fontFamily: 'var(--cr-font-mono)' }}>
                <Key size={14} color="var(--cr-primary)" />
                <span>SHA-256 AUDIT FINGERPRINT</span>
              </div>
              <button
                onClick={() => setShowFingerprint(!showFingerprint)}
                style={{ background: 'none', border: 'none', fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-primary)', cursor: 'pointer' }}
              >
                {showFingerprint ? 'HIDE' : 'VIEW FULL DIGEST'}
              </button>
            </div>

            <div style={{
              fontSize: '0.72rem',
              fontFamily: 'var(--cr-font-mono)',
              wordBreak: 'break-all',
              backgroundColor: 'var(--cr-gray-50)',
              padding: '8px 10px',
              borderRadius: 6,
              border: '1px solid var(--cr-border-subtle)',
              color: '#0F172A',
              fontWeight: 700
            }}>
              {showFingerprint ? transaction.fingerprint : `${transaction.fingerprint.substring(0, 36)}...`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

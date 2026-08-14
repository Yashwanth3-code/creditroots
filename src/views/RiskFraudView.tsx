import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { RiskIndicator } from '../components/RiskIndicator';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ActionButton } from '../components/ActionButton';
import { ShieldAlert, AlertOctagon } from 'lucide-react';

export const RiskFraudView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <SectionHeader 
        title="RISK & FRAUD MATRIX" 
        tag="CONFLICT DETECTION" 
        actions={
          <ActionButton variant="danger" icon={<ShieldAlert size={12} />}>RUN SYNTHETIC CHECK</ActionButton>
        }
      />

      <div className="cr-route-placeholder">
        <div className="cr-placeholder-header">
          <span className="cr-placeholder-title">MODULE FOUNDATION: RISK & ANOMALY INVESTIGATION</span>
          <FinancialStatusBadge status="CONFLICT_DETECTED" />
        </div>
        <p className="cr-placeholder-desc">
          The Risk & Fraud Matrix analyzes transaction logs for circular informal lending rings, tampered bank receipts, 
          inflated supplier invoices, and counterparty claim contradictions.
        </p>

        <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-crimson-border)', borderRadius: 3 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <AlertOctagon size={14} color="var(--cr-crimson-light)" />
              <span style={{ fontWeight: 600, fontSize: '0.82rem' }}>CONFLICT ALERT #CF-9012: Counterparty Amount Mismatch</span>
            </div>
            <RiskIndicator level="HIGH" score={88} />
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)' }}>
            Borrower claimed ₹1,50,000 credit memo with Supplier B. Supplier bank statement ledger reflects ₹15,000 payment only.
          </p>
          <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
            <FinancialStatusBadge status="CONFLICT_DETECTED" />
            <FinancialStatusBadge status="ESCALATED" />
          </div>
        </div>

        <div className="cr-placeholder-notice">
          <span>● ENVIRONMENT: DEMO / SANDBOX — Advanced graph conflict detection engine to be integrated in Phase 3.</span>
        </div>
      </div>
    </div>
  );
};

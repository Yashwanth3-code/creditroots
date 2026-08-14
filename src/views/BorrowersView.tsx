import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { RiskIndicator } from '../components/RiskIndicator';
import { ActionButton } from '../components/ActionButton';
import { User, Plus } from 'lucide-react';

export const BorrowersView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <SectionHeader 
        title="BORROWER REGISTRY" 
        tag="CREDIT PROFILES" 
        actions={
          <ActionButton variant="primary" icon={<Plus size={12} />}>REGISTER NEW BORROWER</ActionButton>
        }
      />

      <div className="cr-route-placeholder">
        <div className="cr-placeholder-header">
          <span className="cr-placeholder-title">MODULE FOUNDATION: BORROWER DIRECTORY & RISK PROFILES</span>
          <FinancialStatusBadge status="VERIFIED" />
        </div>
        <p className="cr-placeholder-desc">
          The Borrower Registry manages micro-enterprise and informal borrower profiles, recording cross-lender repayment behaviors, 
          supplier credit reputations, and verified alternative credit scores.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <User size={14} color="var(--cr-cobalt-light)" />
                <span style={{ fontWeight: 600, fontSize: '0.82rem' }}>Rajesh Kumar (M/s Kumar Hardware)</span>
              </div>
              <RiskIndicator level="LOW" score={24} />
            </div>
            <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.68rem', color: 'var(--cr-text-secondary)' }}>
              BORROWER ID: BOR-IN-88902 | CITY: JAIPUR, RJ
            </div>
            <div style={{ marginTop: 8, fontSize: '0.7rem', color: 'var(--cr-text-tertiary)' }}>
              Verified informal credit history across 4 counterparty suppliers.
            </div>
          </div>
        </div>

        <div className="cr-placeholder-notice">
          <span>● ENVIRONMENT: DEMO / SANDBOX — Borrower profile management and underwriting submission will be added in Phase 2.</span>
        </div>
      </div>
    </div>
  );
};

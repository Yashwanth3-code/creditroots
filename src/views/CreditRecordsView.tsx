import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ActionButton } from '../components/ActionButton';
import { FileCode2, Download } from 'lucide-react';

export const CreditRecordsView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <SectionHeader 
        title="CREDIT RECORDS VAULT" 
        tag="UNDERWRITING DIGESTS" 
        actions={
          <ActionButton variant="primary" icon={<Download size={12} />}>GENERATE CERTIFIED REPORT</ActionButton>
        }
      />

      <div className="cr-route-placeholder">
        <div className="cr-placeholder-header">
          <span className="cr-placeholder-title">MODULE FOUNDATION: CERTIFIED CREDIT RECORDS</span>
          <FinancialStatusBadge status="CERTIFIED" />
        </div>
        <p className="cr-placeholder-desc">
          The Credit Records module compiles verified transaction evidence, risk scores, and borrower consent tokens 
          into standardized credit record packages ready for NBFC underwriting review.
        </p>

        <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileCode2 size={16} color="var(--cr-cobalt-light)" />
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>Credit_Verification_Digest_BOR-88902.json</div>
                <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.65rem', color: 'var(--cr-text-tertiary)' }}>RECORD ID: CR-REC-2026-9021 | HASH: 7a82b0...102c91</div>
              </div>
            </div>
            <FinancialStatusBadge status="CERTIFIED" />
          </div>
        </div>

        <div className="cr-placeholder-notice">
          <span>● ENVIRONMENT: DEMO / SANDBOX — Export formats and underwriting API schema validation will be added in later phases.</span>
        </div>
      </div>
    </div>
  );
};

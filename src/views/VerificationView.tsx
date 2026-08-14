import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { VerificationStatus } from '../components/VerificationStatus';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ConfidenceIndicator } from '../components/ConfidenceIndicator';
import { ActionButton } from '../components/ActionButton';
import { Cpu, ShieldCheck } from 'lucide-react';

export const VerificationView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <SectionHeader 
        title="VERIFICATION ENGINE" 
        tag="INVESTIGATION TERMINAL" 
        actions={
          <ActionButton variant="primary" icon={<Cpu size={12} />}>INITIATE VERIFICATION JOB</ActionButton>
        }
      />

      <div className="cr-route-placeholder">
        <div className="cr-placeholder-header">
          <span className="cr-placeholder-title">MODULE FOUNDATION: CREDIT VERIFICATION PIPELINE</span>
          <FinancialStatusBadge status="UNDER_INVESTIGATION" />
        </div>
        <p className="cr-placeholder-desc">
          The Verification Engine operates as an institutional credit investigation terminal. Rather than an informal AI chat interface, 
          it executes structured evidence extraction, signature verification, counterparty cross-referencing, and automated risk scoring.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'var(--cr-navy-mid)', padding: '1rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, fontFamily: 'var(--cr-font-mono)' }}>JOB #JOB-2026-8809: Informal Ledger Matching</span>
            <FinancialStatusBadge status="UNDER_INVESTIGATION" />
          </div>

          <VerificationStatus currentStage="COUNTERPARTY_MATCH" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
            <div>
              <span style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>CONFIDENCE SCORE</span>
              <ConfidenceIndicator score={84.6} label="Moderate Confidence" />
            </div>
            <div>
              <span style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>EXECUTION MODE</span>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--cr-cobalt-light)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                <ShieldCheck size={13} />
                <span>Deterministic Evidence Matcher</span>
              </div>
            </div>
          </div>
        </div>

        <div className="cr-placeholder-notice">
          <span>● ENVIRONMENT: DEMO / SANDBOX — Automated verification workflow triggers will be implemented in subsequent phases.</span>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { MetricRow } from '../components/MetricRow';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { TransactionAmount } from '../components/TransactionAmount';
import { ConfidenceIndicator } from '../components/ConfidenceIndicator';
import { ActionButton } from '../components/ActionButton';
import { RefreshCw, Download } from 'lucide-react';

export const OverviewView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <SectionHeader 
        title="OPERATIONAL OVERVIEW" 
        tag="NETWORK TERMINAL" 
        actions={
          <>
            <ActionButton variant="outline" icon={<RefreshCw size={12} />}>REFRESH TERMINAL</ActionButton>
            <ActionButton variant="primary" icon={<Download size={12} />}>EXPORT OVERVIEW DIGEST</ActionButton>
          </>
        }
      />

      <MetricRow 
        metrics={[
          { label: 'TOTAL LEDGER VOLUME', value: '₹184,000.00', subtext: 'Tabular Ledger Balance (Sandbox)', status: 'VERIFIED' },
          { label: 'ACTIVE VERIFICATIONS', value: '14 ACTIVE', subtext: 'Underwriting Verification Pipeline', status: 'UNDER_INVESTIGATION' },
          { label: 'CONFIDENCE MATRIX', value: '93.4%', subtext: 'Institutional Confidence Threshold', status: 'CERTIFIED' },
          { label: 'CONSENT COVERAGE', value: '100.0%', subtext: 'Tokenized Consent Authorization', status: 'VERIFIED' }
        ]}
      />

      <div className="cr-route-placeholder">
        <div className="cr-placeholder-header">
          <span className="cr-placeholder-title">MODULE FOUNDATION: SYSTEM OVERVIEW</span>
          <FinancialStatusBadge status="VERIFIED" />
        </div>
        <p className="cr-placeholder-desc">
          The System Overview module serves as the primary command terminal for credit operations teams, 
          providing high-level telemetry on alternative credit verifications, ledger processing throughput, 
          and active evidence verification workflows.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
          <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
            <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.68rem', color: 'var(--cr-text-secondary)', marginBottom: 4 }}>
              SAMPLE LEDGER SAMPLE ITEM
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Informal Loan Settlement #CR-8821</span>
              <TransactionAmount amount={15000} mode="positive" />
            </div>
            <ConfidenceIndicator score={93.4} label="High Confidence" />
          </div>

          <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
            <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.68rem', color: 'var(--cr-text-secondary)', marginBottom: 4 }}>
              DEMO ENGINE STATUS
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Agentic Investigation Pipeline</span>
              <FinancialStatusBadge status="UNDER_INVESTIGATION" />
            </div>
            <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.68rem', color: 'var(--cr-text-tertiary)' }}>
              Phase 1 application shell route active.
            </div>
          </div>
        </div>

        <div className="cr-placeholder-notice">
          <span>● ENVIRONMENT: DEMO / SANDBOX — Feature modules will be wired in subsequent phases.</span>
        </div>
      </div>
    </div>
  );
};

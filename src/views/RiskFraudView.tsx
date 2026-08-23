import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { MonochromeDonutChart } from '../components/charts/MonochromeDonutChart';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ActionButton } from '../components/ActionButton';
import { useCountUp } from '../utils/animation';
import { ShieldAlert, AlertOctagon } from 'lucide-react';

export const RiskFraudView: React.FC = () => {
  const anomalyData = [
    { label: 'SYNTHETIC LEDGER PATTERN', value: 2, pattern: 'solid-black' as const },
    { label: 'COUNTERPARTY DISCREPANCY', value: 3, pattern: 'dark-gray' as const },
    { label: 'DUPLICATE INVOICE DIGEST', value: 1, pattern: 'striped' as const }
  ];

  const animExposure = useCountUp('₹3,20,000', 750, 40);
  const animAnomalyRate = useCountUp('2.1%', 750, 80);
  const animResolved = useCountUp('14 CASES', 750, 120);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <SectionHeader 
        title="RISK & FRAUD CONFLICT MATRIX" 
        tag="SYNTHETIC LEDGER ANOMALY MONITORING" 
        actions={
          <ActionButton variant="primary" icon={<ShieldAlert size={14} />}>RUN FULL RISK SCAN</ActionButton>
        }
      />

      {/* Summary KPI Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.25rem' }}>
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>FLAGGED RISK EXPOSURE</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#DC2626', fontFamily: 'var(--cr-font-sans)' }}>{animExposure}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● 2 Active disputes require analyst desk review</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>PORTFOLIO ANOMALY RATE</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#059669', fontFamily: 'var(--cr-font-sans)' }}>{animAnomalyRate}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● Well within risk tolerance threshold (&lt; 5.0%)</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>RESOLVED CONFLICTS</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animResolved}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● 100% Reconciled with signed evidence</div>
        </div>
      </div>

      {/* 2-Column Analytics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
        {/* Card 1: Conflict Anomaly Donut */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', boxShadow: 'var(--cr-card-shadow)' }}>
          <MonochromeDonutChart
            title="DETECTED ANOMALY BREAKDOWN"
            data={anomalyData}
            centerValue="6"
            centerLabel="CONFLICTS"
          />
        </div>

        {/* Card 2: Risk Exposure Summary & Resolution Protocol */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.15rem', boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--cr-text-secondary)', letterSpacing: '0.08em' }}>
            DESK ANALYST ACTION PROTOCOL
          </div>

          <div style={{ fontSize: '0.82rem', color: '#0F172A', backgroundColor: 'var(--cr-gray-50)', padding: '1rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-md)', lineHeight: 1.5, fontWeight: 500 }}>
            ● <strong>2 Flagged Transactions</strong> are currently paused under automated fraud checks. Cross-referencing against bank statement OCR records is recommended.
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0F172A' }}>RECOMMENDED MITIGATION STEPS:</div>
            <ul style={{ fontSize: '0.74rem', color: 'var(--cr-text-secondary)', paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <li>Request supplemental GST 3B filing from Suresh Patel</li>
              <li>Verify dual confirmation signature from NBFC-02 node</li>
              <li>Re-calculate Merkle hash digest against current ledger root</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Flagged Conflict & Dispute Queue */}
      <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxShadow: 'var(--cr-card-shadow)' }}>
        <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#0F172A' }}>
          FLAGGED CONFLICT & DISPUTE QUEUE (2 ACTIVE)
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'var(--cr-gray-50)', border: '1px solid var(--cr-border-subtle)', padding: '1rem 1.25rem', borderRadius: 'var(--cr-radius-lg)', flexWrap: 'wrap', gap: '0.85rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertOctagon size={16} color="#DC2626" />
                <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A' }}>TX-IN-2026-8804 (Amount Mismatch)</span>
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--cr-text-secondary)', marginTop: 4, fontWeight: 500 }}>
                Borrower: <strong style={{ color: '#0F172A' }}>Suresh Patel</strong> | Claimed: <strong>₹3,20,000</strong> vs Lender Record: <strong>₹2,80,000</strong>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <FinancialStatusBadge status="CONFLICT_DETECTED" />
              <ActionButton variant="outline">INSPECT CONFLICT</ActionButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

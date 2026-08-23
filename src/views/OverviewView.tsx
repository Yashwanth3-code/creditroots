import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { MetricRow } from '../components/MetricRow';
import { ActionButton } from '../components/ActionButton';
import { MonochromeDonutChart } from '../components/charts/MonochromeDonutChart';
import { MonochromeBarChart } from '../components/charts/MonochromeBarChart';
import { MonochromeAreaGraph } from '../components/charts/MonochromeAreaGraph';
import { VerificationProgressTracker } from '../components/charts/VerificationProgressTracker';
import { transactionService } from '../services/transactionService';
import { RefreshCw, Download, ShieldCheck } from 'lucide-react';

export const OverviewView: React.FC = () => {
  const transactions = transactionService.getTransactions();

  // Summary Metrics
  const totalCount = transactions.length;
  const certifiedCount = transactions.filter(t => t.status === 'CERTIFIED').length;
  const underInvestCount = transactions.filter(t => t.status === 'UNDER_INVESTIGATION' || t.status === 'CONFLICT_DETECTED').length;
  const totalLoanVolume = transactions.filter(t => t.type === 'INFORMAL_LOAN').reduce((acc, t) => acc + t.amount, 0);

  // 1. Donut Chart Data: Risk / Status Distribution
  const statusDistribution = [
    { label: 'CERTIFIED', value: certifiedCount, pattern: 'solid-black' as const },
    { label: 'UNDER INVESTIGATION', value: underInvestCount, pattern: 'dark-gray' as const },
    { label: 'VERIFIED', value: Math.max(0, totalCount - certifiedCount - underInvestCount), pattern: 'light-gray' as const }
  ];

  // 2. Bar Chart Data: Monthly Transaction Volume Breakdown
  const volumeBreakdown = [
    { label: 'MAR', value: 12000 },
    { label: 'APR', value: 24000 },
    { label: 'MAY', value: 18000 },
    { label: 'JUN', value: 45000, highlight: true },
    { label: 'JUL', value: 35000 },
    { label: 'AUG', value: 50000, highlight: true }
  ];

  // 3. Area Chart Data: Ledger Accumulation Trend
  const ledgerTrend = [
    { label: 'WK 1', value: 32000 },
    { label: 'WK 2', value: 75000 },
    { label: 'WK 3', value: 110000 },
    { label: 'WK 4', value: 154000 },
    { label: 'WK 5', value: 184000 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Section Header */}
      <SectionHeader 
        title="CREDIT INTELLIGENCE COMMAND OVERVIEW" 
        tag="SYSTEM TELEMETRY" 
        actions={
          <>
            <ActionButton variant="outline" icon={<RefreshCw size={13} />}>REFRESH</ActionButton>
            <ActionButton variant="primary" icon={<Download size={13} />}>EXPORT DIGEST</ActionButton>
          </>
        }
      />

      {/* Primary KPI Row */}
      <MetricRow 
        metrics={[
          { label: 'TOTAL LEDGER VOLUME', value: `₹${(totalLoanVolume).toLocaleString('en-IN')}`, subtext: 'Registered Informal Disbursements', status: 'VERIFIED' },
          { label: 'ACTIVE VERIFICATIONS', value: `${underInvestCount} IN-FLIGHT`, subtext: 'Underwriting Pipeline', status: 'UNDER_INVESTIGATION' },
          { label: 'CONFIDENCE MATRIX', value: '93.4%', subtext: 'Institutional Threshold', status: 'CERTIFIED' },
          { label: 'CONSENT COVERAGE', value: '100.0%', subtext: 'Tokenized Consent Ratio', status: 'VERIFIED' }
        ]}
      />

      {/* Visual Analytics Grid 1 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '1.5rem'
      }}>
        {/* Card 1: Risk & Status Distribution Donut */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--cr-border-subtle)',
          borderRadius: 'var(--cr-radius-xl)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          boxShadow: 'var(--cr-card-shadow)'
        }}>
          <MonochromeDonutChart
            title="SYSTEM STATUS & RISK DISTRIBUTION"
            data={statusDistribution}
            centerValue={`${totalCount}`}
            centerLabel="TRANSACTIONS"
          />
          <div style={{
            fontSize: '0.74rem',
            color: 'var(--cr-text-secondary)',
            borderTop: '1px solid var(--cr-border-subtle)',
            paddingTop: '0.75rem',
            lineHeight: 1.4
          }}>
            ● 100% deterministic classification across alternative evidence inputs.
          </div>
        </div>

        {/* Card 2: Cumulative Ledger Volume Trend */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--cr-border-subtle)',
          borderRadius: 'var(--cr-radius-xl)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          boxShadow: 'var(--cr-card-shadow)'
        }}>
          <MonochromeAreaGraph
            title="CUMULATIVE LEDGER DISBURSEMENT TREND (INR)"
            data={ledgerTrend}
            valuePrefix="₹"
            height={160}
          />
          <div style={{
            fontSize: '0.74rem',
            color: 'var(--cr-text-secondary)',
            borderTop: '1px solid var(--cr-border-subtle)',
            paddingTop: '0.75rem',
            lineHeight: 1.4
          }}>
            ● Real-time alternative credit volume tracking across all registered counterparties.
          </div>
        </div>
      </div>

      {/* Visual Analytics Grid 2 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '1.5rem'
      }}>
        {/* Card 3: Monthly Disbursement Volume Bar Chart */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--cr-border-subtle)',
          borderRadius: 'var(--cr-radius-xl)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          boxShadow: 'var(--cr-card-shadow)'
        }}>
          <MonochromeBarChart
            title="DISBURSEMENT VOLUME BY MONTH"
            data={volumeBreakdown}
            valueFormatter={(v) => `₹${v / 1000}k`}
            height={160}
          />
        </div>

        {/* Card 4: Live Verification Pipeline Stage Visualizer */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--cr-border-subtle)',
          borderRadius: 'var(--cr-radius-xl)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          boxShadow: 'var(--cr-card-shadow)'
        }}>
          <div style={{
            fontFamily: 'var(--cr-font-mono)',
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--cr-text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span>UNDERWRITING VERIFICATION PIPELINE STAGE</span>
            <span style={{ fontSize: '0.64rem', color: 'var(--cr-primary)', fontWeight: 800, backgroundColor: 'var(--cr-primary-light)', padding: '2px 8px', borderRadius: 'var(--cr-radius-full)', border: '1px solid var(--cr-primary-border)' }}>LIVE JOB</span>
          </div>

          <VerificationProgressTracker currentStage="CROSS_REFERENCE" />

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--cr-gray-50)',
            padding: '0.85rem 1rem',
            borderRadius: 'var(--cr-radius-md)',
            border: '1px solid var(--cr-border-subtle)',
            marginTop: '0.25rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <ShieldCheck size={18} color="var(--cr-primary)" />
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0F172A' }}>AUTONOMOUS AGENT ACTIVE</div>
                <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>Reconciling UPI logs against bank OCR statement</div>
              </div>
            </div>

            <span style={{
              fontSize: '0.64rem',
              fontFamily: 'var(--cr-font-mono)',
              fontWeight: 800,
              color: '#059669',
              backgroundColor: '#E6F4EA',
              border: '1px solid #A7F3D0',
              padding: '2px 8px',
              borderRadius: 'var(--cr-radius-full)'
            }}>
              96.2% MATCH
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

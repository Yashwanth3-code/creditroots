import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { CreditRiskGauge } from '../components/charts/CreditRiskGauge';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ActionButton } from '../components/ActionButton';
import { useCountUp } from '../utils/animation';
import { KeyRound, Plus } from 'lucide-react';

export const ConsentsView: React.FC = () => {
  const activeTokens = [
    {
      id: 'CST-TOKEN-2026-9901',
      borrower: 'Rajesh Kumar',
      scope: 'BANK_STATEMENT + INFORMAL_LEDGER',
      expiry: '30 SEP 2026',
      status: 'VERIFIED' as const
    },
    {
      id: 'CST-TOKEN-2026-9844',
      borrower: 'Suresh Patel',
      scope: 'GST_RETURN + UPI_ANALYTICS',
      expiry: '15 OCT 2026',
      status: 'VERIFIED' as const
    },
    {
      id: 'CST-TOKEN-2026-9712',
      borrower: 'Vikram Singh',
      scope: 'FULL_CREDIT_PASSPORT_ACCESS',
      expiry: '31 DEC 2026',
      status: 'CERTIFIED' as const
    }
  ];

  const animTokens = useCountUp('8 TOKENS', 750, 40);
  const animCoverage = useCountUp('100.0%', 750, 80);
  const animExpiring = useCountUp('1 TOKEN', 750, 120);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <SectionHeader 
        title="BORROWER DIGITAL CONSENT REGISTRY" 
        tag="ACCOUNT AGGREGATOR (AA) AUTHORIZATION" 
        actions={
          <ActionButton variant="primary" icon={<Plus size={14} />}>GENERATE CONSENT TOKEN</ActionButton>
        }
      />

      {/* Summary KPI Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.25rem' }}>
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>ACTIVE CONSENT TOKENS</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animTokens}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● Time-bound AA Ecosystem Authorizations</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>CONSENT COVERAGE RATE</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#059669', fontFamily: 'var(--cr-font-sans)' }}>{animCoverage}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● 0 Expired Tokens Detected</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>EXPIRING IN 30 DAYS</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animExpiring}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● Auto-renew notification queued</div>
        </div>
      </div>

      {/* 2-Column Analytics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
        {/* Card 1: Consent Coverage Gauge */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--cr-text-secondary)', width: '100%', marginBottom: '1rem', letterSpacing: '0.08em' }}>
            ACTIVE CONSENT COVERAGE RATE
          </div>
          <CreditRiskGauge score={100} label="COVERAGE" subtext="100% Tokenized Authorization Active" size={170} />
        </div>

        {/* Card 2: Token Lifecycle Overview */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.15rem', boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--cr-text-secondary)', letterSpacing: '0.08em' }}>
            TOKEN LIFECYCLE & SECURITY GUARANTEES
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--cr-font-mono)', color: '#0F172A' }}>
            8 ACTIVE TOKENS
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--cr-text-secondary)', backgroundColor: 'var(--cr-gray-50)', padding: '1rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-md)', lineHeight: 1.5 }}>
            ● Time-bound digital consent scopes linked to RBI Account Aggregator (AA) framework. User revocable at any instant.
          </div>
        </div>
      </div>

      {/* Token List */}
      <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxShadow: 'var(--cr-card-shadow)' }}>
        <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#0F172A' }}>
          ACTIVE BORROWER CONSENT TOKENS ({activeTokens.length})
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {activeTokens.map(tok => (
            <div key={tok.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'var(--cr-gray-50)', border: '1px solid var(--cr-border-subtle)', padding: '1rem 1.25rem', borderRadius: 'var(--cr-radius-lg)', flexWrap: 'wrap', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  backgroundColor: 'var(--cr-primary-light)',
                  color: 'var(--cr-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <KeyRound size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A' }}>{tok.id} — {tok.borrower}</div>
                  <div style={{ fontSize: '0.7rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', marginTop: 2 }}>
                    SCOPE: {tok.scope} | EXPIRY: {tok.expiry}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <FinancialStatusBadge status={tok.status} />
                <ActionButton variant="outline">REVOKE TOKEN</ActionButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { ConsentBadge } from '../components/ConsentBadge';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ActionButton } from '../components/ActionButton';
import { KeyRound } from 'lucide-react';

export const ConsentsView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <SectionHeader 
        title="CONSENT REGISTRY" 
        tag="TIME-BOUND AUTHORIZATION" 
        actions={
          <ActionButton variant="primary" icon={<KeyRound size={12} />}>REQUEST CONSENT TOKEN</ActionButton>
        }
      />

      <div className="cr-route-placeholder">
        <div className="cr-placeholder-header">
          <span className="cr-placeholder-title">MODULE FOUNDATION: BORROWER CONSENT MANAGEMENT</span>
          <FinancialStatusBadge status="VERIFIED" />
        </div>
        <p className="cr-placeholder-desc">
          The Consent Registry enforces strict DPDP-compliant borrower authorization. 
          Lenders and verification agents can only fetch bank statements and informal ledgers with an active, cryptographically signed consent token.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-border-subtle)', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>Consent Token #C-TKN-9014 (Rajesh Kumar)</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--cr-text-secondary)', marginTop: 2 }}>Scope: Bank Statement Analysis & Informal Supplier Memo Inspection</div>
              <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.65rem', color: 'var(--cr-text-tertiary)', marginTop: 4 }}>EXPIRATION: 2026-09-14 23:59 UTC</div>
            </div>
            <ConsentBadge state="ACTIVE" tokenId="C-TKN-9014" />
          </div>

          <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-border-subtle)', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>Consent Token #C-TKN-8812 (Laxmi Textiles)</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--cr-text-secondary)', marginTop: 2 }}>Scope: UPI Transaction Ledger Audit</div>
              <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.65rem', color: 'var(--cr-text-tertiary)', marginTop: 4 }}>EXPIRED: 2026-07-31 23:59 UTC</div>
            </div>
            <ConsentBadge state="EXPIRED" tokenId="C-TKN-8812" />
          </div>
        </div>

        <div className="cr-placeholder-notice">
          <span>● ENVIRONMENT: DEMO / SANDBOX — Dynamic OTP consent verification flows will be introduced in Phase 3.</span>
        </div>
      </div>
    </div>
  );
};

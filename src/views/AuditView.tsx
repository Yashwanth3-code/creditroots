import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { AuditEvent } from '../components/AuditEvent';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ActionButton } from '../components/ActionButton';
import { ShieldCheck } from 'lucide-react';

export const AuditView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <SectionHeader 
        title="IMMUTABLE AUDIT TRAIL" 
        tag="CRYPTOGRAPHIC LOG" 
        actions={
          <ActionButton variant="primary" icon={<ShieldCheck size={12} />}>VERIFY SHA-256 CHAIN</ActionButton>
        }
      />

      <div className="cr-route-placeholder">
        <div className="cr-placeholder-header">
          <span className="cr-placeholder-title">MODULE FOUNDATION: CRYPTOGRAPHIC AUDIT LOG</span>
          <FinancialStatusBadge status="CERTIFIED" />
        </div>
        <p className="cr-placeholder-desc">
          The Audit module records tamper-evident verification events. Every evidence upload, consent grant, agent verification step, 
          and underwriting decision is appended with an immutable timestamp and SHA-256 hash digest.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <AuditEvent 
            timestamp="2026-08-14 15:28:01 UTC"
            event="EVIDENCE_INGESTED"
            actor="SYSTEM_SERVICE (DEMO)"
            targetId="DOC-BANK-9014"
            status="VERIFIED"
            hashDigest="7a82b0f4918e904128c91a0219b4e09124a81b90c21e09187019f2a4128509c2"
          />

          <AuditEvent 
            timestamp="2026-08-14 14:10:22 UTC"
            event="CONSENT_TOKEN_ISSUED"
            actor="BORROWER_ID: BOR-IN-88902"
            targetId="CONSENT: C-TKN-9014"
            status="CERTIFIED"
            hashDigest="8f4e0012a5c3b991d710034a1789c0215e4e09a3c21b09187019f2a4128509c2"
          />

          <AuditEvent 
            timestamp="2026-08-14 12:05:44 UTC"
            event="VERIFICATION_JOB_INITIALIZED"
            actor="RISK_DESK_ANALYST"
            targetId="JOB-2026-8809"
            status="UNDER_INVESTIGATION"
            hashDigest="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
          />
        </div>

        <div className="cr-placeholder-notice">
          <span>● ENVIRONMENT: DEMO / SANDBOX — Full Merkle-tree verification chain explorer will be enabled in Phase 3.</span>
        </div>
      </div>
    </div>
  );
};

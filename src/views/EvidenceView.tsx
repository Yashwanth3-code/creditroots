import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ConfidenceIndicator } from '../components/ConfidenceIndicator';
import { ActionButton } from '../components/ActionButton';
import { Upload } from 'lucide-react';

export const EvidenceView: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <SectionHeader 
        title="EVIDENCE VAULT" 
        tag="ALTERNATIVE CREDIT DOCUMENTS" 
        actions={
          <ActionButton variant="primary" icon={<Upload size={12} />}>INGEST EVIDENCE FILE</ActionButton>
        }
      />

      <div className="cr-route-placeholder">
        <div className="cr-placeholder-header">
          <span className="cr-placeholder-title">MODULE FOUNDATION: EVIDENCE COLLECTION & INSPECTION</span>
          <FinancialStatusBadge status="MORE_EVIDENCE_REQUIRED" />
        </div>
        <p className="cr-placeholder-desc">
          The Evidence Vault securely indexes alternative credit documents including PDF bank statements, UPI export CSVs, 
          informal handwritten ledger photos, GST return filings, and utility receipts. All files undergo SHA-256 digest validation.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <EvidenceBadge evidenceClass="BANK_STATEMENT" />
              <FinancialStatusBadge status="VERIFIED" showDot={false} />
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>HDFC_Current_Account_Q2_2026.pdf</div>
            <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', margin: '4px 0 8px 0' }}>
              SHA-256: 4a218f...90c21a
            </div>
            <ConfidenceIndicator score={98.4} />
          </div>

          <div style={{ padding: '0.85rem', backgroundColor: 'var(--cr-navy-mid)', border: '1px solid var(--cr-border-subtle)', borderRadius: 3 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <EvidenceBadge evidenceClass="INFORMAL_MEMO" />
              <FinancialStatusBadge status="MORE_EVIDENCE_REQUIRED" showDot={false} />
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>Informal_Ledger_Memo_July.jpg</div>
            <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', margin: '4px 0 8px 0' }}>
              SHA-256: 9b021a...1102e4
            </div>
            <ConfidenceIndicator score={64.2} />
          </div>
        </div>

        <div className="cr-placeholder-notice">
          <span>● ENVIRONMENT: DEMO / SANDBOX — Full evidence OCR extraction and document viewer will be active in later phases.</span>
        </div>
      </div>
    </div>
  );
};

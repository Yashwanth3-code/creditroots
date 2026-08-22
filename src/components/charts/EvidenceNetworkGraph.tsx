import React from 'react';
import { User, Building2, ShieldCheck } from 'lucide-react';

interface EvidenceNetworkGraphProps {
  borrowerName: string;
  lenderName: string;
  transactionId: string;
  amount: string;
  evidenceClass: string;
  hashDigest: string;
}

export const EvidenceNetworkGraph: React.FC<EvidenceNetworkGraphProps> = ({
  borrowerName,
  lenderName,
  transactionId,
  amount,
  evidenceClass,
  hashDigest
}) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      backgroundColor: '#FFFFFF',
      border: '1px solid var(--cr-border-subtle)',
      borderRadius: 8,
      padding: '1.15rem 1.25rem',
      boxShadow: 'var(--cr-card-shadow)'
    }}>
      <div style={{
        fontFamily: 'var(--cr-font-mono)',
        fontSize: '0.68rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--cr-text-secondary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <span>EVIDENCE RELATIONSHIP & VERIFICATION GRAPH</span>
        <span style={{ fontSize: '0.62rem', color: '#000000', fontWeight: 800 }}>DETERMINISTIC LINKAGE</span>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '0.75rem',
        alignItems: 'center',
        position: 'relative',
        padding: '0.5rem 0'
      }}>
        {/* Node 1: Borrower */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          backgroundColor: '#FFFFFF',
          border: '1px solid #000000',
          padding: '0.6rem 0.5rem',
          borderRadius: 4
        }}>
          <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: '#000000', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4 }}>
            <User size={13} />
          </div>
          <span style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>BORROWER</span>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#000000' }}>{borrowerName}</span>
        </div>

        {/* Arrow connector */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 700 }}>{amount}</div>
          <div style={{ height: 2, width: '100%', backgroundColor: '#000000', margin: '4px 0' }} />
          <div style={{ fontSize: '0.6rem', color: 'var(--cr-text-tertiary)' }}>INFORMAL LOAN</div>
        </div>

        {/* Node 2: Lender */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          backgroundColor: '#FFFFFF',
          border: '1px solid #000000',
          padding: '0.6rem 0.5rem',
          borderRadius: 4
        }}>
          <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: '#000000', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4 }}>
            <Building2 size={13} />
          </div>
          <span style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>LENDER</span>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#000000' }}>{lenderName}</span>
        </div>

        {/* Connector */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ height: 2, width: '100%', backgroundColor: '#000000', margin: '4px 0' }} />
          <div style={{ fontSize: '0.6rem', color: 'var(--cr-text-tertiary)', fontFamily: 'var(--cr-font-mono)' }}>{transactionId}</div>
        </div>

        {/* Node 3: Evidence Hash */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          backgroundColor: '#000000',
          color: '#FFFFFF',
          border: '1px solid #000000',
          padding: '0.6rem 0.5rem',
          borderRadius: 4
        }}>
          <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: '#FFFFFF', color: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4 }}>
            <ShieldCheck size={13} />
          </div>
          <span style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: '#A3A3A3' }}>EVIDENCE VAULT</span>
          <span style={{ fontSize: '0.72rem', fontWeight: 700 }}>{evidenceClass}</span>
          <span style={{ fontSize: '0.58rem', fontFamily: 'var(--cr-font-mono)', color: '#CCCCCC', marginTop: 2 }}>
            SHA: {hashDigest.substring(0, 10)}...
          </span>
        </div>
      </div>
    </div>
  );
};

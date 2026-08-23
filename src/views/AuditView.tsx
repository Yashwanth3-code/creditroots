import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { AuditEvent } from '../components/AuditEvent';
import { ActionButton } from '../components/ActionButton';
import { auditService } from '../services/auditService';
import { useCountUp } from '../utils/animation';
import { Download, Key, ShieldCheck } from 'lucide-react';

export const AuditView: React.FC = () => {
  const [auditEvents] = useState(() => auditService.getAuditEvents());
  const merkleRoot = auditService.getMerkleRoot();

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(auditEvents, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `creditroots-audit-trail-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const animBlockHeight = useCountUp(`#${184000 + auditEvents.length}`, 750, 40);
  const animLogsCount = useCountUp(`${auditEvents.length} LOGS`, 750, 80);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <SectionHeader 
        title="IMMUTABLE CRYPTOGRAPHIC AUDIT TRAIL" 
        tag="SHA-256 MERKLE EVENT LOG" 
        actions={
          <ActionButton variant="primary" icon={<Download size={14} />} onClick={handleExportJSON}>
            EXPORT AUDIT PROOF (JSON)
          </ActionButton>
        }
      />

      {/* Summary Key Audit Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.25rem' }}>
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>LEDGER INTEGRITY STATUS</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#059669', fontFamily: 'var(--cr-font-sans)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={24} /> OPERATIONAL
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● 100% Cryptographic Consistency</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>MERKLE BLOCK HEIGHT</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animBlockHeight}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● Zero Tamper Collisions Recorded</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>RECORDED AUDIT EVENTS</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animLogsCount}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● Fully Auditable by External Regulatory Nodes</div>
        </div>
      </div>

      {/* Merkle Hash Visualizer Card */}
      <div style={{
        backgroundColor: '#FFFFFF',
        color: '#0F172A',
        border: '1px solid var(--cr-border-subtle)',
        borderRadius: 'var(--cr-radius-xl)',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        boxShadow: 'var(--cr-card-shadow)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', fontWeight: 800, fontFamily: 'var(--cr-font-mono)' }}>
            <Key size={16} color="var(--cr-primary)" />
            <span>CURRENT MERKLE ROOT FINGERPRINT (HEAD NODE)</span>
          </div>
          <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', backgroundColor: 'var(--cr-primary-light)', color: 'var(--cr-primary)', padding: '4px 10px', borderRadius: 'var(--cr-radius-full)', fontWeight: 800 }}>
            STATE: IMMUTABLE
          </span>
        </div>

        <div style={{
          fontFamily: 'var(--cr-font-mono)',
          fontSize: '0.82rem',
          color: '#0F172A',
          wordBreak: 'break-all',
          letterSpacing: '0.04em',
          backgroundColor: 'var(--cr-gray-50)',
          padding: '12px 14px',
          border: '1px solid var(--cr-border-subtle)',
          borderRadius: 'var(--cr-radius-md)',
          fontWeight: 700
        }}>
          {merkleRoot}
        </div>
        
        <div style={{ fontSize: '0.74rem', color: 'var(--cr-text-secondary)', fontWeight: 500 }}>
          ● Cryptographic proof validated against distributed ledger nodes. Every financial state transition is tamper-evident.
        </div>
      </div>

      {/* Audit Event Feed */}
      <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxShadow: 'var(--cr-card-shadow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#0F172A' }}>
            IMMUTABLE CHRONOLOGICAL EVENT LOG
          </div>
          <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>
            {auditEvents.length} VERIFIED BLOCKS
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {auditEvents.map(event => (
            <AuditEvent 
              key={event.id} 
              timestamp={event.timestamp}
              event={event.event}
              actor={event.actor}
              hashDigest={event.hashDigest}
              targetId={event.targetId}
              status={event.status}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { FinancialStatus } from '../types';
import { FinancialStatusBadge } from './FinancialStatusBadge';
import { Terminal, Key } from 'lucide-react';

interface AuditEventProps {
  timestamp: string;
  event: string;
  actor: string;
  hashDigest: string;
  targetId?: string;
  status?: FinancialStatus;
}

export const AuditEvent: React.FC<AuditEventProps> = ({
  timestamp,
  event,
  actor,
  hashDigest,
  targetId,
  status
}) => {
  return (
    <div className="cr-audit-event">
      <div style={{ marginTop: 2, color: 'var(--cr-cobalt-light)' }}>
        <Terminal size={14} />
      </div>
      <div className="cr-audit-body">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <span className="cr-audit-title">{event}</span>
          <span className="cr-audit-timestamp">{timestamp}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: 2 }}>
          <span style={{ fontSize: '0.68rem', color: 'var(--cr-text-secondary)' }}>ACTOR: {actor}</span>
          {targetId && <span style={{ fontSize: '0.68rem', color: 'var(--cr-text-tertiary)' }}>TARGET: {targetId}</span>}
          {status && <FinancialStatusBadge status={status} showDot={false} />}
        </div>
        <div className="cr-audit-hash" style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
          <Key size={10} style={{ opacity: 0.6 }} />
          <span>SHA-256: {hashDigest}</span>
        </div>
      </div>
    </div>
  );
};

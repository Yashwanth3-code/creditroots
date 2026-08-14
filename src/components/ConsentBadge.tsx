import React from 'react';
import { ConsentState } from '../types';
import { ShieldCheck, ShieldAlert, Clock, Key } from 'lucide-react';

interface ConsentBadgeProps {
  state: ConsentState;
  tokenId?: string;
}

export const ConsentBadge: React.FC<ConsentBadgeProps> = ({ state, tokenId }) => {
  const getIcon = () => {
    switch (state) {
      case 'ACTIVE':
        return <ShieldCheck size={11} />;
      case 'PENDING_APPROVAL':
        return <Clock size={11} />;
      case 'REVOKED':
      case 'EXPIRED':
        return <ShieldAlert size={11} />;
    }
  };

  return (
    <span className={`cr-consent-badge ${state}`} title={`Consent Token Status: ${state} ${tokenId ? `[${tokenId}]` : ''}`}>
      {getIcon()}
      <span>CONSENT: {state.replace(/_/g, ' ')}</span>
      {tokenId && (
        <span style={{ fontFamily: 'var(--cr-font-mono)', opacity: 0.8, display: 'inline-flex', alignItems: 'center', gap: 2 }}>
          <Key size={9} />
          {tokenId}
        </span>
      )}
    </span>
  );
};

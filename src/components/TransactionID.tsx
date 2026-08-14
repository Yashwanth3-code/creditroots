import React, { useState } from 'react';
import { Copy, Check, Hash } from 'lucide-react';

interface TransactionIDProps {
  id: string;
  onSelect?: (id: string) => void;
  showIcon?: boolean;
}

export const TransactionID: React.FC<TransactionIDProps> = ({ id, onSelect, showIcon = true }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <span 
      className="cr-tx-id" 
      onClick={() => onSelect && onSelect(id)}
      title="Click to inspect transaction audit trail"
    >
      {showIcon && <Hash size={11} style={{ opacity: 0.7 }} />}
      <span>{id}</span>
      <button 
        onClick={handleCopy}
        style={{
          background: 'none',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          padding: 0,
          display: 'flex',
          alignItems: 'center'
        }}
        title="Copy transaction ID"
      >
        {copied ? <Check size={11} color="var(--cr-emerald-light)" /> : <Copy size={10} style={{ opacity: 0.6 }} />}
      </button>
    </span>
  );
};

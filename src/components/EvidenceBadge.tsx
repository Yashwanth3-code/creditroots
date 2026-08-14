import React from 'react';
import { EvidenceClass } from '../types';
import { FileText, Receipt, Landmark, CreditCard, Scroll, ShieldCheck } from 'lucide-react';

interface EvidenceBadgeProps {
  evidenceClass: EvidenceClass;
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({ evidenceClass }) => {
  const getIcon = () => {
    switch (evidenceClass) {
      case 'BANK_STATEMENT':
        return <Landmark size={11} />;
      case 'UPI_LEDGER':
        return <CreditCard size={11} />;
      case 'GST_RETURN':
        return <Receipt size={11} />;
      case 'INFORMAL_MEMO':
        return <FileText size={11} />;
      case 'UTILITY_RECEIPT':
        return <Scroll size={11} />;
      default:
        return <ShieldCheck size={11} />;
    }
  };

  const label = evidenceClass.replace(/_/g, ' ');

  return (
    <span className="cr-evidence-badge" title={`Evidence Class: ${label}`}>
      {getIcon()}
      <span>{label}</span>
    </span>
  );
};

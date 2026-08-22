import React from 'react';
import { FinancialStatus } from '../types';
import { CheckCircle2, Hourglass, Activity, AlertCircle, AlertTriangle } from 'lucide-react';

interface FinancialStatusBadgeProps {
  status: FinancialStatus | string;
  showDot?: boolean;
  size?: 'sm' | 'md';
}

export const FinancialStatusBadge: React.FC<FinancialStatusBadgeProps> = ({ status, showDot = true, size = 'sm' }) => {
  const getIcon = () => {
    switch (status) {
      case 'CERTIFIED':
      case 'VERIFIED':
      case 'VERIFIED_ACTIVE':
        return <CheckCircle2 size={size === 'md' ? 13 : 11} />;
      case 'PENDING':
      case 'PENDING_CONFIRMATION':
        return <Hourglass size={size === 'md' ? 13 : 11} />;
      case 'IN_PROGRESS':
      case 'AGENT_ACTIVE':
        return <Activity size={size === 'md' ? 13 : 11} className="animate-spin" />;
      case 'UNDER_INVESTIGATION':
      case 'MORE_EVIDENCE_REQUIRED':
        return <AlertCircle size={size === 'md' ? 13 : 11} />;
      case 'DISPUTED':
      case 'CONFLICT_DETECTED':
      case 'ESCALATED':
      case 'HIGH_RISK':
        return <AlertTriangle size={size === 'md' ? 13 : 11} />;
      default:
        return null;
    }
  };

  const getLabel = () => {
    switch (status) {
      case 'CERTIFIED':
      case 'VERIFIED':
        return 'VERIFIED ACTIVE';
      case 'PENDING':
        return 'PENDING CONFIRMATION';
      case 'IN_PROGRESS':
        return 'AGENT ACTIVE';
      case 'UNDER_INVESTIGATION':
        return 'UNDER INVESTIGATION';
      case 'MORE_EVIDENCE_REQUIRED':
        return 'MORE EVIDENCE REQUIRED';
      case 'CONFLICT_DETECTED':
        return 'CONFLICT DETECTED';
      case 'DISPUTED':
        return 'DISPUTED';
      default:
        return String(status).replace(/_/g, ' ');
    }
  };

  return (
    <span 
      className={`cr-status-badge ${status}`} 
      title={`Status: ${getLabel()}`}
      style={{
        padding: size === 'md' ? '4px 12px' : '3px 9px',
        fontSize: size === 'md' ? '0.72rem' : '0.65rem'
      }}
    >
      {showDot && getIcon()}
      <span>{getLabel()}</span>
    </span>
  );
};


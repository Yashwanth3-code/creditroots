import React from 'react';
import { FinancialStatus } from '../types';

interface FinancialStatusBadgeProps {
  status: FinancialStatus;
  showDot?: boolean;
}

export const FinancialStatusBadge: React.FC<FinancialStatusBadgeProps> = ({ status, showDot = true }) => {
  const formattedStatus = status.replace(/_/g, ' ');

  return (
    <span className={`cr-status-badge ${status}`} title={`Verification status: ${formattedStatus}`}>
      {showDot && (
        <span 
          style={{
            width: 5,
            height: 5,
            borderRadius: '50%',
            backgroundColor: 'currentColor',
            display: 'inline-block'
          }} 
        />
      )}
      {formattedStatus}
    </span>
  );
};

import React from 'react';
import { RiskLevel } from '../types';
import { ShieldAlert, ShieldCheck, AlertTriangle, AlertCircle } from 'lucide-react';

interface RiskIndicatorProps {
  level: RiskLevel;
  score?: number;
}

export const RiskIndicator: React.FC<RiskIndicatorProps> = ({ level, score }) => {
  const getIcon = () => {
    switch (level) {
      case 'LOW':
        return <ShieldCheck size={11} />;
      case 'MEDIUM':
        return <AlertTriangle size={11} />;
      case 'HIGH':
        return <AlertCircle size={11} />;
      case 'CRITICAL':
        return <ShieldAlert size={11} />;
    }
  };

  return (
    <span className={`cr-risk-indicator ${level}`} title={`Risk Rating: ${level} ${score !== undefined ? `(Score: ${score})` : ''}`}>
      {getIcon()}
      <span>RISK: {level}</span>
      {score !== undefined && <span style={{ opacity: 0.8, fontFamily: 'var(--cr-font-mono)' }}>({score})</span>}
    </span>
  );
};

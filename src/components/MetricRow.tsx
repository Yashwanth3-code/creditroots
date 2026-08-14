import React from 'react';
import { MetricSummary } from '../types';
import { FinancialStatusBadge } from './FinancialStatusBadge';

interface MetricRowProps {
  metrics: MetricSummary[];
}

export const MetricRow: React.FC<MetricRowProps> = ({ metrics }) => {
  return (
    <div className="cr-metric-grid">
      {metrics.map((m, idx) => (
        <div key={idx} className="cr-metric-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="cr-metric-label">{m.label}</span>
            {m.status && <FinancialStatusBadge status={m.status} showDot={false} />}
          </div>
          <div className="cr-metric-value">{m.value}</div>
          {m.subtext && <div className="cr-metric-subtext">{m.subtext}</div>}
        </div>
      ))}
    </div>
  );
};

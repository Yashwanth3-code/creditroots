import React from 'react';
import { MetricSummary } from '../types';
import { FinancialStatusBadge } from './FinancialStatusBadge';
import { useCountUp } from '../utils/animation';

interface MetricRowProps {
  metrics: MetricSummary[];
}

const AnimatedMetricCard: React.FC<{ metric: MetricSummary; delay: number }> = ({ metric, delay }) => {
  const animatedValue = useCountUp(metric.value, 750, delay);

  return (
    <div className="cr-metric-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span className="cr-metric-label">{metric.label}</span>
        {metric.status && <FinancialStatusBadge status={metric.status} showDot={false} />}
      </div>
      <div className="cr-metric-value">{animatedValue}</div>
      {metric.subtext && <div className="cr-metric-subtext">{metric.subtext}</div>}
    </div>
  );
};

export const MetricRow: React.FC<MetricRowProps> = ({ metrics }) => {
  return (
    <div className="cr-metric-grid">
      {metrics.map((m, idx) => (
        <AnimatedMetricCard key={idx} metric={m} delay={idx * 60} />
      ))}
    </div>
  );
};

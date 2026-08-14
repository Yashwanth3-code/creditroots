import React from 'react';
import { FinancialStatus } from '../types';
import { FinancialStatusBadge } from './FinancialStatusBadge';

export interface TimelineItem {
  id: string;
  timestamp: string;
  title: string;
  subtitle?: string;
  status?: FinancialStatus;
  detail?: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="cr-timeline">
      {items.map(item => (
        <div key={item.id} className="cr-timeline-item">
          <div className="cr-timeline-node" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--cr-text-primary)' }}>
                {item.title}
              </span>
              <span style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.65rem', color: 'var(--cr-text-tertiary)' }}>
                {item.timestamp}
              </span>
            </div>
            {item.subtitle && (
              <span style={{ fontSize: '0.7rem', color: 'var(--cr-text-secondary)' }}>
                {item.subtitle}
              </span>
            )}
            {item.status && (
              <div style={{ marginTop: 4 }}>
                <FinancialStatusBadge status={item.status} />
              </div>
            )}
            {item.detail && (
              <div style={{ 
                fontFamily: 'var(--cr-font-mono)', 
                fontSize: '0.65rem', 
                color: 'var(--cr-text-tertiary)', 
                backgroundColor: 'var(--cr-navy-mid)', 
                padding: '4px 6px',
                borderRadius: 2,
                marginTop: 4 
              }}>
                {item.detail}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

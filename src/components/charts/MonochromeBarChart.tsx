import React, { useState } from 'react';
import { useEntranceProgress } from '../../utils/animation';

export interface BarDataPoint {
  label: string;
  value: number;
  secondaryValue?: number;
  highlight?: boolean;
}

interface MonochromeBarChartProps {
  title?: string;
  data: BarDataPoint[];
  height?: number;
  valueFormatter?: (val: number) => string;
}

export const MonochromeBarChart: React.FC<MonochromeBarChartProps> = ({
  title,
  data,
  height = 170,
  valueFormatter = (v) => `${v}`
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const animProgress = useEntranceProgress(750, 50);
  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', width: '100%' }}>
      {title && (
        <div style={{
          fontFamily: 'var(--cr-font-mono)',
          fontSize: '0.72rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--cr-text-secondary)'
        }}>
          {title}
        </div>
      )}

      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: '0.85rem',
        height: height,
        paddingBottom: '1.75rem',
        borderBottom: '1px solid #E2E8F0',
        position: 'relative'
      }}>
        {data.map((item, idx) => {
          // Staggered animation: slight delay per bar
          const itemProgress = Math.min(Math.max((animProgress - idx * 0.05) / (1 - idx * 0.05 || 1), 0), 1);
          const barHeightPercent = (item.value / maxValue) * 100 * itemProgress;
          const isHovered = hoveredIdx === idx;
          const currentDisplayVal = Math.round(item.value * itemProgress);

          return (
            <div 
              key={idx} 
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                height: '100%',
                justifyContent: 'flex-end',
                gap: '0.35rem',
                position: 'relative',
                cursor: 'pointer'
              }}
            >
              {/* Numeric value readout above bar */}
              <span style={{
                fontFamily: 'var(--cr-font-mono)',
                fontSize: '0.64rem',
                fontWeight: item.highlight || isHovered ? 800 : 600,
                color: isHovered ? 'var(--cr-primary)' : item.highlight ? '#0F172A' : 'var(--cr-text-secondary)',
                whiteSpace: 'nowrap',
                opacity: itemProgress > 0.1 ? 1 : 0,
                transform: `translateY(${(1 - itemProgress) * 10}px)`,
                transition: 'opacity 0.2s ease, transform 0.2s ease'
              }}>
                {valueFormatter(currentDisplayVal)}
              </span>

              {/* Bar Fill Container */}
              <div 
                style={{
                  width: '100%',
                  maxWidth: '42px',
                  height: `${Math.max(barHeightPercent, 3)}%`,
                  backgroundColor: isHovered 
                    ? 'var(--cr-primary)' 
                    : item.highlight 
                      ? '#0F172A' 
                      : '#CBD5E1',
                  border: isHovered 
                    ? '1.5px solid var(--cr-primary)' 
                    : item.highlight 
                      ? '1.5px solid #0F172A' 
                      : '1px solid #94A3B8',
                  borderRadius: '6px 6px 0 0',
                  boxShadow: isHovered ? '0 4px 12px rgba(13, 93, 243, 0.3)' : 'none',
                  transition: 'background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease'
                }} 
              />

              {/* X-axis Label below bar */}
              <span style={{
                position: 'absolute',
                bottom: '-1.5rem',
                fontSize: '0.68rem',
                fontFamily: 'var(--cr-font-mono)',
                color: isHovered ? 'var(--cr-primary)' : 'var(--cr-text-secondary)',
                fontWeight: item.highlight || isHovered ? 800 : 600,
                whiteSpace: 'nowrap',
                transition: 'color 0.15s ease'
              }}>
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

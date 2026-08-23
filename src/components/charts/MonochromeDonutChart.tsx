import React, { useState } from 'react';
import { useEntranceProgress, useCountUp } from '../../utils/animation';

export interface DonutSegment {
  label: string;
  value: number;
  pattern?: 'solid-black' | 'dark-gray' | 'mid-gray' | 'light-gray' | 'striped';
}

interface MonochromeDonutChartProps {
  title?: string;
  data: DonutSegment[];
  size?: number;
  centerLabel?: string;
  centerValue?: string;
}

export const MonochromeDonutChart: React.FC<MonochromeDonutChartProps> = ({
  title,
  data,
  size = 180,
  centerLabel,
  centerValue
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const animProgress = useEntranceProgress(800, 60);
  const animatedCenterValue = useCountUp(centerValue || '', 750, 80);

  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Modern institutional palette (Navy, Primary Royal Blue, Slate, Soft Gray)
  const getFill = (index: number, pattern?: string) => {
    if (pattern === 'striped') return 'url(#stripes)';
    const palette = ['#0F172A', '#0D5DF3', '#64748B', '#94A3B8', '#CBD5E1'];
    return palette[index % palette.length];
  };

  let cumulativeAngle = 0;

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

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            <defs>
              <pattern id="stripes" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#0D5DF3" strokeWidth="2.5" />
                <line x1="3" y1="0" x2="3" y2="6" stroke="#FFFFFF" strokeWidth="2.5" />
              </pattern>
            </defs>

            {/* Base circle track */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#F1F5F9"
              strokeWidth={strokeWidth}
            />

            {data.map((item, index) => {
              if (item.value === 0) return null;
              const segmentLength = (item.value / total) * circumference * animProgress;
              const strokeDasharray = `${segmentLength} ${circumference}`;
              const strokeDashoffset = -cumulativeAngle * animProgress;
              cumulativeAngle += (item.value / total) * circumference;

              const isHovered = hoveredIdx === index;

              return (
                <circle
                  key={index}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={getFill(index, item.pattern)}
                  strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                  style={{
                    cursor: 'pointer',
                    transition: 'stroke-width 0.2s ease, opacity 0.2s ease',
                    opacity: hoveredIdx !== null && !isHovered ? 0.6 : 1
                  }}
                  onMouseEnter={() => setHoveredIdx(index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              );
            })}
          </svg>

          {(centerLabel || centerValue) && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              pointerEvents: 'none'
            }}>
              {centerValue && (
                <span style={{ fontFamily: 'var(--cr-font-sans)', fontSize: '1.25rem', fontWeight: 900, color: '#0F172A', lineHeight: 1.1 }}>
                  {animatedCenterValue}
                </span>
              )}
              {centerLabel && (
                <span style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', textTransform: 'uppercase', fontWeight: 700, marginTop: 2 }}>
                  {centerLabel}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1, minWidth: '150px' }}>
          {data.map((item, index) => {
            const percentage = Math.round((item.value / total) * 100) || 0;
            const isHovered = hoveredIdx === index;

            return (
              <div 
                key={index} 
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  fontSize: '0.74rem',
                  padding: '3px 6px',
                  borderRadius: 6,
                  backgroundColor: isHovered ? 'var(--cr-primary-light)' : 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    backgroundColor: item.pattern === 'striped' ? undefined : getFill(index),
                    background: item.pattern === 'striped' ? 'repeating-linear-gradient(45deg, #0D5DF3, #0D5DF3 2px, #fff 2px, #fff 4px)' : undefined,
                    border: '1px solid rgba(0,0,0,0.15)'
                  }} />
                  <span style={{ color: isHovered ? 'var(--cr-primary)' : 'var(--cr-text-secondary)', fontWeight: isHovered ? 700 : 500 }}>
                    {item.label}
                  </span>
                </div>
                <span style={{ fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: isHovered ? 'var(--cr-primary)' : '#0F172A' }}>
                  {percentage}% ({item.value})
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

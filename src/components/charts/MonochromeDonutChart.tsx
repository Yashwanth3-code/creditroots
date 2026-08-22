import React from 'react';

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
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Monochrome fills
  const getFill = (index: number, pattern?: string) => {
    if (pattern === 'striped') return 'url(#stripes)';
    const palette = ['#000000', '#444444', '#888888', '#CCCCCC', '#E5E5E7'];
    return palette[index % palette.length];
  };

  let cumulativeAngle = 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
      {title && (
        <div style={{
          fontFamily: 'var(--cr-font-mono)',
          fontSize: '0.68rem',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--cr-text-secondary)'
        }}>
          {title}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            <defs>
              <pattern id="stripes" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#000000" strokeWidth="2.5" />
                <line x1="3" y1="0" x2="3" y2="6" stroke="#FFFFFF" strokeWidth="2.5" />
              </pattern>
            </defs>

            {/* Base circle background */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#E5E5E7"
              strokeWidth={strokeWidth}
            />

            {data.map((item, index) => {
              if (item.value === 0) return null;
              const strokeDasharray = `${(item.value / total) * circumference} ${circumference}`;
              const strokeDashoffset = -cumulativeAngle;
              cumulativeAngle += (item.value / total) * circumference;

              return (
                <circle
                  key={index}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={getFill(index, item.pattern)}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                  style={{ transition: 'all 0.3s ease' }}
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
                <span style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '1.05rem', fontWeight: 800, color: '#000000' }}>
                  {centerValue}
                </span>
              )}
              {centerLabel && (
                <span style={{ fontSize: '0.6rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', textTransform: 'uppercase' }}>
                  {centerLabel}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1, minWidth: '130px' }}>
          {data.map((item, index) => {
            const percentage = Math.round((item.value / total) * 100) || 0;
            return (
              <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    backgroundColor: item.pattern === 'striped' ? undefined : getFill(index),
                    background: item.pattern === 'striped' ? 'repeating-linear-gradient(45deg, #000, #000 2px, #fff 2px, #fff 4px)' : undefined,
                    border: '1px solid #000000'
                  }} />
                  <span style={{ color: 'var(--cr-text-secondary)', fontWeight: 500 }}>{item.label}</span>
                </div>
                <span style={{ fontFamily: 'var(--cr-font-mono)', fontWeight: 700, color: '#000000' }}>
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

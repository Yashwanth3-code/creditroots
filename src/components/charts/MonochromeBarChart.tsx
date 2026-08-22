import React from 'react';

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
  height = 160,
  valueFormatter = (v) => `${v}`
}) => {
  const maxValue = Math.max(...data.map(d => d.value), 1);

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

      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: '0.75rem',
        height: height,
        paddingBottom: '1.5rem',
        borderBottom: '1px solid #CBD5E1',
        position: 'relative'
      }}>
        {data.map((item, idx) => {
          const barHeightPercent = (item.value / maxValue) * 100;
          return (
            <div key={idx} style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              height: '100%',
              justifyContent: 'flex-end',
              gap: '0.35rem',
              position: 'relative'
            }}>
              {/* Numeric value readout above bar */}
              <span style={{
                fontFamily: 'var(--cr-font-mono)',
                fontSize: '0.62rem',
                fontWeight: 700,
                color: item.highlight ? '#000000' : 'var(--cr-text-secondary)',
                whiteSpace: 'nowrap'
              }}>
                {valueFormatter(item.value)}
              </span>

              {/* Bar Fill */}
              <div style={{
                width: '100%',
                maxWidth: '36px',
                height: `${Math.max(barHeightPercent, 4)}%`,
                backgroundColor: item.highlight ? '#000000' : '#CBD5E1',
                border: '1px solid #000000',
                borderRadius: '4px 4px 0 0',
                transition: 'height 0.3s ease'
              }} />

              {/* X-axis Label below bar */}
              <span style={{
                position: 'absolute',
                bottom: '-1.4rem',
                fontSize: '0.65rem',
                fontFamily: 'var(--cr-font-mono)',
                color: 'var(--cr-text-secondary)',
                fontWeight: item.highlight ? 700 : 500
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

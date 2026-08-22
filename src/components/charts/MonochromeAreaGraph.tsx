import React from 'react';

export interface GraphPoint {
  label: string;
  value: number;
}

interface MonochromeAreaGraphProps {
  title?: string;
  data: GraphPoint[];
  height?: number;
  valuePrefix?: string;
}

export const MonochromeAreaGraph: React.FC<MonochromeAreaGraphProps> = ({
  title,
  data,
  height = 140,
  valuePrefix = ''
}) => {
  if (!data || data.length === 0) return null;

  const width = 500;
  const padding = 20;
  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;

  const values = data.map(d => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values, minVal + 1);

  // Compute points
  const points = data.map((d, index) => {
    const x = padding + (index / (data.length - 1)) * graphWidth;
    const y = height - padding - ((d.value - minVal) / (maxVal - minVal)) * graphHeight;
    return { x, y, label: d.label, value: d.value };
  });

  const pathD = points.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '');
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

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

      <div style={{ width: '100%', position: 'relative' }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
          <defs>
            <linearGradient id="monoAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Area Fill */}
          <path d={areaD} fill="url(#monoAreaGrad)" />

          {/* Main Stroke Path */}
          <path d={pathD} fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Point Nodes */}
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="4" fill="#000000" stroke="#FFFFFF" strokeWidth="2" />
            </g>
          ))}
        </svg>

        {/* Labels under graph */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.35rem', padding: '0 0.25rem' }}>
          {data.map((d, i) => (
            <div key={i} style={{ textAlign: 'center', fontFamily: 'var(--cr-font-mono)', fontSize: '0.62rem', color: 'var(--cr-text-secondary)' }}>
              <div>{d.label}</div>
              <div style={{ fontWeight: 700, color: '#000000' }}>{valuePrefix}{d.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useEntranceProgress } from '../../utils/animation';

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
  height = 160,
  valuePrefix = ''
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const animProgress = useEntranceProgress(800, 60);

  if (!data || data.length === 0) return null;

  const width = 500;
  const padding = 24;
  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;

  const values = data.map(d => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values, minVal + 1);

  // Compute points interpolated by animation progress
  const points = data.map((d, index) => {
    const x = padding + (index / (data.length - 1)) * graphWidth;
    const targetY = height - padding - ((d.value - minVal) / (maxVal - minVal)) * graphHeight;
    const baseY = height - padding;
    // Animate y rising from baseline to target value
    const currentY = baseY - (baseY - targetY) * animProgress;
    return { x, y: currentY, targetY, label: d.label, value: d.value };
  });

  const pathD = points.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '');
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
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

      <div style={{ width: '100%', position: 'relative' }}>
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          style={{ width: '100%', height: 'auto', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="monoAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0D5DF3" stopOpacity={0.2 * animProgress} />
              <stop offset="100%" stopColor="#0D5DF3" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#F1F5F9" strokeDasharray="3 3" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#F1F5F9" strokeDasharray="3 3" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#E2E8F0" strokeWidth="1.5" />

          {/* Area Fill */}
          <path d={areaD} fill="url(#monoAreaGrad)" />

          {/* Main Stroke Path */}
          <path 
            d={pathD} 
            fill="none" 
            stroke="var(--cr-primary)" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />

          {/* Point Nodes */}
          {points.map((p, i) => {
            const isHovered = hoveredIndex === i;
            return (
              <g 
                key={i} 
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <circle 
                  cx={p.x} 
                  cy={p.y} 
                  r={isHovered ? 6 : 4} 
                  fill={isHovered ? 'var(--cr-primary)' : '#0F172A'} 
                  stroke="#FFFFFF" 
                  strokeWidth={2}
                  style={{ transition: 'r 0.15s ease, fill 0.15s ease' }}
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Tooltip when hovered */}
        {hoveredIndex !== null && points[hoveredIndex] && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: `${(points[hoveredIndex].x / width) * 100}%`,
            transform: 'translate(-50%, -110%)',
            backgroundColor: '#0F172A',
            color: '#FFFFFF',
            borderRadius: 6,
            padding: '4px 8px',
            fontSize: '0.68rem',
            fontFamily: 'var(--cr-font-mono)',
            fontWeight: 800,
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            pointerEvents: 'none',
            zIndex: 10
          }}>
            <div>{points[hoveredIndex].label}</div>
            <div style={{ color: '#38BDF8' }}>{valuePrefix}{points[hoveredIndex].value.toLocaleString('en-IN')}</div>
          </div>
        )}

        {/* Labels under graph */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', padding: '0 0.25rem' }}>
          {data.map((d, i) => {
            const currentAnimatedVal = Math.round(d.value * animProgress);
            return (
              <div 
                key={i} 
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ 
                  textAlign: 'center', 
                  fontFamily: 'var(--cr-font-mono)', 
                  fontSize: '0.66rem', 
                  color: hoveredIndex === i ? 'var(--cr-primary)' : 'var(--cr-text-secondary)',
                  cursor: 'pointer',
                  transition: 'color 0.15s ease'
                }}
              >
                <div style={{ fontWeight: 600 }}>{d.label}</div>
                <div style={{ fontWeight: 800, color: hoveredIndex === i ? 'var(--cr-primary)' : '#0F172A' }}>
                  {valuePrefix}{currentAnimatedVal.toLocaleString('en-IN')}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

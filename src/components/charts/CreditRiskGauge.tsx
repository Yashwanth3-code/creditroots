import React from 'react';

interface CreditRiskGaugeProps {
  score: number; // 0 to 100
  label?: string;
  subtext?: string;
  size?: number;
}

export const CreditRiskGauge: React.FC<CreditRiskGaugeProps> = ({
  score,
  label = 'RISK SCORE',
  subtext,
  size = 140
}) => {
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const arcLength = Math.PI * radius; // Half circle arc
  const fillLength = (score / 100) * arcLength;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
      <div style={{ position: 'relative', width: size, height: size / 2 + 15 }}>
        <svg width={size} height={size / 2 + 15} viewBox={`0 0 ${size} ${size / 2 + 15}`}>
          {/* Background Arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Active Value Arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="#000000"
            strokeWidth={strokeWidth}
            strokeDasharray={`${fillLength} ${arcLength}`}
            strokeLinecap="round"
            style={{ transition: 'all 0.4s ease' }}
          />
        </svg>

        {/* Center Readout */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <span style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '1.25rem', fontWeight: 800, color: '#000000', lineHeight: 1 }}>
            {score}
          </span>
          <span style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {label}
          </span>
        </div>
      </div>

      {subtext && (
        <span style={{ fontSize: '0.65rem', color: 'var(--cr-text-tertiary)', textAlign: 'center', marginTop: 2 }}>
          {subtext}
        </span>
      )}
    </div>
  );
};

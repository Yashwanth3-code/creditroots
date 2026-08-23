import React from 'react';
import { useEntranceProgress, useCountUp } from '../../utils/animation';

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
  size = 150
}) => {
  const animProgress = useEntranceProgress(800, 60);
  const animatedScore = useCountUp(score, 750, 60);

  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const arcLength = Math.PI * radius; // Half circle arc
  const currentFillLength = (score / 100) * arcLength * animProgress;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
      <div style={{ position: 'relative', width: size, height: size / 2 + 18 }}>
        <svg width={size} height={size / 2 + 18} viewBox={`0 0 ${size} ${size / 2 + 18}`}>
          {/* Background Track Arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Active Value Arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="var(--cr-primary)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${currentFillLength} ${arcLength}`}
            strokeLinecap="round"
          />
        </svg>

        {/* Center Readout */}
        <div style={{
          position: 'absolute',
          bottom: 2,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <span style={{ fontFamily: 'var(--cr-font-sans)', fontSize: '1.45rem', fontWeight: 900, color: '#0F172A', lineHeight: 1 }}>
            {animatedScore}%
          </span>
          <span style={{ fontSize: '0.64rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700, marginTop: 3 }}>
            {label}
          </span>
        </div>
      </div>

      {subtext && (
        <span style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', textAlign: 'center', marginTop: 4, fontWeight: 500 }}>
          {subtext}
        </span>
      )}
    </div>
  );
};

import React from 'react';
import { useEntranceProgress, useCountUp } from '../utils/animation';

interface ConfidenceIndicatorProps {
  score: number; // 0 to 100
  label?: string;
}

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({ score, label }) => {
  const animProgress = useEntranceProgress(750, 40);
  const animatedScore = useCountUp(`${score.toFixed(1)}%`, 750, 40);
  const currentWidth = Math.min(100, Math.max(0, score * animProgress));

  return (
    <div className="cr-confidence" title={`Verification Confidence: ${score.toFixed(1)}% ${label ? `(${label})` : ''}`}>
      <div className="cr-confidence-bar-bg" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100}>
        <div 
          className="cr-confidence-bar-fill" 
          style={{ width: `${currentWidth}%`, backgroundColor: 'var(--cr-primary)' }} 
        />
      </div>
      <span className="cr-confidence-text" style={{ color: '#0F172A', fontWeight: 800 }}>
        {animatedScore}
      </span>
    </div>
  );
};

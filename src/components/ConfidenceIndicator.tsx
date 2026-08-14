import React from 'react';

interface ConfidenceIndicatorProps {
  score: number; // 0 to 100
  label?: string;
}

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({ score, label }) => {
  const formattedScore = score.toFixed(1);
  const colorClass = score >= 85 ? 'var(--cr-emerald-light)' : score >= 65 ? 'var(--cr-amber-light)' : 'var(--cr-crimson-light)';

  return (
    <div className="cr-confidence" title={`Verification Confidence: ${formattedScore}% ${label ? `(${label})` : ''}`}>
      <div className="cr-confidence-bar-bg" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100}>
        <div 
          className="cr-confidence-bar-fill" 
          style={{ width: `${Math.min(100, Math.max(0, score))}%`, backgroundColor: colorClass }} 
        />
      </div>
      <span className="cr-confidence-text" style={{ color: colorClass }}>
        {formattedScore}%
      </span>
    </div>
  );
};

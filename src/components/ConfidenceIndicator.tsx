import React from 'react';

interface ConfidenceIndicatorProps {
  score: number; // 0 to 100
  label?: string;
}

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({ score, label }) => {
  const formattedScore = score.toFixed(1);

  return (
    <div className="cr-confidence" title={`Verification Confidence: ${formattedScore}% ${label ? `(${label})` : ''}`}>
      <div className="cr-confidence-bar-bg" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100}>
        <div 
          className="cr-confidence-bar-fill" 
          style={{ width: `${Math.min(100, Math.max(0, score))}%`, backgroundColor: '#000000' }} 
        />
      </div>
      <span className="cr-confidence-text" style={{ color: '#000000', fontWeight: 800 }}>
        {formattedScore}%
      </span>
    </div>
  );
};

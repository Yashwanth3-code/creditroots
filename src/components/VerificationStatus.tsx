import React from 'react';
import { VerificationPipelineStage } from '../types';

interface VerificationStatusProps {
  currentStage: VerificationPipelineStage;
}

const STAGES: { stage: VerificationPipelineStage; label: string }[] = [
  { stage: 'INGESTION', label: 'INGEST' },
  { stage: 'SIGNATURE_VERIFICATION', label: 'SIGNATURE' },
  { stage: 'CROSS_REFERENCE', label: 'CROSS-REF' },
  { stage: 'COUNTERPARTY_MATCH', label: 'COUNTERPARTY' },
  { stage: 'RISK_SCORING', label: 'RISK' },
  { stage: 'CERTIFICATION', label: 'CERTIFY' }
];

export const VerificationStatus: React.FC<VerificationStatusProps> = ({ currentStage }) => {
  const currentIndex = STAGES.findIndex(s => s.stage === currentStage);

  return (
    <div className="cr-verification-pipeline" title={`Pipeline Progress: ${currentStage}`}>
      {STAGES.map((s, idx) => {
        const isPassed = idx < currentIndex;
        const isActive = idx === currentIndex;
        const stateClass = isPassed ? 'passed' : isActive ? 'active' : '';

        return (
          <span key={s.stage} className={`cr-pipeline-step ${stateClass}`}>
            {isPassed ? '✓ ' : ''}{s.label}
          </span>
        );
      })}
    </div>
  );
};

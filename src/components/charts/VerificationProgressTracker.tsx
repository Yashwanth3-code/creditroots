import React from 'react';
import { CheckCircle2, Clock, ShieldCheck, FileCheck2, Database } from 'lucide-react';

export type PipelineStageKey = 'INGESTION' | 'EVIDENCE_MATCH' | 'CROSS_REFERENCE' | 'CERTIFICATION';

interface Step {
  key: PipelineStageKey;
  label: string;
  subtext: string;
  icon: React.ReactNode;
}

interface VerificationProgressTrackerProps {
  currentStage: PipelineStageKey | string;
  compact?: boolean;
}

export const VerificationProgressTracker: React.FC<VerificationProgressTrackerProps> = ({
  currentStage,
  compact = false
}) => {
  const steps: Step[] = [
    { key: 'INGESTION', label: 'EVIDENCE INGESTION', subtext: 'SHA-256 Digest', icon: <Database size={13} /> },
    { key: 'EVIDENCE_MATCH', label: 'DOCUMENT MATCHING', subtext: 'OCR & Ledger Audit', icon: <FileCheck2 size={13} /> },
    { key: 'CROSS_REFERENCE', label: 'COUNTERPARTY MATCH', subtext: 'Supplier / Lender Log', icon: <Clock size={13} /> },
    { key: 'CERTIFICATION', label: 'CRYPTOGRAPHIC CERT', subtext: 'Institutional Ledger', icon: <ShieldCheck size={13} /> }
  ];

  const getStageIndex = (stage: string) => {
    switch (stage) {
      case 'INGESTION': return 0;
      case 'EVIDENCE_MATCH':
      case 'IN_PROGRESS': return 1;
      case 'CROSS_REFERENCE':
      case 'COUNTERPARTY_MATCH': return 2;
      case 'CERTIFICATION':
      case 'VERIFIED':
      case 'CERTIFIED': return 3;
      default: return 1;
    }
  };

  const activeIndex = getStageIndex(currentStage);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        gap: '0.5rem',
        padding: compact ? '0.5rem 0' : '0.85rem 1rem',
        backgroundColor: compact ? 'transparent' : '#FAFAFB',
        border: compact ? 'none' : '1px solid #121212',
        borderRadius: 4
      }}>
        {steps.map((step, idx) => {
          const isPassed = idx < activeIndex;
          const isActive = idx === activeIndex;

          return (
            <React.Fragment key={step.key}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                flex: 1,
                opacity: idx > activeIndex ? 0.45 : 1
              }}>
                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: 4,
                  backgroundColor: isPassed || isActive ? '#000000' : '#E5E5E7',
                  color: isPassed || isActive ? '#FFFFFF' : '#444444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  border: '1px solid #000000',
                  flexShrink: 0
                }}>
                  {isPassed ? <CheckCircle2 size={15} /> : step.icon}
                </div>

                {!compact && (
                  <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <span style={{
                      fontSize: '0.68rem',
                      fontFamily: 'var(--cr-font-mono)',
                      fontWeight: isActive ? 800 : isPassed ? 700 : 500,
                      color: isActive ? '#000000' : 'var(--cr-text-primary)',
                      whiteSpace: 'nowrap',
                      textOverflow: 'ellipsis',
                      overflow: 'hidden'
                    }}>
                      {step.label}
                    </span>
                    <span style={{ fontSize: '0.62rem', color: 'var(--cr-text-tertiary)' }}>
                      {step.subtext}
                    </span>
                  </div>
                )}
              </div>

              {idx < steps.length - 1 && (
                <div style={{
                  height: 2,
                  flex: compact ? 1 : 0.5,
                  backgroundColor: idx < activeIndex ? '#000000' : '#D1D5DB',
                  margin: '0 4px'
                }} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

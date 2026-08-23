import React from 'react';
import { CheckCircle2, Clock, ShieldCheck, FileCheck2, Database } from 'lucide-react';
import { useEntranceProgress } from '../../utils/animation';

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
  const animProgress = useEntranceProgress(750, 40);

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
        padding: compact ? '0.5rem 0' : '1rem 1.25rem',
        backgroundColor: compact ? 'transparent' : 'var(--cr-gray-50)',
        border: compact ? 'none' : '1px solid var(--cr-border-subtle)',
        borderRadius: 'var(--cr-radius-lg)',
        overflow: 'hidden'
      }}>
        {steps.map((step, idx) => {
          const isPassed = idx < activeIndex;
          const isActive = idx === activeIndex;

          return (
            <React.Fragment key={step.key}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                flex: 1,
                opacity: idx > activeIndex ? 0.45 : 1,
                transition: 'opacity 0.3s ease'
              }}>
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  backgroundColor: isPassed ? '#059669' : isActive ? 'var(--cr-primary)' : '#E2E8F0',
                  color: isPassed || isActive ? '#FFFFFF' : '#64748B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  boxShadow: isActive ? '0 0 0 3px var(--cr-primary-light)' : 'none',
                  flexShrink: 0,
                  transition: 'all 0.25s ease'
                }}>
                  {isPassed ? <CheckCircle2 size={16} /> : step.icon}
                </div>

                {!compact && (
                  <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontFamily: 'var(--cr-font-mono)',
                      fontWeight: isActive ? 800 : isPassed ? 700 : 600,
                      color: isActive ? 'var(--cr-primary)' : isPassed ? '#059669' : 'var(--cr-text-secondary)',
                      whiteSpace: 'nowrap',
                      textOverflow: 'ellipsis',
                      overflow: 'hidden'
                    }}>
                      {step.label}
                    </span>
                    <span style={{ fontSize: '0.64rem', color: 'var(--cr-text-tertiary)' }}>
                      {step.subtext}
                    </span>
                  </div>
                )}
              </div>

              {idx < steps.length - 1 && (
                <div style={{
                  height: 3,
                  flex: compact ? 1 : 0.5,
                  backgroundColor: '#E2E8F0',
                  margin: '0 4px',
                  borderRadius: 2,
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: idx < activeIndex ? `${100 * animProgress}%` : '0%',
                    backgroundColor: 'var(--cr-primary)',
                    borderRadius: 2,
                    transition: 'width 0.4s ease'
                  }} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

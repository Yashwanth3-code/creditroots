import React, { useState } from 'react';
import { ActionButton } from '../components/ActionButton';
import { verificationAgentService } from '../services/verificationAgentService';
import { transactionService } from '../services/transactionService';
import { VerificationJob } from '../types/evidence';
import { useCountUp } from '../utils/animation';
import { 
  Cpu, 
  CheckCircle2, 
  Activity, 
  Play, 
  Sparkles, 
  ArrowLeft, 
  ShieldCheck, 
  Database, 
  QrCode, 
  Fingerprint, 
  Award,
  Layers,
  Terminal,
  Clock,
  ArrowRight
} from 'lucide-react';

export const VerificationView: React.FC = () => {
  const [jobs, setJobs] = useState<VerificationJob[]>(() => verificationAgentService.getJobs());
  const [activeJobId, setActiveJobId] = useState<string>(() => jobs[0]?.id || 'JOB-2026-8809');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedTxIdForJob, setSelectedTxIdForJob] = useState<string>('TX-920510');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [certificationSuccess, setCertificationSuccess] = useState<boolean>(false);

  const activeJob = jobs.find(j => j.id === activeJobId) || jobs[0];
  const allTransactions = transactionService.getTransactions();

  const handleStartVerification = async () => {
    if (!selectedTxIdForJob) return;
    setIsExecuting(true);
    setIsModalOpen(false);
    setCertificationSuccess(false);

    try {
      const newJob = await verificationAgentService.runVerificationJob(
        selectedTxIdForJob,
        (progressJob) => {
          setJobs(prev => {
            const idx = prev.findIndex(j => j.id === progressJob.id);
            if (idx === -1) return [progressJob, ...prev];
            const updated = [...prev];
            updated[idx] = { ...progressJob };
            return updated;
          });
          setActiveJobId(progressJob.id);
        }
      );
      setJobs(verificationAgentService.getJobs());
      setActiveJobId(newJob.id);
    } catch (err) {
      console.error('Failed to run verification job:', err);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleCertifyHistory = () => {
    if (!activeJob) return;
    transactionService.updateTransactionStatus(activeJob.transactionId, 'CERTIFIED', 'VERIFIED');
    setCertificationSuccess(true);
  };

  const caseIdDisplay = activeJob 
    ? `Case CR-${activeJob.transactionId.replace(/[^0-9]/g, '') || '10482'}` 
    : 'Case CR-10482';

  const rawConfidence = activeJob ? Math.round(activeJob.overallConfidenceScore) : 94;
  const animatedConfidence = useCountUp(`${rawConfidence}%`, 750, 40);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Back to Queue / Case Title matching Reference Image 3 */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.72rem',
            fontFamily: 'var(--cr-font-mono)',
            fontWeight: 800,
            color: 'var(--cr-text-secondary)',
            letterSpacing: '0.04em'
          }}>
            <ArrowLeft size={13} />
            <span>BACK TO VERIFICATION QUEUE</span>
          </div>

          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', margin: 0 }}>
            {caseIdDisplay}
          </h1>

          <p style={{ fontSize: '0.85rem', color: 'var(--cr-text-secondary)', margin: 0 }}>
            AI Agent actively analyzing transaction history and trust signals.
          </p>

          <div style={{ marginTop: 4 }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: 'var(--cr-primary-light)',
              color: 'var(--cr-primary)',
              border: '1px solid var(--cr-primary-border)',
              borderRadius: 'var(--cr-radius-full)',
              padding: '3px 12px',
              fontFamily: 'var(--cr-font-mono)',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.04em'
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--cr-primary)' }} className="animate-pulse" />
              <span>{isExecuting ? 'AGENT RUNNING...' : 'AGENT ACTIVE'}</span>
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ActionButton 
            variant="primary" 
            icon={isExecuting ? <Activity size={14} className="animate-spin" /> : <Play size={14} />}
            onClick={() => setIsModalOpen(true)}
            disabled={isExecuting}
          >
            {isExecuting ? 'AGENT EXECUTING...' : 'INITIATE AGENT VERIFICATION'}
          </ActionButton>
        </div>
      </div>

      {certificationSuccess && (
        <div style={{
          backgroundColor: '#E6F4EA',
          border: '1px solid #A7F3D0',
          borderRadius: 'var(--cr-radius-md)',
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: '0.82rem',
          color: '#059669',
          fontWeight: 700
        }}>
          <CheckCircle2 size={16} />
          <span>Case history successfully certified and committed to immutable ledger.</span>
        </div>
      )}

      {/* Main 2-Column Responsive Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
        gap: '1.5rem',
        alignItems: 'start'
      }}>
        {/* COLUMN 1: Cybernetic Neural Analysis Engine Console + Verification Signals + Certify Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* NEURAL ANALYSIS ENGINE TERMINAL (Exact match to Reference Image 3) */}
          <div style={{
            backgroundColor: 'var(--cr-neural-bg)',
            border: '1px solid var(--cr-neural-border)',
            borderRadius: 'var(--cr-radius-xl)',
            overflow: 'hidden',
            boxShadow: '0 8px 24px -4px rgba(11, 19, 43, 0.45)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Terminal Top Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1.25rem',
              borderBottom: '1px solid #1E293B',
              backgroundColor: '#0F172A'
            }}>
              <span style={{
                fontFamily: 'var(--cr-font-mono)',
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#94A3B8',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}>
                NEURAL ANALYSIS ENGINE
              </span>
              <Cpu size={16} color="#60A5FA" />
            </div>

            {/* Terminal Body with Center Sonar Radar & Debug Stream */}
            <div style={{
              position: 'relative',
              height: 280,
              padding: '1.25rem',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {/* Background Code Stream */}
              <div style={{
                position: 'absolute',
                top: 10,
                left: 14,
                right: 14,
                fontFamily: 'var(--cr-font-mono)',
                fontSize: '0.62rem',
                color: '#334155',
                lineHeight: 1.5,
                opacity: 0.7,
                userSelect: 'none',
                pointerEvents: 'none',
                whiteSpace: 'pre-wrap'
              }}>
                {`0x8F9B...3A21 -> MATCH_FOUND: true [confidence: 0.99]
Uplink to Trust DB: ESTABLISHED
Signal var_x9: normalized
Hash verify: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852
0x8F9B...3A21 -> MATCH_FOUND: true [confidence: 0.99]
Uplink to Trust DB: ESTABLISHED
Signal var_x9: normalized
Hash verify: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852`}
              </div>

              {/* Center Sonar Radar Rings & Brain Icon */}
              <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Sonar Radar Wave Rings */}
                <div style={{
                  position: 'absolute',
                  width: 170,
                  height: 170,
                  borderRadius: '50%',
                  border: '1.5px solid rgba(13, 93, 243, 0.3)',
                  boxShadow: '0 0 20px rgba(13, 93, 243, 0.15)'
                }} className="cr-sonar-ring" />

                <div style={{
                  position: 'absolute',
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  border: '1.5px solid rgba(13, 93, 243, 0.5)'
                }} />

                {/* Center Icon Box */}
                <div style={{
                  width: 68,
                  height: 68,
                  borderRadius: 16,
                  backgroundColor: 'var(--cr-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  boxShadow: '0 0 25px rgba(13, 93, 243, 0.65)',
                  zIndex: 20
                }}>
                  <Sparkles size={32} />
                </div>
              </div>
            </div>
          </div>

          {/* VERIFICATION SIGNALS CARD (Exact match to Reference Image 3) */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--cr-border-subtle)',
            borderRadius: 'var(--cr-radius-xl)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            boxShadow: 'var(--cr-card-shadow)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Layers size={18} color="var(--cr-primary)" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                Verification Signals
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {/* Signal 1: Dual Confirmation */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 0',
                borderBottom: '1px solid #F1F5F9'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: 'var(--cr-primary-light)',
                    color: 'var(--cr-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <ShieldCheck size={18} />
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>
                    Dual Confirmation
                  </span>
                </div>
                <span style={{
                  backgroundColor: '#E6F4EA',
                  color: '#059669',
                  border: '1px solid #A7F3D0',
                  borderRadius: 'var(--cr-radius-full)',
                  padding: '3px 10px',
                  fontFamily: 'var(--cr-font-mono)',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <CheckCircle2 size={11} />
                  <span>Checked</span>
                </span>
              </div>

              {/* Signal 2: Lender Trust Database */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 0',
                borderBottom: '1px solid #F1F5F9'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: 'var(--cr-primary-light)',
                    color: 'var(--cr-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Database size={18} />
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>
                    Lender Trust Database
                  </span>
                </div>
                <span style={{
                  backgroundColor: '#E6F4EA',
                  color: '#059669',
                  border: '1px solid #A7F3D0',
                  borderRadius: 'var(--cr-radius-full)',
                  padding: '3px 10px',
                  fontFamily: 'var(--cr-font-mono)',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <CheckCircle2 size={11} />
                  <span>Established</span>
                </span>
              </div>

              {/* Signal 3: Cash-flow/UPI Matching */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 0',
                borderBottom: '1px solid #F1F5F9'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: 'var(--cr-primary-light)',
                    color: 'var(--cr-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <QrCode size={18} />
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>
                    Cash-flow/UPI Matching
                  </span>
                </div>
                <span style={{
                  backgroundColor: '#E6F4EA',
                  color: '#059669',
                  border: '1px solid #A7F3D0',
                  borderRadius: 'var(--cr-radius-full)',
                  padding: '3px 10px',
                  fontFamily: 'var(--cr-font-mono)',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <CheckCircle2 size={11} />
                  <span>Matched</span>
                </span>
              </div>

              {/* Signal 4: Transaction Fingerprint */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 0'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: 'var(--cr-primary-light)',
                    color: 'var(--cr-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Fingerprint size={18} />
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>
                    Transaction Fingerprint
                  </span>
                </div>
                <span style={{
                  backgroundColor: '#E6F4EA',
                  color: '#059669',
                  border: '1px solid #A7F3D0',
                  borderRadius: 'var(--cr-radius-full)',
                  padding: '3px 10px',
                  fontFamily: 'var(--cr-font-mono)',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <CheckCircle2 size={11} />
                  <span>Verified</span>
                </span>
              </div>
            </div>
          </div>

          {/* EVIDENCE CONSISTENCY & CERTIFY HISTORY CTA (Exact match to Reference Image 3) */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--cr-border-subtle)',
            borderRadius: 'var(--cr-radius-xl)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            boxShadow: 'var(--cr-card-shadow)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{
                  fontSize: '0.68rem',
                  fontFamily: 'var(--cr-font-mono)',
                  fontWeight: 800,
                  color: 'var(--cr-text-tertiary)',
                  letterSpacing: '0.08em'
                }}>
                  EVIDENCE CONSISTENCY
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
                  <span style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0F172A', lineHeight: 1 }}>
                    {animatedConfidence}
                  </span>
                  <span style={{
                    backgroundColor: 'var(--cr-primary-light)',
                    color: 'var(--cr-primary)',
                    borderRadius: 'var(--cr-radius-sm)',
                    padding: '2px 8px',
                    fontSize: '0.68rem',
                    fontFamily: 'var(--cr-font-mono)',
                    fontWeight: 800
                  }}>
                    HIGH
                  </span>
                </div>
              </div>

              {/* Diamond SVG Ring Badge */}
              <div style={{ width: 56, height: 56, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                  <path d="M28 4 L52 28 L28 52 L4 28 Z" stroke="#E0E7FF" strokeWidth="3" fill="none" />
                  <path d="M28 4 L52 28" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <button
              onClick={handleCertifyHistory}
              style={{
                width: '100%',
                backgroundColor: 'var(--cr-primary)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 'var(--cr-radius-md)',
                padding: '12px 16px',
                fontWeight: 800,
                fontSize: '0.84rem',
                fontFamily: 'var(--cr-font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                cursor: 'pointer',
                boxShadow: 'var(--cr-btn-shadow)',
                transition: 'all 0.15s ease'
              }}
            >
              <Award size={18} />
              <span>Certify History</span>
            </button>
          </div>
        </div>

        {/* COLUMN 2: Tool Calls Stream, Decision Reasoning & Jobs Directory */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Agent Tools Execution Feed */}
          {activeJob && (
            <div style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--cr-border-subtle)',
              borderRadius: 'var(--cr-radius-xl)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              boxShadow: 'var(--cr-card-shadow)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', fontWeight: 800 }}>
                  <Terminal size={15} color="var(--cr-primary)" />
                  <span>EXECUTED AGENT TOOLS ({activeJob.toolCalls.length})</span>
                </div>
                <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>
                  Deterministic Underwriting Suite
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {activeJob.toolCalls.map((tl, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: 'var(--cr-gray-50)',
                      border: '1px solid var(--cr-border-subtle)',
                      borderRadius: 'var(--cr-radius-md)',
                      padding: '0.85rem 1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.74rem', fontWeight: 800, color: '#0F172A' }}>
                        {tl.toolName}
                      </span>
                      <span style={{
                        fontSize: '0.62rem',
                        fontFamily: 'var(--cr-font-mono)',
                        fontWeight: 800,
                        backgroundColor: tl.status === 'SUCCESS' ? '#E6F4EA' : '#FEF2F2',
                        color: tl.status === 'SUCCESS' ? '#059669' : '#DC2626',
                        padding: '1px 6px',
                        borderRadius: 4
                      }}>
                        {tl.status} ({tl.executionTimeMs}ms)
                      </span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', lineHeight: 1.4 }}>
                      {tl.outputResult}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Underwriting Job History Directory */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--cr-border-subtle)',
            borderRadius: 'var(--cr-radius-xl)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: 'var(--cr-card-shadow)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', fontWeight: 800 }}>
              <Clock size={15} color="var(--cr-primary)" />
              <span>UNDERWRITING VERIFICATION DIRECTORY</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {jobs.map(j => {
                const isSelected = j.id === activeJobId;
                return (
                  <div
                    key={j.id}
                    onClick={() => setActiveJobId(j.id)}
                    style={{
                      backgroundColor: isSelected ? 'var(--cr-primary-light)' : 'var(--cr-gray-50)',
                      border: isSelected ? '1.5px solid var(--cr-primary)' : '1px solid var(--cr-border-subtle)',
                      borderRadius: 'var(--cr-radius-md)',
                      padding: '0.85rem 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0F172A' }}>{j.title}</div>
                      <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>
                        {j.id} • Target: {j.transactionId}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 900, fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-primary)' }}>
                        {j.overallConfidenceScore.toFixed(0)}%
                      </span>
                      <ArrowRight size={14} color="var(--cr-text-tertiary)" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Initiate Agent Verification Job */}
      {isModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '1rem'
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--cr-radius-xl)',
            width: '100%',
            maxWidth: 520,
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                Initiate Agent Verification Job
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--cr-text-secondary)', marginTop: 4, margin: '4px 0 0 0' }}>
                Select an unverified transaction to trigger the 8-stage autonomous pipeline.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: '0.72rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: '#0F172A' }}>
                TARGET TRANSACTION
              </label>
              <select
                value={selectedTxIdForJob}
                onChange={(e) => setSelectedTxIdForJob(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 'var(--cr-radius-md)',
                  border: '1px solid var(--cr-border-subtle)',
                  fontFamily: 'var(--cr-font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  outline: 'none'
                }}
              >
                {allTransactions.map(tx => (
                  <option key={tx.id} value={tx.id}>
                    {tx.id} — {tx.borrowerName} (₹{tx.amount.toLocaleString('en-IN')}) [{tx.status}]
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button
                onClick={() => setIsModalOpen(false)}
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid var(--cr-border-subtle)',
                  padding: '8px 16px',
                  borderRadius: 'var(--cr-radius-md)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                CANCEL
              </button>
              <button
                onClick={handleStartVerification}
                style={{
                  backgroundColor: 'var(--cr-primary)',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '8px 18px',
                  borderRadius: 'var(--cr-radius-md)',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  fontFamily: 'var(--cr-font-mono)',
                  cursor: 'pointer',
                  boxShadow: 'var(--cr-btn-shadow)'
                }}
              >
                RUN AGENT VERIFICATION
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

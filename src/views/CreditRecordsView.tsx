import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { MonochromeAreaGraph } from '../components/charts/MonochromeAreaGraph';
import { ActionButton } from '../components/ActionButton';
import { useCountUp } from '../utils/animation';
import { FileCode2, Download, ShieldCheck, CheckCircle2, Award } from 'lucide-react';

export const CreditRecordsView: React.FC = () => {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const creditScoreTrend = [
    { label: 'Q1 2025', value: 680 },
    { label: 'Q2 2025', value: 710 },
    { label: 'Q3 2025', value: 735 },
    { label: 'Q4 2025', value: 750 },
    { label: 'Q1 2026', value: 785 }
  ];

  const scoreFactors = [
    { category: 'INFORMAL REPAYMENT PUNCTUALITY', weight: '40%', score: '98.5%', status: 'EXCELLENT' },
    { category: 'BANK STATEMENT CASH-FLOW STABILITY', weight: '30%', score: '92.0%', status: 'STRONG' },
    { category: 'COUNTERPARTY DUAL HANDSHAKE TRUST', weight: '20%', score: '99.2%', status: 'OPTIMAL' },
    { category: 'ALTERNATIVE EVIDENCE COVERAGE', weight: '10%', score: '88.4%', status: 'VALIDATED' }
  ];

  const passports = [
    {
      id: 'CP-2026-8801',
      borrowerName: 'Ravi Kumar (Ravi General Store)',
      issuedDate: '2026-02-15',
      score: 785,
      hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      coverage: '₹1,85,000 Verified History'
    },
    {
      id: 'CP-2026-8802',
      borrowerName: 'Priya Sharma (Sharma Textiles)',
      issuedDate: '2026-02-10',
      score: 812,
      hash: 'f2ca1bb6c7e907d06dafe4687e579fce76b37e4e93b7605022da52e6ccc26fd2',
      coverage: '₹3,40,000 Verified History'
    },
    {
      id: 'CP-2026-8803',
      borrowerName: 'Amit Patel (Apex Dairy Logistics)',
      issuedDate: '2026-01-28',
      score: 740,
      hash: '9f83c6051a147384594193d403664f3feed73a1e917d2994408c72f2b963d39e',
      coverage: '₹1,20,000 Verified History'
    }
  ];

  const animScore = useCountUp('785 SCORE', 750, 40);
  const animPassports = useCountUp('28 CERTIFICATES', 750, 80);
  const animSLA = useCountUp('90 DAYS', 750, 120);

  const handleDownload = (passportId: string) => {
    setDownloadSuccess(`Credit Passport certificate for ${passportId} generated & cryptographic signature verified.`);
    setTimeout(() => setDownloadSuccess(null), 4000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <SectionHeader 
        title="CERTIFIED CREDIT RECORDS & PASSPORT VAULT" 
        tag="TAMPER-EVIDENT CREDIT DIGEST" 
        actions={
          <ActionButton variant="primary" icon={<Download size={14} />} onClick={() => handleDownload('PORTFOLIO-ALL')}>
            EXPORT ALL PASSPORT CERTIFICATES
          </ActionButton>
        }
      />

      {downloadSuccess && (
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
          <span>{downloadSuccess}</span>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.25rem' }}>
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>COMPOSITE CREDIT INDEX</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animScore}</div>
          <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 700 }}>● Upward Trajectory (+105 Pts since Q1 2025)</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>ISSUED PASSPORTS</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animPassports}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● Cryptographically SHA-256 Validated</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>PASSPORT RENEWAL SLA</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animSLA}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● Automatic AA token refresh enabled</div>
        </div>
      </div>

      {/* 2-Column Analytics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
        {/* Card 1: Historical Trajectory */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', boxShadow: 'var(--cr-card-shadow)' }}>
          <MonochromeAreaGraph
            title="HISTORICAL CREDIT SCORE TRAJECTORY (COMPOSITE INDEX)"
            data={creditScoreTrend}
            valuePrefix=""
            height={180}
          />
        </div>

        {/* Card 2: Score Factor Breakdown */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--cr-text-secondary)', letterSpacing: '0.08em' }}>
            UNDERWRITING CREDIT SCORE WEIGHTINGS
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {scoreFactors.map((sf, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'var(--cr-gray-50)', padding: '0.85rem 1rem', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-md)' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0F172A' }}>{sf.category}</div>
                  <div style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>MODEL WEIGHT: {sf.weight}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.88rem', fontWeight: 800, color: '#0F172A' }}>{sf.score}</div>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: '#059669' }}>{sf.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certified Passports Directory */}
      <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxShadow: 'var(--cr-card-shadow)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={18} color="var(--cr-primary)" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Certified Credit Passport Directory
            </h3>
          </div>
          <span style={{ fontSize: '0.72rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-secondary)', fontWeight: 700 }}>
            {passports.length} ISSUED PASSES
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {passports.map(p => (
            <div
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'var(--cr-gray-50)',
                border: '1px solid var(--cr-border-subtle)',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--cr-radius-lg)',
                flexWrap: 'wrap',
                gap: '0.85rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: 'var(--cr-primary-light)',
                  color: 'var(--cr-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <FileCode2 size={22} />
                </div>

                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F172A' }}>{p.borrowerName}</div>
                  <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', marginTop: 2 }}>
                    ID: {p.id} • Issued: {p.issuedDate} • {p.coverage}
                  </div>
                  <div style={{ fontSize: '0.64rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-secondary)', marginTop: 2 }}>
                    SHA-256: {p.hash.substring(0, 28)}...
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>
                    {p.score}
                  </div>
                  <span style={{
                    backgroundColor: 'var(--cr-certified-dark-bg)',
                    color: 'var(--cr-certified-dark-text)',
                    borderRadius: 'var(--cr-radius-full)',
                    padding: '2px 8px',
                    fontSize: '0.62rem',
                    fontFamily: 'var(--cr-font-mono)',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 3
                  }}>
                    <ShieldCheck size={10} />
                    <span>Certified</span>
                  </span>
                </div>

                <button
                  onClick={() => handleDownload(p.id)}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--cr-border-subtle)',
                    borderRadius: 'var(--cr-radius-md)',
                    padding: '8px 14px',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    fontFamily: 'var(--cr-font-mono)',
                    color: 'var(--cr-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    cursor: 'pointer',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
                  }}
                >
                  <Download size={13} />
                  <span>EXPORT CERTIFICATE</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

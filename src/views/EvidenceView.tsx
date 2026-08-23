import React, { useState, useMemo } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ConfidenceIndicator } from '../components/ConfidenceIndicator';
import { ActionButton } from '../components/ActionButton';
import { MonochromeDonutChart } from '../components/charts/MonochromeDonutChart';
import { MonochromeBarChart } from '../components/charts/MonochromeBarChart';
import { DEMO_EVIDENCE_DOCS } from '../data/evidence';
import { useCountUp } from '../utils/animation';
import { Upload, Key, Search } from 'lucide-react';

export const EvidenceView: React.FC = () => {
  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<string>('ALL');

  const allDocs = DEMO_EVIDENCE_DOCS;

  // Distribution by Evidence Class
  const evidenceDistribution = useMemo(() => {
    const bankCount = allDocs.filter(d => d.evidenceClass === 'BANK_STATEMENT').length;
    const upiCount = allDocs.filter(d => d.evidenceClass === 'UPI_LEDGER').length;
    const memoCount = allDocs.filter(d => d.evidenceClass === 'INFORMAL_MEMO').length;
    const invoiceCount = allDocs.filter(d => d.evidenceClass === 'SUPPLIER_INVOICE' || d.evidenceClass === 'GST_RETURN').length;

    return [
      { label: 'BANK STATEMENTS (PDF)', value: bankCount, pattern: 'solid-black' as const },
      { label: 'UPI LEDGER EXPORTS', value: upiCount, pattern: 'dark-gray' as const },
      { label: 'INFORMAL LEDGER MEMOS', value: memoCount, pattern: 'light-gray' as const },
      { label: 'INVOICES & GST FILINGS', value: invoiceCount, pattern: 'striped' as const }
    ];
  }, [allDocs]);

  // Authenticity Scores for Bar Chart
  const authenticityScores = useMemo(() => {
    return allDocs.slice(0, 6).map((doc, idx) => ({
      label: doc.id,
      value: doc.ocrConfidence,
      highlight: idx === 0 || doc.ocrConfidence >= 95
    }));
  }, [allDocs]);

  const filteredDocs = useMemo(() => {
    return allDocs.filter(d => {
      if (selectedClass !== 'ALL' && d.evidenceClass !== selectedClass) return false;
      if (searchTerm) {
        const query = searchTerm.toLowerCase();
        const matchesName = d.fileName.toLowerCase().includes(query) || d.title.toLowerCase().includes(query);
        const matchesBorrower = d.borrowerName.toLowerCase().includes(query) || d.borrowerId.toLowerCase().includes(query);
        const matchesId = d.id.toLowerCase().includes(query);
        if (!matchesName && !matchesBorrower && !matchesId) return false;
      }
      return true;
    });
  }, [allDocs, searchTerm, selectedClass]);

  const avgAuthenticity = (allDocs.reduce((sum, d) => sum + d.ocrConfidence, 0) / allDocs.length).toFixed(1);
  const totalCoveredAmount = allDocs.reduce((sum, d) => sum + (d.extractedAmount || 0), 0);

  const animArtifactCount = useCountUp(`${allDocs.length} ARTIFACTS`, 750, 40);
  const animPassRate = useCountUp(`${avgAuthenticity}%`, 750, 80);
  const animCoveredAmount = useCountUp(`₹${totalCoveredAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`, 750, 120);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <SectionHeader 
        title="ALTERNATIVE CREDIT EVIDENCE VAULT" 
        tag="TAMPER-EVIDENT DOCUMENT REGISTRY" 
        actions={
          <ActionButton variant="primary" icon={<Upload size={14} />}>INGEST EVIDENCE FILE</ActionButton>
        }
      />

      {/* Summary KPI Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.25rem' }}>
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>INDEXED EVIDENCE FILES</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animArtifactCount}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● 100% Cryptographically Hash Signed</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>AUTHENTICITY PASS RATE</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#059669', fontFamily: 'var(--cr-font-sans)' }}>{animPassRate}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● OCR & Bank Reconciliation Validated</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>COVERED LOAN EXPOSURE</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>
            {animCoveredAmount}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● Cross-referenced against 5 Borrowers</div>
        </div>
      </div>

      {/* 2-Column Analytics Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '1.5rem'
      }}>
        {/* Card 1: Evidence Distribution Donut */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', boxShadow: 'var(--cr-card-shadow)' }}>
          <MonochromeDonutChart
            title="EVIDENCE TYPE BREAKDOWN"
            data={evidenceDistribution}
            centerValue={`${allDocs.length}`}
            centerLabel="DOCUMENTS"
          />
        </div>

        {/* Card 2: Authenticity Score Bar Chart */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', boxShadow: 'var(--cr-card-shadow)' }}>
          <MonochromeBarChart
            title="DOCUMENT AUTHENTICITY CONFIDENCE (%)"
            data={authenticityScores}
            valueFormatter={(v) => `${v}%`}
            height={180}
          />
        </div>
      </div>

      {/* Control Bar: Search & Filter */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--cr-border-subtle)',
        borderRadius: 'var(--cr-radius-xl)',
        padding: '0.85rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: 'var(--cr-card-shadow)',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: '280px', maxWidth: '100%' }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
            <input
              type="text"
              placeholder="Search file name, title, borrower ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                backgroundColor: 'var(--cr-gray-50)',
                border: '1px solid var(--cr-border-subtle)',
                borderRadius: 'var(--cr-radius-md)',
                padding: '8px 12px 8px 36px',
                color: 'var(--cr-text-primary)',
                fontSize: '0.8rem',
                outline: 'none'
              }}
            />
          </div>

          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            style={{
              backgroundColor: 'var(--cr-gray-50)',
              border: '1px solid var(--cr-border-subtle)',
              padding: '7px 12px',
              borderRadius: 'var(--cr-radius-md)',
              fontFamily: 'var(--cr-font-mono)',
              fontSize: '0.75rem',
              fontWeight: 700
            }}
          >
            <option value="ALL">All Document Classes</option>
            <option value="BANK_STATEMENT">Bank Statement</option>
            <option value="UPI_LEDGER">UPI Ledger</option>
            <option value="INFORMAL_MEMO">Informal Memo</option>
            <option value="SUPPLIER_INVOICE">Supplier Invoice</option>
          </select>
        </div>

        <div style={{ fontSize: '0.72rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-secondary)', fontWeight: 700 }}>
          SHOWING {filteredDocs.length} OF {allDocs.length} VAULT DOCUMENTS
        </div>
      </div>

      {/* Indexed Document Vault Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '1.25rem'
      }}>
        {filteredDocs.map(doc => {
          const isExpanded = expandedDocId === doc.id;

          return (
            <div
              key={doc.id}
              style={{
                padding: '1.25rem',
                backgroundColor: '#FFFFFF',
                border: isExpanded ? '2px solid var(--cr-primary)' : '1px solid var(--cr-border-subtle)',
                borderRadius: 'var(--cr-radius-xl)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                boxShadow: isExpanded ? 'var(--cr-card-shadow-hover)' : 'var(--cr-card-shadow)',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <EvidenceBadge evidenceClass={doc.evidenceClass} />
                <FinancialStatusBadge status={doc.status} showDot={false} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A' }}>{doc.title}</div>
                <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>
                  {doc.id} • {doc.fileName} ({doc.fileSize})
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--cr-text-secondary)', backgroundColor: 'var(--cr-gray-50)', padding: '8px 10px', borderRadius: 'var(--cr-radius-md)', border: '1px solid var(--cr-border-subtle)', lineHeight: 1.4 }}>
                {doc.summary}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.74rem' }}>
                <span style={{ color: 'var(--cr-text-tertiary)', fontWeight: 600 }}>Borrower: <strong style={{ color: '#0F172A' }}>{doc.borrowerName}</strong></span>
                {doc.extractedAmount && (
                  <span style={{ fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: '#0F172A' }}>
                    Extracted: ₹{doc.extractedAmount.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              <ConfidenceIndicator score={doc.ocrConfidence} label="OCR AUTHENTICITY" />

              <button
                onClick={() => setExpandedDocId(isExpanded ? null : doc.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 0, marginTop: 4 }}
              >
                <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-primary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Key size={12} /> CRYPTOGRAPHIC SHA-256 DIGEST
                </span>
                <span style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 700, color: 'var(--cr-text-secondary)' }}>
                  {isExpanded ? 'HIDE ▲' : 'VIEW DIGEST ▼'}
                </span>
              </button>

              {isExpanded && (
                <div style={{
                  fontSize: '0.68rem',
                  fontFamily: 'var(--cr-font-mono)',
                  wordBreak: 'break-all',
                  backgroundColor: 'var(--cr-gray-50)',
                  padding: '8px 10px',
                  border: '1px solid var(--cr-border-subtle)',
                  borderRadius: 'var(--cr-radius-md)',
                  color: '#0F172A',
                  fontWeight: 700
                }}>
                  {doc.sha256Digest}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

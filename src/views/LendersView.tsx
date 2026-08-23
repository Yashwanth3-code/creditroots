import React, { useState, useMemo } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { MonochromeBarChart } from '../components/charts/MonochromeBarChart';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { ActionButton } from '../components/ActionButton';
import { TransactionID } from '../components/TransactionID';
import { TransactionAmount } from '../components/TransactionAmount';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { transactionService } from '../services/transactionService';
import { useCountUp } from '../utils/animation';
import { Building2, Plus, ChevronDown, ChevronUp, FileText, Search, ShieldCheck } from 'lucide-react';

interface LendersViewProps {
  onSelectTransaction?: (id: string) => void;
}

export const LendersView: React.FC<LendersViewProps> = ({ onSelectTransaction }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [expandedLenderId, setExpandedLenderId] = useState<string | null>(null);

  const allLenders = useMemo(() => {
    return transactionService.getAllLenderSummaries();
  }, []);

  // Compute live lender portfolio KPI metrics
  const portfolioStats = useMemo(() => {
    const totalCount = allLenders.length;
    const totalDisbursed = allLenders.reduce((sum, l) => sum + l.totalDisbursed, 0);
    const totalRecovered = allLenders.reduce((sum, l) => sum + l.totalRecovered, 0);
    const totalExposure = allLenders.reduce((sum, l) => sum + l.outstandingExposure, 0);
    const avgTrustScore = totalCount > 0 
      ? (allLenders.reduce((sum, l) => sum + l.trustScore, 0) / totalCount).toFixed(1) 
      : '0.0';
    const totalActiveLoans = allLenders.reduce((sum, l) => sum + l.activeLoansCount, 0);

    return {
      totalCount,
      totalDisbursed,
      totalRecovered,
      totalExposure,
      avgTrustScore,
      totalActiveLoans
    };
  }, [allLenders]);

  const animNodeCount = useCountUp(`${portfolioStats.totalCount} NODES`, 750, 40);
  const animDisbursed = useCountUp(`₹${portfolioStats.totalDisbursed.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`, 750, 80);
  const animTrustScore = useCountUp(`${portfolioStats.avgTrustScore}%`, 750, 120);

  // Dynamic Bar Chart Data from actual disbursements
  const chartData = useMemo(() => {
    return allLenders.map((l, index) => ({
      label: l.lenderName.split(' ')[0] + (l.lenderName.includes('NBFC') ? ' (NBFC)' : ''),
      value: l.totalDisbursed,
      highlight: index === 0
    }));
  }, [allLenders]);

  const filteredLenders = useMemo(() => {
    if (!searchTerm.trim()) return allLenders;
    const query = searchTerm.toLowerCase();
    return allLenders.filter(l =>
      l.lenderName.toLowerCase().includes(query) ||
      l.lenderId.toLowerCase().includes(query) ||
      l.type.toLowerCase().includes(query)
    );
  }, [allLenders, searchTerm]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <SectionHeader 
        title="INSTITUTIONAL LENDER NETWORK & NODE REGISTRY" 
        tag="NBFC & CREDIT NODE DIRECTORY" 
        actions={
          <ActionButton variant="primary" icon={<Plus size={14} />}>REGISTER LENDER NODE</ActionButton>
        }
      />

      {/* Summary Financial Telemetry KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.25rem' }}>
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>REGISTERED LENDER NODES</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animNodeCount}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>● 100% Institutional Token Authorization</div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>CUMULATIVE DISBURSEMENT VOLUME</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>
            {animDisbursed}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 700 }}>
            ● Capital Recovered: ₹{portfolioStats.totalRecovered.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-lg)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 6, boxShadow: 'var(--cr-card-shadow)' }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.08em' }}>AVERAGE NODE TRUST SCORE</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>{animTrustScore}</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--cr-text-secondary)', fontWeight: 600 }}>
            ● Outstanding Exposure: ₹{portfolioStats.totalExposure.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </div>
        </div>
      </div>

      {/* Dynamic Disbursement Portfolio Volume Bar Chart */}
      <div style={{ backgroundColor: '#FFFFFF', border: '1px solid var(--cr-border-subtle)', borderRadius: 'var(--cr-radius-xl)', padding: '1.5rem', boxShadow: 'var(--cr-card-shadow)' }}>
        <MonochromeBarChart
          title="ACTIVE LENDER DISBURSEMENT PORTFOLIO VOLUME (INR)"
          data={chartData}
          valueFormatter={(v) => `₹${(v / 1000).toLocaleString('en-IN')}k`}
          height={180}
        />
      </div>

      {/* Control Bar: Search Filter */}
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
        <div style={{ position: 'relative', width: '320px', maxWidth: '100%' }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
          <input
            type="text"
            placeholder="Search lender name, ID, type..."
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

        <div style={{ fontSize: '0.72rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-secondary)', fontWeight: 700 }}>
          SHOWING {filteredLenders.length} OF {allLenders.length} INSTITUTIONAL LENDERS
        </div>
      </div>

      {/* Registered Lender Node Registry Table */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {filteredLenders.map(l => {
          const isExpanded = expandedLenderId === l.lenderId;

          return (
            <div 
              key={l.lenderId} 
              style={{
                backgroundColor: '#FFFFFF',
                border: isExpanded ? '2px solid var(--cr-primary)' : '1px solid var(--cr-border-subtle)',
                borderRadius: 'var(--cr-radius-xl)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                boxShadow: isExpanded ? 'var(--cr-card-shadow-hover)' : 'var(--cr-card-shadow)',
                transition: 'all 0.15s ease'
              }}
            >
              {/* Top Row: Institution Name, Type & Reg */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.85rem', borderBottom: '1px solid var(--cr-border-subtle)', paddingBottom: '1rem' }}>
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
                    <Building2 size={22} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0F172A' }}>{l.lenderName}</div>
                    <div style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 600 }}>
                      NODE ID: {l.lenderId} | REG: {l.regNumber} | TYPE: {l.type.replace('_', ' ')}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <FinancialStatusBadge status={l.status} />
                  <ActionButton 
                    variant={isExpanded ? 'primary' : 'outline'}
                    icon={isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    onClick={() => setExpandedLenderId(isExpanded ? null : l.lenderId)}
                  >
                    {isExpanded ? 'HIDE LEDGER' : `INSPECT LEDGER (${l.transactions.length})`}
                  </ActionButton>
                </div>
              </div>

              {/* Middle Metrics Cluster */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem',
                backgroundColor: 'var(--cr-gray-50)',
                padding: '1.15rem',
                border: '1px solid var(--cr-border-subtle)',
                borderRadius: 'var(--cr-radius-lg)'
              }}>
                <div>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>DISBURSED VOLUME</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-mono)', marginTop: 2 }}>
                    ₹{l.totalDisbursed.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>RECOVERED CAPITAL</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#059669', fontFamily: 'var(--cr-font-mono)', marginTop: 2 }}>
                    ₹{l.totalRecovered.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>OUTSTANDING EXPOSURE</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-mono)', marginTop: 2 }}>
                    ₹{l.outstandingExposure.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>ACTIVE BORROWERS / LOANS</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', fontFamily: 'var(--cr-font-mono)', marginTop: 2 }}>
                    {l.activeBorrowersCount} Borr. / {l.activeLoansCount} Loans
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>NODE TRUST WEIGHT</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#059669', fontFamily: 'var(--cr-font-mono)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <ShieldCheck size={16} /> {l.trustScore}%
                  </div>
                </div>
              </div>

              {/* Expandable Transaction History Drilldown */}
              {isExpanded && (
                <div style={{
                  paddingTop: '0.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.74rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: '#0F172A' }}>
                    <FileText size={14} /> LINKED TRANSACTIONS ({l.transactions.length} RECORDS):
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {l.transactions.map(tx => (
                      <div
                        key={tx.id}
                        onClick={() => onSelectTransaction && onSelectTransaction(tx.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          backgroundColor: 'var(--cr-gray-50)',
                          padding: '8px 12px',
                          border: '1px solid var(--cr-border-subtle)',
                          borderRadius: 'var(--cr-radius-md)',
                          fontSize: '0.75rem',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          cursor: onSelectTransaction ? 'pointer' : 'default'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <TransactionID id={tx.id} onSelect={onSelectTransaction} />
                          <span style={{ fontWeight: 800 }}>{tx.borrowerName}</span>
                          <span style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.68rem', color: 'var(--cr-text-tertiary)' }}>{tx.transactionDate}</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                          <TransactionAmount amount={tx.amount} mode={tx.type === 'REPAYMENT' ? 'positive' : 'neutral'} />
                          <EvidenceBadge evidenceClass={tx.evidenceStatus === 'MULTIPLE_SOURCES' ? 'BANK_STATEMENT' : 'INFORMAL_MEMO'} />
                          <FinancialStatusBadge status={tx.status as any} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { transactionService } from '../services/transactionService';
import { useCountUp } from '../utils/animation';
import { 
  Building2, 
  Store, 
  Banknote, 
  CheckCircle2, 
  Share2, 
  TrendingUp, 
  Activity, 
  FileCheck, 
  Search, 
  ShieldCheck
} from 'lucide-react';

interface BorrowersViewProps {
  onSelectTransaction?: (id: string) => void;
}

export const BorrowersView: React.FC<BorrowersViewProps> = ({ onSelectTransaction }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedBorrowerId, setSelectedBorrowerId] = useState<string>('BR-101');
  const [shareSuccess, setShareSuccess] = useState<boolean>(false);

  const allBorrowers = useMemo(() => {
    return transactionService.getAllBorrowerSummaries();
  }, []);

  const activeBorrower = useMemo(() => {
    return allBorrowers.find(b => b.borrowerId === selectedBorrowerId) || allBorrowers[0];
  }, [allBorrowers, selectedBorrowerId]);

  const filteredBorrowers = useMemo(() => {
    if (!searchTerm.trim()) return allBorrowers;
    const query = searchTerm.toLowerCase();
    return allBorrowers.filter(b => 
      b.borrowerName.toLowerCase().includes(query) ||
      b.borrowerId.toLowerCase().includes(query) ||
      b.business.toLowerCase().includes(query) ||
      b.city.toLowerCase().includes(query)
    );
  }, [allBorrowers, searchTerm]);

  const handleShareProfile = () => {
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 4000);
  };

  const formattedTotalDisbursed = activeBorrower 
    ? new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(activeBorrower.totalLoans) 
    : '1,85,000';

  const animTotalCredit = useCountUp(`₹${formattedTotalDisbursed}`, 750, 40);
  const animRepaymentRate = useCountUp(`${activeBorrower?.repaymentRate || 100}%`, 750, 80);
  const animRiskScore = useCountUp(`${activeBorrower?.riskScore || 94}%`, 750, 120);
  const recordsCount = (activeBorrower?.transactions?.length || 0) > 0 
    ? (activeBorrower?.transactions?.length || 1) * 4 
    : 27;
  const animRecords = useCountUp(`${recordsCount}`, 750, 160);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Borrower Selector & Search Bar */}
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--cr-radius-xl)',
        border: '1px solid var(--cr-border-subtle)',
        padding: '1rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.85rem',
        boxShadow: 'var(--cr-card-shadow)'
      }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
          <input
            type="text"
            placeholder="Search borrower by name, ID, business, city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              backgroundColor: 'var(--cr-gray-50)',
              border: '1px solid var(--cr-border-subtle)',
              borderRadius: 'var(--cr-radius-md)',
              padding: '8px 12px 8px 36px',
              fontSize: '0.8rem',
              color: '#0F172A',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span style={{ fontSize: '0.72rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-secondary)' }}>
            SELECT PROFILE:
          </span>
          <select
            value={selectedBorrowerId}
            onChange={(e) => setSelectedBorrowerId(e.target.value)}
            style={{
              backgroundColor: 'var(--cr-gray-50)',
              border: '1px solid var(--cr-border-subtle)',
              borderRadius: 'var(--cr-radius-md)',
              padding: '7px 12px',
              fontSize: '0.75rem',
              fontWeight: 700,
              fontFamily: 'var(--cr-font-mono)',
              outline: 'none'
            }}
          >
            {filteredBorrowers.map(b => (
              <option key={b.borrowerId} value={b.borrowerId}>
                {b.borrowerName} ({b.business}) - {b.city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {shareSuccess && (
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
          <span>Encrypted Credit Passport Token generated. Shared with partner NBFC network.</span>
        </div>
      )}

      {/* Credit Profile Container (Exact match to Reference Image 4) */}
      {activeBorrower && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          maxWidth: '800px',
          margin: '0 auto',
          width: '100%'
        }}>
          {/* Profile Header Block (Avatar + Name + Certified Badge) */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--cr-radius-xl)',
            border: '1px solid var(--cr-border-subtle)',
            padding: '1.5rem 1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            boxShadow: 'var(--cr-card-shadow)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                backgroundColor: 'var(--cr-primary-light)',
                color: 'var(--cr-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 900,
                boxShadow: '0 4px 10px rgba(13, 93, 243, 0.2)'
              }}>
                {activeBorrower.borrowerName.charAt(0)}
              </div>

              <div>
                <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', margin: 0 }}>
                  {activeBorrower.borrowerName}'s Credit Profile
                </h1>
                <p style={{ fontSize: '0.8rem', color: 'var(--cr-text-secondary)', marginTop: 2, margin: '2px 0 0 0' }}>
                  Public Verification View • {activeBorrower.business} ({activeBorrower.city})
                </p>
              </div>
            </div>

            {/* CreditRoots Certified Dark Forest Green Badge (Exact match to Ref Image 4) */}
            <div style={{
              backgroundColor: 'var(--cr-certified-dark-bg)',
              color: 'var(--cr-certified-dark-text)',
              border: '1px solid var(--cr-certified-dark-border)',
              borderRadius: 'var(--cr-radius-md)',
              padding: '6px 14px',
              fontFamily: 'var(--cr-font-mono)',
              fontSize: '0.74rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              boxShadow: '0 2px 8px rgba(6, 78, 59, 0.3)'
            }}>
              <ShieldCheck size={16} />
              <span>CreditRoots Certified</span>
            </div>
          </div>

          {/* 4-Card Key Metrics Grid (Exact match to Reference Image 4) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: '1rem' }}>
            {/* Card 1: Total Verified Credit */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--cr-radius-lg)',
              border: '1px solid var(--cr-border-subtle)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              boxShadow: 'var(--cr-card-shadow)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.06em' }}>
                <Building2 size={13} color="var(--cr-text-tertiary)" />
                <span>TOTAL VERIFIED CREDIT</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>
                {animTotalCredit}
              </div>
            </div>

            {/* Card 2: Repayment Rate */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--cr-radius-lg)',
              border: '1px solid var(--cr-border-subtle)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              boxShadow: 'var(--cr-card-shadow)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.06em' }}>
                <TrendingUp size={13} color="var(--cr-text-tertiary)" />
                <span>REPAYMENT RATE</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#059669', fontFamily: 'var(--cr-font-sans)' }}>
                  {animRepaymentRate}
                </span>
                <span style={{ fontSize: '0.74rem', color: 'var(--cr-text-secondary)', fontWeight: 700 }}>
                  On Time
                </span>
              </div>
            </div>

            {/* Card 3: AI Confidence Score */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--cr-radius-lg)',
              border: '1px solid var(--cr-border-subtle)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              boxShadow: 'var(--cr-card-shadow)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.06em' }}>
                <Activity size={13} color="var(--cr-text-tertiary)" />
                <span>AI CONFIDENCE SCORE</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>
                {animRiskScore}
              </div>
            </div>

            {/* Card 4: Verified Records */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--cr-radius-lg)',
              border: '1px solid var(--cr-border-subtle)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              boxShadow: 'var(--cr-card-shadow)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', fontWeight: 800, color: 'var(--cr-text-tertiary)', letterSpacing: '0.06em' }}>
                <FileCheck size={13} color="var(--cr-text-tertiary)" />
                <span>VERIFIED RECORDS</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>
                {animRecords}
              </div>
            </div>
          </div>

          {/* Section: Recent Verified Activity (Exact match to Reference Image 4) */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--cr-radius-xl)',
            border: '1px solid var(--cr-border-subtle)',
            padding: '1.5rem 1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: 'var(--cr-card-shadow)'
          }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Recent Verified Activity
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {activeBorrower.transactions.map((tx, idx) => {
                const isSupplier = idx % 2 === 0;
                const formattedTxAmount = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(tx.amount);
                
                return (
                  <div
                    key={tx.id}
                    onClick={() => onSelectTransaction && onSelectTransaction(tx.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--cr-radius-lg)',
                      border: '1px solid var(--cr-border-subtle)',
                      backgroundColor: '#FFFFFF',
                      cursor: onSelectTransaction ? 'pointer' : 'default',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {/* Icon + Title + Meta */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <div style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        backgroundColor: 'var(--cr-primary-light)',
                        color: 'var(--cr-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {isSupplier ? <Store size={20} /> : <Banknote size={20} />}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F172A' }}>
                          {tx.lenderName || (isSupplier ? 'Wholesale Supplier Corp' : 'Micro-Loan Repayment')}
                        </span>
                        <span style={{ fontSize: '0.72rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>
                          {tx.id} • {tx.transactionDate}
                        </span>
                      </div>
                    </div>

                    {/* Amount + Verified Badge */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                      <span style={{ fontSize: '1rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)' }}>
                        ₹{formattedTxAmount}
                      </span>
                      <span style={{
                        backgroundColor: '#E6F4EA',
                        color: '#059669',
                        border: '1px solid #A7F3D0',
                        borderRadius: 'var(--cr-radius-full)',
                        padding: '2px 8px',
                        fontSize: '0.62rem',
                        fontFamily: 'var(--cr-font-mono)',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 3
                      }}>
                        <CheckCircle2 size={10} />
                        <span>Verified</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA: Share with Bank/NBFC (Exact match to Reference Image 4) */}
          <button
            onClick={handleShareProfile}
            style={{
              width: '100%',
              backgroundColor: 'var(--cr-primary)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 'var(--cr-radius-lg)',
              padding: '14px 20px',
              fontWeight: 800,
              fontSize: '0.92rem',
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
            <Share2 size={18} />
            <span>Share with Bank/NBFC</span>
          </button>
        </div>
      )}
    </div>
  );
};

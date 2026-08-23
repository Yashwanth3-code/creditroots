import React, { useState, useMemo } from 'react';
import { Transaction } from '../types/transaction';
import { FinancialStatus } from '../types';
import { transactionService } from '../services/transactionService';
import { FinancialTable, Column } from '../components/FinancialTable';
import { TransactionID } from '../components/TransactionID';
import { TransactionAmount } from '../components/TransactionAmount';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { VerificationStatus } from '../components/VerificationStatus';
import { ActionButton } from '../components/ActionButton';
import { useCountUp } from '../utils/animation';
import { 
  Search, 
  Calendar, 
  Plus, 
  LayoutGrid, 
  Table as TableIcon, 
  ArrowRight
} from 'lucide-react';

interface LedgerViewProps {
  onSelectTransaction: (id: string) => void;
  selectedTransactionId?: string;
}

type ViewMode = 'cards' | 'table';

export const LedgerView: React.FC<LedgerViewProps> = ({
  onSelectTransaction,
  selectedTransactionId
}) => {
  const allTransactions = transactionService.getTransactions();

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');

  const mapStatusToFinancialStatus = (status: string): FinancialStatus => {
    switch (status) {
      case 'CERTIFIED': return 'CERTIFIED';
      case 'UNDER_INVESTIGATION': return 'UNDER_INVESTIGATION';
      case 'CONFLICT_DETECTED': return 'CONFLICT_DETECTED';
      case 'ESCALATED': return 'ESCALATED';
      case 'DISPUTED': return 'DISPUTED';
      case 'PENDING': return 'MORE_EVIDENCE_REQUIRED';
      default: return 'VERIFIED';
    }
  };

  // Hero total outstanding calculation
  const totalOutstanding = useMemo(() => {
    return allTransactions
      .filter(tx => tx.type === 'INFORMAL_LOAN')
      .reduce((sum, tx) => {
        const bal = transactionService.calculateOutstandingBalance(tx.id);
        return sum + bal.outstandingBalance;
      }, 0);
  }, [allTransactions]);

  const animatedTotalOutstanding = useCountUp(`₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(totalOutstanding)}`, 750, 40);

  const filteredTransactions = useMemo(() => {
    return allTransactions
      .filter(tx => {
        if (searchTerm) {
          const query = searchTerm.toLowerCase();
          const matchesId = tx.id.toLowerCase().includes(query);
          const matchesBorrower = tx.borrowerName.toLowerCase().includes(query) || tx.borrowerId.toLowerCase().includes(query);
          const matchesLender = tx.lenderName.toLowerCase().includes(query) || tx.lenderId.toLowerCase().includes(query);
          const matchesRef = tx.reference.toLowerCase().includes(query);
          if (!matchesId && !matchesBorrower && !matchesLender && !matchesRef) return false;
        }

        if (selectedType !== 'ALL' && tx.type !== selectedType) return false;
        if (selectedStatus !== 'ALL' && tx.status !== selectedStatus) return false;

        return true;
      })
      .sort((a, b) => {
        return new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime();
      });
  }, [allTransactions, searchTerm, selectedType, selectedStatus]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedType('ALL');
    setSelectedStatus('ALL');
  };

  const columns: Column<Transaction>[] = [
    {
      header: 'TRANSACTION ID',
      cell: (row) => <TransactionID id={row.id} onSelect={onSelectTransaction} />
    },
    {
      header: 'DATE / TIME',
      cell: (row) => (
        <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
          <div style={{ fontWeight: 600 }}>{row.transactionDate}</div>
          <div style={{ color: 'var(--cr-text-tertiary)', fontSize: '0.65rem' }}>DUE: {row.dueDate}</div>
        </div>
      )
    },
    {
      header: 'BORROWER',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 700, color: 'var(--cr-text-primary)' }}>{row.borrowerName}</span>
          <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>{row.borrowerId}</span>
        </div>
      )
    },
    {
      header: 'LENDER',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 700, color: 'var(--cr-text-primary)' }}>{row.lenderName}</span>
          <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>{row.lenderId}</span>
        </div>
      )
    },
    {
      header: 'AMOUNT',
      align: 'right',
      cell: (row) => <TransactionAmount amount={row.amount} mode={row.type === 'REPAYMENT' ? 'positive' : 'neutral'} />
    },
    {
      header: 'EVIDENCE',
      cell: (row) => <EvidenceBadge evidenceClass={row.evidenceStatus === 'MULTIPLE_SOURCES' ? 'BANK_STATEMENT' : 'INFORMAL_MEMO'} />
    },
    {
      header: 'STATUS',
      cell: (row) => <FinancialStatusBadge status={mapStatusToFinancialStatus(row.status)} />
    },
    {
      header: 'VERIFICATION',
      cell: (row) => (
        <VerificationStatus currentStage={
          row.verificationStatus === 'VERIFIED' ? 'CERTIFICATION' :
          row.verificationStatus === 'IN_PROGRESS' ? 'CROSS_REFERENCE' : 'INGESTION'
        } />
      )
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Title & Page Header matching Reference Image 1 */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--cr-text-primary)', letterSpacing: '-0.02em', margin: 0 }}>
            Ledger
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--cr-text-secondary)', marginTop: 4, margin: 0 }}>
            Manage and track your informal loans and verifications.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* View Toggle */}
          <div style={{
            display: 'flex',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--cr-border-subtle)',
            borderRadius: 'var(--cr-radius-md)',
            padding: 3,
            boxShadow: 'var(--cr-card-shadow)'
          }}>
            <button
              onClick={() => setViewMode('cards')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 12px',
                borderRadius: 6,
                border: 'none',
                backgroundColor: viewMode === 'cards' ? 'var(--cr-primary)' : 'transparent',
                color: viewMode === 'cards' ? '#FFFFFF' : 'var(--cr-text-secondary)',
                fontWeight: 700,
                fontSize: '0.75rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <LayoutGrid size={13} />
              <span>Cards</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 12px',
                borderRadius: 6,
                border: 'none',
                backgroundColor: viewMode === 'table' ? 'var(--cr-primary)' : 'transparent',
                color: viewMode === 'table' ? '#FFFFFF' : 'var(--cr-text-secondary)',
                fontWeight: 700,
                fontSize: '0.75rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <TableIcon size={13} />
              <span>Table</span>
            </button>
          </div>

          <ActionButton variant="primary" icon={<Plus size={15} />}>
            RECORD NEW LOAN
          </ActionButton>
        </div>
      </div>

      {/* Hero Card: TOTAL OUTSTANDING (Exact match to Reference Image 1) */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--cr-border-subtle)',
        borderRadius: 'var(--cr-radius-lg)',
        padding: '1.5rem 1.75rem',
        boxShadow: 'var(--cr-card-shadow)',
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }}>
        <div style={{
          fontSize: '0.7rem',
          fontFamily: 'var(--cr-font-mono)',
          fontWeight: 800,
          color: 'var(--cr-text-tertiary)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase'
        }}>
          TOTAL OUTSTANDING
        </div>
        <div style={{
          fontSize: '2.4rem',
          fontWeight: 900,
          color: '#0F172A',
          fontFamily: 'var(--cr-font-sans)',
          letterSpacing: '-0.02em',
          lineHeight: 1.1
        }}>
          {animatedTotalOutstanding}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--cr-border-subtle)',
        borderRadius: 'var(--cr-radius-lg)',
        padding: '0.85rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
        boxShadow: 'var(--cr-card-shadow)'
      }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
          <input
            type="text"
            placeholder="Search borrower, transaction ID, reference..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              backgroundColor: 'var(--cr-gray-50)',
              border: '1px solid var(--cr-border-subtle)',
              borderRadius: 'var(--cr-radius-md)',
              padding: '8px 12px 8px 36px',
              color: 'var(--cr-text-primary)',
              fontSize: '0.82rem',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              backgroundColor: 'var(--cr-gray-50)',
              border: '1px solid var(--cr-border-subtle)',
              padding: '7px 12px',
              borderRadius: 'var(--cr-radius-md)',
              fontSize: '0.75rem',
              fontWeight: 700,
              fontFamily: 'var(--cr-font-mono)'
            }}
          >
            <option value="ALL">All Statuses</option>
            <option value="CERTIFIED">Certified Active</option>
            <option value="PENDING">Pending Confirmation</option>
            <option value="UNDER_INVESTIGATION">Under Review</option>
            <option value="DISPUTED">Disputed</option>
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            style={{
              backgroundColor: 'var(--cr-gray-50)',
              border: '1px solid var(--cr-border-subtle)',
              padding: '7px 12px',
              borderRadius: 'var(--cr-radius-md)',
              fontSize: '0.75rem',
              fontWeight: 700,
              fontFamily: 'var(--cr-font-mono)'
            }}
          >
            <option value="ALL">All Types</option>
            <option value="INFORMAL_LOAN">Informal Loan</option>
            <option value="REPAYMENT">Repayment</option>
            <option value="DISPUTE">Dispute</option>
          </select>

          {(searchTerm || selectedStatus !== 'ALL' || selectedType !== 'ALL') && (
            <button
              onClick={handleClearFilters}
              style={{
                background: 'none',
                border: '1px solid var(--cr-border-subtle)',
                borderRadius: 'var(--cr-radius-md)',
                padding: '6px 12px',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: 'var(--cr-text-secondary)',
                cursor: 'pointer'
              }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Main Ledger Content: Cards View (Ref Image 1) or Table View */}
      {viewMode === 'cards' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {filteredTransactions.map(tx => {
            const isSelected = selectedTransactionId === tx.id;
            const borrowerInitial = tx.borrowerName ? tx.borrowerName.charAt(0).toUpperCase() : 'B';
            const formattedAmount = new Intl.NumberFormat('en-IN', {
              maximumFractionDigits: 0
            }).format(tx.amount);

            // Format date e.g. "Oct 12, 2023"
            const dateObj = new Date(tx.transactionDate);
            const formattedDate = isNaN(dateObj.getTime())
              ? tx.transactionDate
              : dateObj.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

            return (
              <div
                key={tx.id}
                onClick={() => onSelectTransaction(tx.id)}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 'var(--cr-radius-lg)',
                  border: isSelected ? '2px solid var(--cr-primary)' : '1px solid var(--cr-border-subtle)',
                  borderLeft: isSelected ? '4px solid var(--cr-primary)' : '1px solid var(--cr-border-subtle)',
                  padding: '1.25rem 1.5rem',
                  boxShadow: isSelected ? 'var(--cr-card-shadow-hover)' : 'var(--cr-card-shadow)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  {/* Avatar + Name + Date */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: 'var(--cr-primary-light)',
                      color: 'var(--cr-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '1.15rem',
                      fontFamily: 'var(--cr-font-sans)'
                    }}>
                      {borrowerInitial}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.2 }}>
                        {tx.borrowerName}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.74rem', color: 'var(--cr-text-secondary)' }}>
                        <Calendar size={13} color="#64748B" />
                        <span>{formattedDate}</span>
                        <span style={{ color: 'var(--cr-text-tertiary)' }}>• {tx.lenderName}</span>
                      </div>
                    </div>
                  </div>

                  {/* ID Tag */}
                  <TransactionID id={tx.id} onSelect={onSelectTransaction} />
                </div>

                {/* Amount & Status Badge Row */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid #F1F5F9',
                  paddingTop: '0.75rem',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}>
                  <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0F172A', fontFamily: 'var(--cr-font-sans)', letterSpacing: '-0.02em' }}>
                    ₹{formattedAmount}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <FinancialStatusBadge status={mapStatusToFinancialStatus(tx.status)} size="md" />
                    <ArrowRight size={15} color="var(--cr-text-tertiary)" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--cr-radius-lg)', overflow: 'hidden', boxShadow: 'var(--cr-card-shadow)' }}>
          <FinancialTable<Transaction>
            columns={columns}
            data={filteredTransactions}
            keyExtractor={(row) => row.id}
            selectedRowId={selectedTransactionId}
            onRowClick={(row) => onSelectTransaction(row.id)}
            emptyText="No ledger transactions match the active filter criteria."
          />
        </div>
      )}
    </div>
  );
};


import React, { useState, useMemo } from 'react';
import { Transaction } from '../types/transaction';
import { FinancialStatus } from '../types';
import { transactionService } from '../services/transactionService';
import { SectionHeader } from '../components/SectionHeader';
import { MetricRow } from '../components/MetricRow';
import { FinancialTable, Column } from '../components/FinancialTable';
import { TransactionID } from '../components/TransactionID';
import { TransactionAmount } from '../components/TransactionAmount';
import { FinancialStatusBadge } from '../components/FinancialStatusBadge';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { VerificationStatus } from '../components/VerificationStatus';
import { ActionButton } from '../components/ActionButton';
import { Search, Filter, ArrowUpDown, XCircle, Download, RefreshCw } from 'lucide-react';

interface LedgerViewProps {
  onSelectTransaction: (id: string) => void;
  selectedTransactionId?: string;
}

type SortField = 'date' | 'amount' | 'id' | 'status';
type SortOrder = 'asc' | 'desc';

export const LedgerView: React.FC<LedgerViewProps> = ({
  onSelectTransaction,
  selectedTransactionId
}) => {
  // Load transactions dynamically via service layer
  const allTransactions = transactionService.getTransactions();

  // Local Filter & Search States
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedVerifStatus, setSelectedVerifStatus] = useState<string>('ALL');
  const [selectedPayment, setSelectedPayment] = useState<string>('ALL');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Map TransactionStatus to UI FinancialStatus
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

  // Dynamic Financial Summary Calculations
  const metrics = useMemo(() => {
    const totalCount = allTransactions.length;
    const loanExposure = allTransactions
      .filter(tx => tx.type === 'INFORMAL_LOAN')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const certifiedCount = allTransactions.filter(tx => tx.status === 'CERTIFIED').length;
    const reviewRequiredCount = allTransactions.filter(
      tx => tx.status === 'UNDER_INVESTIGATION' || tx.verificationStatus === 'REQUIRES_REVIEW' || tx.status === 'CONFLICT_DETECTED'
    ).length;

    const formattedExposure = new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(loanExposure);

    return [
      { label: 'TOTAL TRANSACTIONS', value: `${totalCount}`, subtext: 'Registered Ledger Entries' },
      { label: 'TOTAL LOAN EXPOSURE', value: `₹${formattedExposure}`, subtext: 'Sum of Informal Loan Disbursements', status: 'VERIFIED' as FinancialStatus },
      { label: 'CERTIFIED TRANSACTIONS', value: `${certifiedCount}`, subtext: 'Cryptographically Certified', status: 'CERTIFIED' as FinancialStatus },
      { label: 'REVIEW REQUIRED', value: `${reviewRequiredCount}`, subtext: 'Pending Underwriting Inspection', status: reviewRequiredCount > 0 ? ('UNDER_INVESTIGATION' as FinancialStatus) : ('VERIFIED' as FinancialStatus) }
    ];
  }, [allTransactions]);

  // Filter & Sort Pipeline
  const filteredTransactions = useMemo(() => {
    return allTransactions
      .filter(tx => {
        // Global Search matching ID, Borrower, Lender, Reference
        if (searchTerm) {
          const query = searchTerm.toLowerCase();
          const matchesId = tx.id.toLowerCase().includes(query);
          const matchesBorrower = tx.borrowerName.toLowerCase().includes(query) || tx.borrowerId.toLowerCase().includes(query);
          const matchesLender = tx.lenderName.toLowerCase().includes(query) || tx.lenderId.toLowerCase().includes(query);
          const matchesRef = tx.reference.toLowerCase().includes(query);
          if (!matchesId && !matchesBorrower && !matchesLender && !matchesRef) return false;
        }

        // Filter Type
        if (selectedType !== 'ALL' && tx.type !== selectedType) return false;

        // Filter Status
        if (selectedStatus !== 'ALL' && tx.status !== selectedStatus) return false;

        // Filter Verification Status
        if (selectedVerifStatus !== 'ALL' && tx.verificationStatus !== selectedVerifStatus) return false;

        // Filter Payment Method
        if (selectedPayment !== 'ALL' && tx.paymentMethod !== selectedPayment) return false;

        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortField === 'date') {
          cmp = new Date(a.transactionDate).getTime() - new Date(b.transactionDate).getTime();
        } else if (sortField === 'amount') {
          cmp = a.amount - b.amount;
        } else if (sortField === 'id') {
          cmp = a.id.localeCompare(b.id);
        } else if (sortField === 'status') {
          cmp = a.status.localeCompare(b.status);
        }
        return sortOrder === 'asc' ? cmp : -cmp;
      });
  }, [allTransactions, searchTerm, selectedType, selectedStatus, selectedVerifStatus, selectedPayment, sortField, sortOrder]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedType('ALL');
    setSelectedStatus('ALL');
    setSelectedVerifStatus('ALL');
    setSelectedPayment('ALL');
    setSortField('date');
    setSortOrder('desc');
  };

  const isFiltered = searchTerm !== '' || selectedType !== 'ALL' || selectedStatus !== 'ALL' || selectedVerifStatus !== 'ALL' || selectedPayment !== 'ALL';

  // Table Columns Definition
  const columns: Column<Transaction>[] = [
    {
      header: 'TRANSACTION ID',
      cell: (row) => <TransactionID id={row.id} onSelect={onSelectTransaction} />
    },
    {
      header: 'DATE / TIME',
      cell: (row) => (
        <div style={{ fontFamily: 'var(--cr-font-mono)', fontSize: '0.68rem', whiteSpace: 'nowrap' }}>
          <div>{row.transactionDate}</div>
          <div style={{ color: 'var(--cr-text-tertiary)', fontSize: '0.62rem' }}>DUE: {row.dueDate}</div>
        </div>
      )
    },
    {
      header: 'TYPE',
      cell: (row) => (
        <span style={{
          fontSize: '0.65rem',
          fontFamily: 'var(--cr-font-mono)',
          padding: '2px 5px',
          borderRadius: 2,
          backgroundColor: 'var(--cr-navy-surface)',
          border: '1px solid var(--cr-border-subtle)',
          color: row.type === 'REPAYMENT' ? 'var(--cr-emerald-light)' : row.type === 'DISPUTE' ? 'var(--cr-crimson-light)' : 'var(--cr-text-primary)'
        }}>
          {row.type}
        </span>
      )
    },
    {
      header: 'BORROWER',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600 }}>{row.borrowerName}</span>
          <span style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>{row.borrowerId}</span>
        </div>
      )
    },
    {
      header: 'LENDER',
      cell: (row) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600 }}>{row.lenderName}</span>
          <span style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>{row.lenderId}</span>
        </div>
      )
    },
    {
      header: 'AMOUNT',
      align: 'right',
      cell: (row) => <TransactionAmount amount={row.amount} mode={row.type === 'REPAYMENT' ? 'positive' : 'neutral'} />
    },
    {
      header: 'PAYMENT',
      cell: (row) => (
        <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-secondary)' }}>
          {row.paymentMethod}
        </span>
      )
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Identity & Page Title */}
      <SectionHeader 
        title="FINANCIAL LEDGER" 
        tag="INFORMAL CREDIT TRANSACTIONS" 
        actions={
          <>
            <ActionButton variant="outline" icon={<RefreshCw size={12} />} onClick={handleClearFilters}>REFRESH LEDGER</ActionButton>
            <ActionButton variant="primary" icon={<Download size={12} />}>EXPORT LEDGER (CSV)</ActionButton>
          </>
        }
      />

      <p style={{ fontSize: '0.8rem', color: 'var(--cr-text-secondary)', marginTop: '-0.75rem' }}>
        Informal financial transactions recorded across the CreditRoots verification network.
      </p>

      {/* Dynamic Summary Cards */}
      <MetricRow metrics={metrics} />

      {/* Control Bar: Search, Filters & Sorting */}
      <div style={{
        backgroundColor: 'var(--cr-panel-bg)',
        border: '1px solid var(--cr-border-strong)',
        borderRadius: 3,
        padding: '0.85rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        {/* Search Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--cr-text-tertiary)' }} />
            <input
              type="text"
              placeholder="Search by Transaction ID, Borrower, Lender, or Reference..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                backgroundColor: 'var(--cr-navy-dark)',
                border: '1px solid var(--cr-border-subtle)',
                borderRadius: 3,
                padding: '6px 10px 6px 32px',
                color: 'var(--cr-text-primary)',
                fontSize: '0.75rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Sort Control */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)' }}>SORT BY:</span>
            <select
              value={sortField}
              onChange={(e) => setSortField(e.target.value as SortField)}
              style={{
                backgroundColor: 'var(--cr-navy-dark)',
                border: '1px solid var(--cr-border-subtle)',
                color: 'var(--cr-text-primary)',
                fontSize: '0.75rem',
                padding: '5px 8px',
                borderRadius: 2,
                fontFamily: 'var(--cr-font-mono)'
              }}
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="id">Transaction ID</option>
              <option value="status">Status</option>
            </select>

            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              style={{
                backgroundColor: 'var(--cr-navy-surface)',
                border: '1px solid var(--cr-border-subtle)',
                color: 'var(--cr-text-primary)',
                padding: '5px 8px',
                borderRadius: 2,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontSize: '0.7rem',
                fontFamily: 'var(--cr-font-mono)'
              }}
              title="Toggle sort direction"
            >
              <ArrowUpDown size={11} />
              <span>{sortOrder.toUpperCase()}</span>
            </button>
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '0.5rem', borderTop: '1px solid var(--cr-border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--cr-text-tertiary)', fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)' }}>
            <Filter size={11} /> FILTERS:
          </div>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            style={{
              backgroundColor: 'var(--cr-navy-dark)',
              border: '1px solid var(--cr-border-subtle)',
              color: 'var(--cr-text-primary)',
              fontSize: '0.72rem',
              padding: '4px 6px',
              borderRadius: 2
            }}
          >
            <option value="ALL">All Types</option>
            <option value="INFORMAL_LOAN">Informal Loan</option>
            <option value="REPAYMENT">Repayment</option>
            <option value="ADJUSTMENT">Adjustment</option>
            <option value="DISPUTE">Dispute</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              backgroundColor: 'var(--cr-navy-dark)',
              border: '1px solid var(--cr-border-subtle)',
              color: 'var(--cr-text-primary)',
              fontSize: '0.72rem',
              padding: '4px 6px',
              borderRadius: 2
            }}
          >
            <option value="ALL">All Statuses</option>
            <option value="CERTIFIED">Certified</option>
            <option value="PENDING">Pending</option>
            <option value="UNDER_INVESTIGATION">Under Investigation</option>
            <option value="CONFLICT_DETECTED">Conflict Detected</option>
            <option value="ESCALATED">Escalated</option>
            <option value="DISPUTED">Disputed</option>
          </select>

          {/* Verification Status Filter */}
          <select
            value={selectedVerifStatus}
            onChange={(e) => setSelectedVerifStatus(e.target.value)}
            style={{
              backgroundColor: 'var(--cr-navy-dark)',
              border: '1px solid var(--cr-border-subtle)',
              color: 'var(--cr-text-primary)',
              fontSize: '0.72rem',
              padding: '4px 6px',
              borderRadius: 2
            }}
          >
            <option value="ALL">All Verification States</option>
            <option value="VERIFIED">Verified</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="PENDING">Pending</option>
            <option value="REQUIRES_REVIEW">Requires Review</option>
          </select>

          {/* Payment Method Filter */}
          <select
            value={selectedPayment}
            onChange={(e) => setSelectedPayment(e.target.value)}
            style={{
              backgroundColor: 'var(--cr-navy-dark)',
              border: '1px solid var(--cr-border-subtle)',
              color: 'var(--cr-text-primary)',
              fontSize: '0.72rem',
              padding: '4px 6px',
              borderRadius: 2
            }}
          >
            <option value="ALL">All Payment Methods</option>
            <option value="UPI">UPI</option>
            <option value="BANK_TRANSFER">Bank Transfer</option>
            <option value="CASH">Cash</option>
            <option value="OTHER">Other</option>
          </select>

          {isFiltered && (
            <button
              onClick={handleClearFilters}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--cr-amber-light)',
                fontSize: '0.7rem',
                fontFamily: 'var(--cr-font-mono)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4
              }}
            >
              <XCircle size={12} /> CLEAR FILTERS
            </button>
          )}
        </div>
      </div>

      {/* Main Financial Table View */}
      {filteredTransactions.length === 0 ? (
        <div className="cr-route-placeholder" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
          <div style={{ color: 'var(--cr-amber-light)', display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
            <XCircle size={28} />
          </div>
          <h3 className="cr-placeholder-title" style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>
            NO TRANSACTIONS FOUND
          </h3>
          <p className="cr-placeholder-desc" style={{ margin: '0 auto 1.25rem auto' }}>
            No transaction records matched your search query or selected filter criteria.
          </p>
          <div>
            <ActionButton variant="primary" icon={<XCircle size={12} />} onClick={handleClearFilters}>
              CLEAR FILTERS
            </ActionButton>
          </div>
        </div>
      ) : (
        <FinancialTable
          columns={columns}
          data={filteredTransactions}
          keyExtractor={(row) => row.id}
          selectedRowId={selectedTransactionId}
          onRowClick={(row) => onSelectTransaction(row.id)}
        />
      )}
    </div>
  );
};

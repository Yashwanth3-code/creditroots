import React, { useState } from 'react';
import { NavRouteId } from './types';
import { TopSystemBar } from './shell/TopSystemBar';
import { PrimaryNavigation } from './shell/PrimaryNavigation';
import { DataPanel } from './components/DataPanel';
import { FinancialStatusBadge } from './components/FinancialStatusBadge';
import { TransactionAmount } from './components/TransactionAmount';
import { TransactionID } from './components/TransactionID';
import { EvidenceBadge } from './components/EvidenceBadge';
import { ConfidenceIndicator } from './components/ConfidenceIndicator';
import { RiskIndicator } from './components/RiskIndicator';
import { Timeline, TimelineItem } from './components/Timeline';
import { ActionButton } from './components/ActionButton';
import { transactionService } from './services/transactionService';

// Import Views
import { OverviewView } from './views/OverviewView';
import { LedgerView } from './views/LedgerView';
import { TransactionDetailView } from './views/TransactionDetailView';
import { VerificationView } from './views/VerificationView';
import { EvidenceView } from './views/EvidenceView';
import { BorrowersView } from './views/BorrowersView';
import { LendersView } from './views/LendersView';
import { RiskFraudView } from './views/RiskFraudView';
import { CreditRecordsView } from './views/CreditRecordsView';
import { ConsentsView } from './views/ConsentsView';
import { AuditView } from './views/AuditView';

import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const App: React.FC = () => {
  const [activeRouteId, setActiveRouteId] = useState<NavRouteId>('ledger');
  const [selectedTransactionId, setSelectedTransactionId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isDataPanelOpen, setIsDataPanelOpen] = useState<boolean>(true);

  // Inspector transaction item logic
  const inspectedTx = selectedTransactionId 
    ? transactionService.getTransactionById(selectedTransactionId) 
    : transactionService.getTransactionById('TX-920184');

  const inspectedBalance = inspectedTx && inspectedTx.type === 'INFORMAL_LOAN'
    ? transactionService.calculateOutstandingBalance(inspectedTx.id)
    : null;

  const handleSelectTransaction = (id: string) => {
    setSelectedTransactionId(id);
    setActiveRouteId('ledger');
    setIsDataPanelOpen(true);
  };

  const handleBackToLedgerList = () => {
    setSelectedTransactionId(null);
  };

  // Sample timeline for Inspector DataPanel
  const sampleTimeline: TimelineItem[] = inspectedTx ? [
    {
      id: '1',
      timestamp: `${inspectedTx.transactionDate} 09:00:00 UTC`,
      title: 'Consent Token Validated',
      subtitle: `Reference: ${inspectedTx.reference}`,
      status: 'VERIFIED'
    },
    {
      id: '2',
      timestamp: `${inspectedTx.transactionDate} 09:01:15 UTC`,
      title: 'SHA-256 Digest Matched',
      subtitle: inspectedTx.evidenceStatus,
      status: 'CERTIFIED',
      detail: `SHA: ${inspectedTx.fingerprint.substring(0, 24)}...`
    },
    {
      id: '3',
      timestamp: `${inspectedTx.createdAt}`,
      title: 'Verification Status Updated',
      subtitle: `Pipeline: ${inspectedTx.verificationStatus}`,
      status: inspectedTx.status === 'CERTIFIED' ? 'CERTIFIED' : 'UNDER_INVESTIGATION'
    }
  ] : [];

  const renderActiveView = () => {
    switch (activeRouteId) {
      case 'overview':
        return <OverviewView />;

      case 'ledger':
        // If a transaction ID is actively selected for deep view, render TransactionDetailView
        if (selectedTransactionId) {
          return (
            <TransactionDetailView
              transactionId={selectedTransactionId}
              onBackToLedger={handleBackToLedgerList}
              onSelectTransaction={handleSelectTransaction}
            />
          );
        }
        return (
          <LedgerView
            onSelectTransaction={handleSelectTransaction}
            selectedTransactionId={selectedTransactionId || undefined}
          />
        );

      case 'verification': return <VerificationView />;
      case 'evidence': return <EvidenceView />;
      case 'borrowers': return <BorrowersView onSelectTransaction={handleSelectTransaction} />;
      case 'lenders': return <LendersView onSelectTransaction={handleSelectTransaction} />;
      case 'risk_fraud': return <RiskFraudView />;
      case 'credit_records': return <CreditRecordsView />;
      case 'consents': return <ConsentsView />;
      case 'audit': return <AuditView />;
      default:
        return (
          <LedgerView
            onSelectTransaction={handleSelectTransaction}
            selectedTransactionId={selectedTransactionId || undefined}
          />
        );
    }
  };

  return (
    <div className="cr-app-shell">
      {/* Top System Bar */}
      <TopSystemBar
        onSearchChange={setSearchQuery}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isDataPanelOpen={isDataPanelOpen}
        onToggleDataPanel={() => setIsDataPanelOpen(!isDataPanelOpen)}
      />

      {/* Main Body Container */}
      <div className="cr-body-container">
        {/* Primary Navigation Sidebar & Mobile Drawer */}
        <PrimaryNavigation
          activeRouteId={activeRouteId}
          onNavigate={(routeId) => {
            setActiveRouteId(routeId);
            if (routeId !== 'ledger') {
              // Reset detailed inspection selection when navigating away
              setSelectedTransactionId(null);
            }
          }}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Financial Workspace Stage */}
        <main className="cr-main-workspace" id="main-content">
          <div className="cr-content-stage">
            {searchQuery && (
              <div style={{ 
                backgroundColor: '#F1F5F9', 
                border: '1px solid #CBD5E1', 
                padding: '8px 14px', 
                borderRadius: 6, 
                fontSize: '0.75rem',
                fontFamily: 'var(--cr-font-mono)',
                color: '#0F172A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: 600
              }}>
                <span>GLOBAL SEARCH QUERY: "{searchQuery}"</span>
                <span style={{ fontSize: '0.68rem', color: '#64748B' }}>Filtering Network Records</span>
              </div>
            )}

            {renderActiveView()}
          </div>
        </main>

        {/* Credit Analyst Inspector Right DataPanel */}
        <DataPanel
          title="CREDIT INSPECTOR"
          isOpen={isDataPanelOpen}
          onClose={() => setIsDataPanelOpen(false)}
        >
          {inspectedTx ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                paddingBottom: '0.6rem',
                borderBottom: '1px solid var(--cr-border-subtle)'
              }}>
                <span style={{ fontSize: '0.68rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>INSPECTING ITEM</span>
                <FinancialStatusBadge status={inspectedTx.status === 'CERTIFIED' ? 'CERTIFIED' : 'VERIFIED'} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 800 }}>{inspectedTx.id} — {inspectedTx.borrowerName}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <TransactionID id={inspectedTx.id} onSelect={handleSelectTransaction} />
                  <TransactionAmount amount={inspectedTx.amount} mode={inspectedTx.type === 'REPAYMENT' ? 'positive' : 'neutral'} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem' }}>
                  <span style={{ color: 'var(--cr-text-secondary)', fontWeight: 600 }}>EVIDENCE TYPE</span>
                  <EvidenceBadge evidenceClass="INFORMAL_MEMO" />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', alignItems: 'center' }}>
                  <span style={{ color: 'var(--cr-text-secondary)', fontWeight: 600 }}>RISK LEVEL</span>
                  <RiskIndicator level={inspectedTx.status === 'CONFLICT_DETECTED' ? 'HIGH' : 'LOW'} score={14} />
                </div>

                {inspectedBalance && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2, backgroundColor: '#F8FAFC', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--cr-border-subtle)' }}>
                    <span style={{ fontSize: '0.65rem', fontFamily: 'var(--cr-font-mono)', color: 'var(--cr-text-tertiary)', fontWeight: 700 }}>OUTSTANDING BALANCE</span>
                    <TransactionAmount amount={inspectedBalance.outstandingBalance} mode={inspectedBalance.outstandingBalance > 0 ? 'negative' : 'positive'} />
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 4 }}>
                  <span style={{ fontSize: '0.68rem', color: 'var(--cr-text-secondary)' }}>CONFIDENCE MATRIX</span>
                  <ConfidenceIndicator score={inspectedTx.status === 'CERTIFIED' ? 96.8 : 84.2} label={inspectedTx.status} />
                </div>
              </div>

              {/* Audit Pipeline Timeline */}
              <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--cr-border-subtle)' }}>
                <div style={{ 
                  fontFamily: 'var(--cr-font-mono)', 
                  fontSize: '0.65rem', 
                  fontWeight: 700, 
                  letterSpacing: '0.08em', 
                  color: 'var(--cr-text-tertiary)',
                  marginBottom: '0.75rem'
                }}>
                  VERIFICATION TIMELINE
                </div>
                <Timeline items={sampleTimeline} />
              </div>

              {/* Inspector Actions */}
              <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <ActionButton variant="primary" icon={<ShieldCheck size={12} />} onClick={() => handleSelectTransaction(inspectedTx.id)}>
                  INSPECT FULL RECORD
                </ActionButton>
                {selectedTransactionId && (
                  <ActionButton variant="secondary" icon={<ArrowLeft size={12} />} onClick={handleBackToLedgerList}>
                    BACK TO LEDGER LIST
                  </ActionButton>
                )}
              </div>
            </div>
          ) : (
            <div style={{ fontSize: '0.75rem', color: 'var(--cr-text-tertiary)', padding: '1rem', textAlign: 'center' }}>
              NO TRANSACTION SELECTED
            </div>
          )}
        </DataPanel>
      </div>
    </div>
  );
};

export default App;

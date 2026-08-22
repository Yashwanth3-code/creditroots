import React from 'react';
import { Search, Bell, UserCheck, Menu, X, PanelRight, Shield } from 'lucide-react';

interface TopSystemBarProps {
  onSearchChange?: (query: string) => void;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  isDataPanelOpen?: boolean;
  onToggleDataPanel?: () => void;
}

export const TopSystemBar: React.FC<TopSystemBarProps> = ({
  onSearchChange,
  isMobileMenuOpen,
  onToggleMobileMenu,
  isDataPanelOpen,
  onToggleDataPanel
}) => {
  return (
    <header className="cr-top-bar" aria-label="Banking System Header">
      <div className="cr-brand-cluster">
        <button 
          className="cr-mobile-menu-btn"
          onClick={onToggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="cr-brand-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            backgroundColor: 'var(--cr-primary)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(13, 93, 243, 0.35)'
          }}>
            <Shield size={18} />
          </div>
          <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', fontFamily: 'var(--cr-font-sans)' }}>
            CreditRoots
          </span>
        </div>
        <span className="cr-sub-brand" style={{ color: 'var(--cr-text-tertiary)', fontSize: '0.68rem', fontWeight: 700 }}>
          UNDERWRITING TERMINAL
        </span>
      </div>

      <div className="cr-system-meta">
        <span className="cr-env-badge" title="Running in isolated sandbox environment">
          DEMO / SANDBOX
        </span>

        <div className="cr-status-indicator" title="Network core systems running normally">
          <div className="cr-status-dot" />
          <span>SYSTEM OPERATIONAL</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div className="cr-global-search">
          <Search size={14} className="cr-search-icon" />
          <input 
            type="text"
            placeholder="Search borrower, transaction, lender ID..."
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            aria-label="Global Banking Search"
          />
        </div>

        {onToggleDataPanel && (
          <button 
            className={`cr-btn ${isDataPanelOpen ? 'cr-btn-primary' : 'cr-btn-outline'}`}
            onClick={onToggleDataPanel}
            style={{ fontSize: '0.68rem', padding: '4px 10px', height: '32px' }}
            title={isDataPanelOpen ? "Close Credit Inspector" : "Open Credit Inspector"}
          >
            <PanelRight size={13} />
            <span>INSPECTOR</span>
          </button>
        )}

        <button 
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--cr-text-secondary)',
            cursor: 'pointer',
            padding: 6,
            display: 'flex',
            alignItems: 'center',
            position: 'relative'
          }}
          title="System Notifications"
        >
          <Bell size={16} />
          <span style={{
            position: 'absolute',
            top: 4,
            right: 4,
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: '#000000'
          }} />
        </button>

        <div className="cr-user-desk">
          <div className="cr-user-avatar">
            <UserCheck size={16} />
          </div>
          <div className="cr-user-info">
            <span className="cr-user-name">Desk Analyst</span>
            <span className="cr-user-role">Risk & Underwriting</span>
          </div>
        </div>
      </div>
    </header>
  );
};


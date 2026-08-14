import React from 'react';
import { Search, Bell, UserCheck, Menu, X } from 'lucide-react';

interface TopSystemBarProps {
  onSearchChange?: (query: string) => void;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export const TopSystemBar: React.FC<TopSystemBarProps> = ({
  onSearchChange,
  isMobileMenuOpen,
  onToggleMobileMenu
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

        <div className="cr-brand-logo">
          <div className="cr-brand-logo-mark">CR</div>
          <span>CREDITROOTS</span>
        </div>
        <span className="cr-sub-brand">VERIFICATION NETWORK</span>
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

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div className="cr-global-search">
          <Search size={13} className="cr-search-icon" />
          <input 
            type="text"
            placeholder="Search borrower, transaction, lender ID..."
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            aria-label="Global Banking Search"
          />
        </div>

        <button 
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--cr-text-secondary)',
            cursor: 'pointer',
            padding: 4,
            display: 'flex',
            alignItems: 'center',
            position: 'relative'
          }}
          title="System Notifications"
        >
          <Bell size={16} />
          <span style={{
            position: 'absolute',
            top: 2,
            right: 2,
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: 'var(--cr-cobalt-light)'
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

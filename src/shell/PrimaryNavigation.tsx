import React from 'react';
import { NavRouteId, NavRoute } from '../types';
import { 
  LayoutDashboard, 
  BookOpen, 
  CheckSquare, 
  FileSearch, 
  Users, 
  Building2, 
  ShieldAlert, 
  FileCode2, 
  KeyRound, 
  History 
} from 'lucide-react';

export const NAV_ROUTES: NavRoute[] = [
  {
    id: 'overview',
    label: 'OVERVIEW',
    badge: 'LIVE',
    iconName: 'LayoutDashboard',
    description: 'System-wide credit verification telemetry and ledger summary.'
  },
  {
    id: 'ledger',
    label: 'LEDGER',
    badge: '184k',
    iconName: 'BookOpen',
    description: 'Immutable financial transaction ledger and counterparty records.'
  },
  {
    id: 'verification',
    label: 'VERIFICATION',
    badge: 'ACTIVE',
    iconName: 'CheckSquare',
    description: 'Multi-stage credit verification pipeline and engine inspection.'
  },
  {
    id: 'evidence',
    label: 'EVIDENCE',
    badge: '98.4%',
    iconName: 'FileSearch',
    description: 'Alternative credit evidence vault, bank statements, UPI memos & invoices.'
  },
  {
    id: 'borrowers',
    label: 'BORROWERS',
    iconName: 'Users',
    description: 'Borrower credit profiles, informal trade histories, and risk metrics.'
  },
  {
    id: 'lenders',
    label: 'LENDERS',
    iconName: 'Building2',
    description: 'NBFC & institutional lender node network and verification registry.'
  },
  {
    id: 'risk_fraud',
    label: 'RISK & FRAUD',
    badge: 'FLAGGED',
    iconName: 'ShieldAlert',
    description: 'Conflict detection, synthetic ledger flags, and risk exposure matrix.'
  },
  {
    id: 'credit_records',
    label: 'CREDIT RECORDS',
    iconName: 'FileCode2',
    description: 'Underwriting certified credit record digest and export vault.'
  },
  {
    id: 'consents',
    label: 'CONSENTS',
    badge: 'TOKENIZED',
    iconName: 'KeyRound',
    description: 'Borrower digital consent registry and time-bound authorization scope.'
  },
  {
    id: 'audit',
    label: 'AUDIT',
    badge: 'IMMUTABLE',
    iconName: 'History',
    description: 'Cryptographic SHA-256 system audit trail and verification event log.'
  }
];

interface PrimaryNavigationProps {
  activeRouteId: NavRouteId;
  onNavigate: (routeId: NavRouteId) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const PrimaryNavigation: React.FC<PrimaryNavigationProps> = ({
  activeRouteId,
  onNavigate,
  isMobileOpen,
  onCloseMobile
}) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutDashboard': return <LayoutDashboard size={14} />;
      case 'BookOpen': return <BookOpen size={14} />;
      case 'CheckSquare': return <CheckSquare size={14} />;
      case 'FileSearch': return <FileSearch size={14} />;
      case 'Users': return <Users size={14} />;
      case 'Building2': return <Building2 size={14} />;
      case 'ShieldAlert': return <ShieldAlert size={14} />;
      case 'FileCode2': return <FileCode2 size={14} />;
      case 'KeyRound': return <KeyRound size={14} />;
      case 'History': return <History size={14} />;
      default: return <BookOpen size={14} />;
    }
  };

  return (
    <nav 
      className={`cr-sidebar ${isMobileOpen ? 'open' : ''}`} 
      aria-label="Primary Financial Navigation"
    >
      <div className="cr-nav-header">OPERATIONAL TERMINAL</div>
      <div className="cr-nav-list">
        {NAV_ROUTES.map(route => {
          const isActive = activeRouteId === route.id;
          return (
            <button
              key={route.id}
              className={`cr-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => {
                onNavigate(route.id);
                onCloseMobile();
              }}
              title={route.description}
            >
              <div className="cr-nav-item-inner">
                {renderIcon(route.iconName)}
                <span>{route.label}</span>
              </div>
              {route.badge && <span className="cr-nav-badge">{route.badge}</span>}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

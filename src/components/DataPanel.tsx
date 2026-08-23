import React from 'react';
import { X, SlidersHorizontal } from 'lucide-react';

interface DataPanelProps {
  title: string;
  children: React.ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
}

export const DataPanel: React.FC<DataPanelProps> = ({
  title,
  children,
  isOpen = true,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Mobile/Tablet Backdrop */}
      <div 
        className="cr-data-panel-backdrop" 
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`cr-data-panel ${!isOpen ? 'closed' : ''}`} aria-label="Credit Inspector Panel">
        <div className="cr-data-panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <SlidersHorizontal size={14} color="var(--cr-primary)" />
            <span className="cr-data-panel-title">{title}</span>
          </div>
          {onClose && (
            <button 
              onClick={onClose} 
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'var(--cr-text-secondary)', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '4px',
                borderRadius: '4px',
                transition: 'all 0.12s ease'
              }}
              title="Close Analyst Panel"
            >
              <X size={15} />
            </button>
          )}
        </div>
        <div className="cr-data-panel-content">
          {children}
        </div>
      </aside>
    </>
  );
};

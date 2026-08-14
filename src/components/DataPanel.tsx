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
    <aside className="cr-data-panel" aria-label="Credit Inspector Panel">
      <div className="cr-data-panel-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <SlidersHorizontal size={13} color="var(--cr-cobalt-light)" />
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
              alignItems: 'center'
            }}
            title="Close Analyst Panel"
          >
            <X size={14} />
          </button>
        )}
      </div>
      <div className="cr-data-panel-content">
        {children}
      </div>
    </aside>
  );
};

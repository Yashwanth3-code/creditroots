import React from 'react';

interface SectionHeaderProps {
  title: string;
  tag?: string;
  actions?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, tag, actions }) => {
  return (
    <div className="cr-section-header">
      <div className="cr-section-title-cluster">
        <h2 className="cr-section-title">{title}</h2>
        {tag && <span className="cr-section-tag">{tag}</span>}
      </div>
      {actions && <div className="cr-section-actions">{actions}</div>}
    </div>
  );
};

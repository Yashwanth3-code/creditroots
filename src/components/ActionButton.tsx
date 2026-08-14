import React from 'react';

interface ActionButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  title?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  variant = 'secondary',
  icon,
  onClick,
  disabled = false,
  children,
  title
}) => {
  return (
    <button
      className={`cr-btn cr-btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
      title={title}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

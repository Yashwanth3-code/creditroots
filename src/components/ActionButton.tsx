import React from 'react';

interface ActionButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  title?: string;
  style?: React.CSSProperties;
  className?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  variant = 'secondary',
  icon,
  onClick,
  disabled = false,
  children,
  title,
  style,
  className = ''
}) => {
  return (
    <button
      className={`cr-btn cr-btn-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={style}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

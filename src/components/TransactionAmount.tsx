import React from 'react';

interface TransactionAmountProps {
  amount: number;
  currency?: string;
  mode?: 'positive' | 'negative' | 'neutral';
  showSign?: boolean;
}

export const TransactionAmount: React.FC<TransactionAmountProps> = ({
  amount,
  currency = '₹',
  mode = 'neutral',
  showSign = false
}) => {
  const formattedNumber = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Math.abs(amount));

  const sign = showSign && amount > 0 ? '+' : amount < 0 ? '-' : '';

  return (
    <span className={`cr-amount ${mode}`}>
      {sign}{currency}{formattedNumber}
    </span>
  );
};

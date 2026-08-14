import React from 'react';

export interface Column<T> {
  header: string;
  accessor?: keyof T;
  cell?: (row: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

interface FinancialTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  selectedRowId?: string;
  onRowClick?: (row: T) => void;
  emptyText?: string;
}

export function FinancialTable<T>({
  columns,
  data,
  keyExtractor,
  selectedRowId,
  onRowClick,
  emptyText = 'No financial records available'
}: FinancialTableProps<T>) {
  return (
    <div className="cr-table-container">
      <table className="cr-financial-table" role="grid">
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} style={{ textAlign: col.align || 'left', width: col.width }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--cr-text-tertiary)' }}>
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map(row => {
              const rowId = keyExtractor(row);
              const isSelected = selectedRowId === rowId;
              return (
                <tr
                  key={rowId}
                  className={isSelected ? 'selected' : ''}
                  onClick={() => onRowClick && onRowClick(row)}
                  style={{ cursor: onRowClick ? 'pointer' : 'default' }}
                >
                  {columns.map((col, i) => (
                    <td key={i} style={{ textAlign: col.align || 'left' }}>
                      {col.cell ? col.cell(row) : col.accessor ? String(row[col.accessor] ?? '') : ''}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

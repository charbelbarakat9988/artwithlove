'use client';

import { useState } from 'react';
import { Pencil, Trash2, Loader2 } from 'lucide-react';

interface Column {
  key: string;
  label: string;
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: Record<string, unknown>[];
  onEdit?: (row: Record<string, unknown>) => void;
  onDelete?: (row: Record<string, unknown>) => void;
  loading?: boolean;
}

export default function DataTable({
  columns,
  data,
  onEdit,
  onDelete,
  loading = false,
}: DataTableProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleDeleteClick = (row: Record<string, unknown>) => {
    setConfirmDeleteId(row.id as string);
  };

  const handleConfirmDelete = (row: Record<string, unknown>) => {
    onDelete?.(row);
    setConfirmDeleteId(null);
  };

  const hasActions = onEdit || onDelete;

  return (
    <div className="relative">
      {loading && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10 rounded-xl">
          <Loader2 size={24} className="animate-spin text-brand-rose" />
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-100">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wide"
                >
                  {col.label}
                </th>
              ))}
              {hasActions && (
                <th className="px-4 py-3 text-right text-xs font-semibold text-brand-muted uppercase tracking-wide">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (hasActions ? 1 : 0)}
                  className="px-4 py-10 text-center text-brand-muted"
                >
                  No records found.
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr
                  key={(row.id as string) || rowIndex}
                  className="bg-white hover:bg-gray-50/50 transition-colors duration-100"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3 text-brand-dark">
                      {col.render
                        ? col.render(row[col.key], row)
                        : (row[col.key] as React.ReactNode) ?? '—'}
                    </td>
                  ))}
                  {hasActions && (
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {onEdit && (
                          <button
                            onClick={() => onEdit(row)}
                            className="p-1.5 rounded-md text-brand-muted hover:text-brand-rose hover:bg-brand-pale transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose"
                          >
                            <Pencil size={14} />
                          </button>
                        )}
                        {onDelete && (
                          <>
                            {confirmDeleteId === (row.id as string) ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => handleConfirmDelete(row)}
                                  className="px-2 py-1 text-xs bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-150"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors duration-150"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleDeleteClick(row)}
                                className="p-1.5 rounded-md text-brand-muted hover:text-red-500 hover:bg-red-50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

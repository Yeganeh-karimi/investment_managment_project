// components/ui/ReusableTable.tsx
'use client';

import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TableFilterDialog } from './TableFilter';
import { TableSortButton } from "./TableSortButton";
import { useTableFilters } from '@/lib/hooks/useTableFilter';

// Defining generic types for columns
export type Column<T> = {
  header: string
  accessor: keyof T | ((row: T) => React.ReactNode)
  className?: string
  cellClassName?: string
  filterable?: boolean
  filterType?: 'text' | 'select' | 'number' | 'date'
  filterOptions?: { value: string; label: string }[]
}

// Helper function for displaying columns
const getValue = <T,>(row: T, accessor: Column<T>['accessor']): React.ReactNode => {
  if (typeof accessor === 'function') {
    return accessor(row)
  }
  return row[accessor] as React.ReactNode
}

type ReusableTableProps<T> = {
  data: T[]
  columns: Column<T>[]
  title?: string
  onRowClick?: (row: T) => void
  emptyMessage?: string
  enableFilter?: boolean
  enableSort?: boolean
}

export function ReusableTable<T extends Record<string, any>>({ 
  data, 
  columns, 
  title = "لیست موارد",
  onRowClick,
  emptyMessage = "هیچ داده‌ای یافت نشد",
  enableFilter = true,
  enableSort = true,
}: ReusableTableProps<T>) {
  
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  
  const {
    sortedData,
    sortConfig,
    localFilters,
    activeFiltersCount,
    handleFilterChange,
    applyFilters,
    resetFilters,
    handleSort,
  } = useTableFilters(data, columns);

  const handleSortClick = () => {
    const firstSortableColumn = columns.find(col => typeof col.accessor === 'string');
    if (firstSortableColumn && typeof firstSortableColumn.accessor === 'string') {
      handleSort(firstSortableColumn.accessor);
    }
  };

  const hasFilterableColumns = columns.some(col => col.filterable && typeof col.accessor === 'string');

  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-50 flex flex-wrap gap-4 items-center justify-between">
        <h3 className="text-lg font-bold text-galaxy-blue">{title}</h3>
        
        <div className="flex gap-2">
          {enableFilter && hasFilterableColumns && (
            <TableFilterDialog
              columns={columns}
              localFilters={localFilters}
              onFilterChange={handleFilterChange}
              onApplyFilters={applyFilters}
              onResetFilters={resetFilters}
              activeFiltersCount={activeFiltersCount}
              open={filterDialogOpen}
              onOpenChange={setFilterDialogOpen}
            />
          )}
          
          {enableSort && (
            <TableSortButton
              onSortClick={handleSortClick}
              sortConfig={sortConfig}
            />
          )}
        </div>
      </div>

     
      <Table>
        <TableHeader>
          <TableRow className="bg-primary-50">
            {columns.map((column, index) => (
              <TableHead 
                key={index} 
                className={`text-right ${column.className || ''} ${enableSort && typeof column.accessor === 'string' ? 'cursor-pointer hover:bg-primary-100' : ''}`}
                onClick={() => {
                  if (enableSort && typeof column.accessor === 'string') {
                    handleSort(column.accessor);
                  }
                }}
              >
                {column.header}
                {sortConfig?.key === column.accessor && (
                  <span className="mr-2 text-xs">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        
        <TableBody>
          {sortedData.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center py-8 text-gray-500">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            sortedData.map((row, rowIndex) => (
              <TableRow 
                key={rowIndex}
                onClick={() => onRowClick?.(row)}
                className={onRowClick ? "cursor-pointer hover:bg-gray-50 transition-colors" : ""}
              >
                {columns.map((column, colIndex) => (
                  <TableCell key={colIndex} className={column.cellClassName}>
                    {getValue(row, column.accessor)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
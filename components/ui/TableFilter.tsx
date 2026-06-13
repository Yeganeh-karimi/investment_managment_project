'use client';

import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { Column } from "./ReusableTable";

type FilterValue = string | number | string[];

type TableFilterDialogProps<T> = {
  columns: Column<T>[];
  localFilters: Record<string, FilterValue>;
  onFilterChange: (key: string, value: FilterValue) => void;
  onApplyFilters: () => void;
  onResetFilters: () => void;
  activeFiltersCount: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function TableFilterDialog<T extends object>({
  columns,
  localFilters,
  onFilterChange,
  onApplyFilters,
  onResetFilters,
  activeFiltersCount,
  open,
  onOpenChange,
}: TableFilterDialogProps<T>) {
  
  const filterableColumns = columns.filter(col => col.filterable && typeof col.accessor === 'string');

  const handleApply = () => {
    onApplyFilters();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className="flex items-center gap-2"
        >
          <Filter className="w-4 h-4" />
          <span>فیلتر {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[500px] bg-white shadow-xl rounded-xl border border-gray-200">
        <DialogHeader className="border-b border-gray-100 pb-4">
          <DialogTitle className="text-lg font-bold text-gray-900">
            فیلتر پیشرفته
          </DialogTitle>
          
        </DialogHeader>
        
        <div className="space-y-5 py-4">
          {filterableColumns.map((column) => {
            const key = column.accessor as string;
            const currentValue = localFilters[key] || '';
            
            if (column.filterType === 'select' && column.filterOptions) {
              return (
                <div key={key} className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 block">
                    {column.header}
                  </label>
                  <select
                    value={currentValue as string}
                    onChange={(e) => onFilterChange(key, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-gray-900"
                  >
                    <option value="">همه</option>
                    {column.filterOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              );
            }
            
            return (
              <div key={key} className="space-y-2">
                <label className="text-sm font-medium text-gray-700 block">
                  {column.header}
                </label>
                <input
                  type={column.filterType === 'number' ? 'number' : 'text'}
                  value={currentValue}
                  onChange={(e) => onFilterChange(key, e.target.value)}
                  placeholder={`جستجو در ${column.header}...`}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white text-gray-900"
                />
              </div>
            );
          })}
        </div>
        
        <div className="flex justify-between gap-3 pt-4 border-t border-gray-100">
          <Button 
            variant="ghost" 
            onClick={onResetFilters}
            className="text-gray-600"
          >
            حذف فیلترها
          </Button>
          <Button 
            onClick={handleApply}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            اعمال فیلتر
          </Button>
        </div>
        
      </DialogContent>
    </Dialog>
  );
}
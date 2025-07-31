import {
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
  type ColumnFiltersState,
  type RowSelectionState,
  type TableOptions,
  type VisibilityState,
} from "@tanstack/react-table";
import { useState } from "react";

interface UseTableProps<T> {
  columns: TableOptions<T>["columns"];
  data: TableOptions<T>["data"];
  externalPagination?: ExternalPagination;
}

interface ExternalPagination {
  /** The current page number (0-based) */
  pageIndex: number;

  /** The current page size */
  pageSize: number;

  /** The total number of elements */
  totalElements: number;
}

export function useTable<T>({
  columns,
  data,
  externalPagination,
}: UseTableProps<T>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const [sorting, setSorting] = useState<SortingState>([]);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const table = useReactTable({
    columns: columns ?? [],
    data: data ?? [],
    getCoreRowModel: getCoreRowModel(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: !!externalPagination,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onPaginationChange: externalPagination ? undefined : setPagination,
    rowCount: externalPagination ? externalPagination.totalElements : undefined,
    state: {
      columnFilters,
      columnVisibility,
      rowSelection,
      sorting,
      pagination: externalPagination
        ? {
            pageIndex: externalPagination.pageIndex,
            pageSize: externalPagination.pageSize,
          }
        : pagination,
    },
  });

  return table;
}

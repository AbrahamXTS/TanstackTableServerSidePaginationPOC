import { Table as TableChakra, TableContainer } from "@chakra-ui/react";
import { type Table } from "@tanstack/react-table";

import { TableBody } from "./TableBody";
import { TableHead } from "./TableHead";

interface TableProps<T> {
  table: Table<T>;
}

export function Table<T>({ table }: TableProps<T>) {
  return (
    <TableContainer borderRadius="lg" borderWidth={0.5}>
      <TableChakra variant="unstyled">
        <TableHead table={table} />
        <TableBody table={table} />
      </TableChakra>
    </TableContainer>
  );
}

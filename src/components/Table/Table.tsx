import { Box, Table as TableChakra, TableContainer } from "@chakra-ui/react";
import { type Table } from "@tanstack/react-table";

import { TableBody } from "./TableBody";
import { TableHead } from "./TableHead";
import { PaginationControls } from "./PaginationControls";

interface TableProps<T> {
  table: Table<T>;
}

export function Table<T>({ table }: TableProps<T>) {
  return (
    <Box w="full">
      <TableContainer borderRadius="lg" borderWidth={0.5}>
        <TableChakra variant="unstyled">
          <TableHead table={table} />
          <TableBody table={table} />
        </TableChakra>
      </TableContainer>

      <PaginationControls table={table} />
    </Box>
  );
}

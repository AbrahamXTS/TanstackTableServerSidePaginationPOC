import { Button, ButtonGroup, HStack, Select, Text } from "@chakra-ui/react";
import { type Table } from "@tanstack/react-table";

interface Props<T> {
  getNextPage: () => void;
  getPreviousPage: () => void;
  pageSize: number;
  setPageSize: (pageSize: number) => void;
  table: Table<T>;
}

export function ServerPaginationControls<T>({
  getNextPage,
  getPreviousPage,
  pageSize,
  setPageSize,
  table,
}: Props<T>) {
  return (
    <HStack gap={3} justifyContent="space-between" py={4}>
      <HStack>
        <Text fontSize="sm">
          Página
          <Text as="span" fontWeight="bold">
            {` ${
              table.getState().pagination.pageIndex + 1
            } de ${table.getPageCount()}`}
          </Text>
        </Text>
        <Select
          borderRadius="lg"
          onChange={(e) => {
            setPageSize(Number(e.target.value));
          }}
          size="sm"
          value={pageSize}
          w={32}
        >
          {[5, 10, 20, 30, 40].map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              Mostrar {pageSize}
            </option>
          ))}
        </Select>
      </HStack>

      <ButtonGroup>
        <Button
          isDisabled={!table.getCanPreviousPage()}
          onClick={getPreviousPage}
          size="sm"
          variant="outline"
        >
          Anterior
        </Button>

        <Button
          isDisabled={!table.getCanNextPage()}
          onClick={getNextPage}
          size="sm"
          variant="outline"
        >
          Siguiente
        </Button>
      </ButtonGroup>
    </HStack>
  );
}

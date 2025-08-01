import { Spinner } from "@chakra-ui/react";
import type { ColumnDef } from "@tanstack/react-table";

import { ServerPaginationControls, Table, useTable } from "./components/Table";
import type { User } from "./http/responses";
import { useGetUsers } from "./hooks";

const UserTableColumns: ColumnDef<User>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "firstName",
    header: "Nombre",
  },
  {
    accessorKey: "lastName",
    header: "Apellido",
  },
];

export const ServerSidePaginationPOC = () => {
  const { isGettingUsers, pagination, users } = useGetUsers();

  const table = useTable({
    data: users,
    columns: UserTableColumns,
    externalPagination: {
      pageIndex: pagination.pageNumber,
      pageSize: pagination.pageSize,
      totalElements: pagination.totalElements,
    },
  });

  return (
    <>
      {isGettingUsers ? (
        <Spinner />
      ) : (
        <>
          <Table table={table} />

          <ServerPaginationControls
            getNextPage={pagination.getNextPage}
            getPreviousPage={pagination.getPreviousPage}
            pageSize={pagination.pageSize}
            setPageSize={pagination.setPageSize}
            table={table}
          />
        </>
      )}
    </>
  );
};

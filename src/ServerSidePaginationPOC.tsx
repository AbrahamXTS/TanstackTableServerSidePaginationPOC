import { Spinner } from "@chakra-ui/react";
import type { ColumnDef } from "@tanstack/react-table";

import { Table, useTable } from "./components/Table";
import { useGetUsers } from "./http";
import type { User } from "./http/responses";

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
  const { data, isPending } = useGetUsers();

  const table = useTable({ data: data ?? [], columns: UserTableColumns });

  return <>{isPending ? <Spinner /> : <Table table={table} />}</>;
};

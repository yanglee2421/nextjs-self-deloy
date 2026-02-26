"use client";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableHead,
  TableHeader,
  TableFooter,
  TableBody,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import type { User } from "@/db/schema";
import { Checkbox } from "@/components/ui/checkbox";

const columnHelper = createColumnHelper<User>();
const columns = [
  columnHelper.accessor("id", {}),
  columnHelper.accessor("phone", {}),
  columnHelper.accessor("balance", {}),
  columnHelper.accessor("create_time", {
    cell: ({ getValue }) => {
      return new Date(getValue()).toLocaleString();
    },
  }),
  columnHelper.accessor("real_name", {}),
  columnHelper.accessor("status", {
    cell: ({ getValue }) => {
      return <Checkbox checked={getValue()} aria-readonly />;
    },
  }),
  columnHelper.accessor("update_time", {
    cell: ({ getValue }) => {
      return new Date(getValue()).toLocaleString();
    },
  }),
  columnHelper.accessor("nickname", {}),
];

type UserTableProps = {
  data: User[];
  total: number;
};

export const UserTable = (props: UserTableProps) => {
  "use no memo";

  const table = useReactTable({
    getCoreRowModel: getCoreRowModel(),
    columns,
    data: props.data,
  });

  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                {header.isPlaceholder ||
                  flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {cell.getIsPlaceholder() ||
                  flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
      <TableFooter></TableFooter>
    </Table>
  );
};

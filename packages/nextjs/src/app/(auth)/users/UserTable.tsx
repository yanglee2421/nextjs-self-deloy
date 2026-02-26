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
import React from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Delete,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUserAction } from "@/shared/server/action";

type Row = Omit<User, "password">;

const columnHelper = createColumnHelper<Row>();
const columns = [
  columnHelper.accessor("id", {
    cell: ({ getValue }) => {
      return <Link href={`/users/${getValue()}`}>#{getValue()}</Link>;
    },
  }),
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
  columnHelper.display({
    id: "action",
    cell: ({ row }) => {
      return <DeleteCell id={row.getValue("id")} />;
    },
  }),
];

const DeleteCell = ({ id }: { id: number }) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (id: number) => {
      const result = await deleteUserAction(id);

      return result;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return (
    <Button
      onClick={() => {
        mutation.mutate(id);
      }}
      disabled={mutation.isPending}
      className="bg-destructive"
    >
      <Delete />
    </Button>
  );
};

type UserTableProps = {
  data: Row[];
  total: number;
  isPending?: boolean;
  isError?: boolean;
  error?: React.ReactNode;
  pageIndex: number;
  pageSize: number;
  onPageIndexChange: (pageIndex: number) => void;
  onPageSizeChange: (pageSize: number) => void;
};

export const UserTable = (props: UserTableProps) => {
  "use no memo";

  const table = useReactTable({
    getCoreRowModel: getCoreRowModel(),
    columns,
    data: props.data,
    getRowId: (row) => row.id.toString(),
  });

  const renderRows = () => {
    if (props.isPending) {
      return (
        <TableRow>
          <TableCell
            colSpan={table.getAllLeafColumns().length}
            className="py-4 text-center"
          >
            加载中...
          </TableCell>
        </TableRow>
      );
    }

    if (props.isError) {
      return (
        <TableRow>
          <TableCell
            colSpan={table.getAllLeafColumns().length}
            className="py-4 text-center"
          >
            {props.error}
          </TableCell>
        </TableRow>
      );
    }

    if (!props.data.length) {
      return (
        <TableRow>
          <TableCell
            colSpan={table.getAllLeafColumns().length}
            className="py-4 text-center"
          >
            暂无数据
          </TableCell>
        </TableRow>
      );
    }

    return table.getRowModel().rows.map((row) => (
      <TableRow key={row.id}>
        {row.getVisibleCells().map((cell) => (
          <TableCell key={cell.id}>
            {cell.getIsPlaceholder() ||
              flexRender(cell.column.columnDef.cell, cell.getContext())}
          </TableCell>
        ))}
      </TableRow>
    ));
  };

  return (
    <>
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
        <TableBody>{renderRows()}</TableBody>
        <TableFooter>
          {table.getFooterGroups().map((headerGroup) => (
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
        </TableFooter>
      </Table>
      <div className="flex items-center justify-between px-4">
        <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="flex w-full items-center gap-8 lg:w-fit">
          <div className="hidden items-center gap-2 lg:flex">
            <Label htmlFor="rows-per-page" className="text-sm font-medium">
              Rows per page
            </Label>
            <Select
              value={`${props.pageSize}`}
              onValueChange={(value) => {
                props.onPageSizeChange(Number(value));
              }}
            >
              <SelectTrigger size="sm" className="w-20" id="rows-per-page">
                <SelectValue placeholder={props.pageSize} />
              </SelectTrigger>
              <SelectContent side="top">
                {[20, 30, 40, 50].map((pageSize) => (
                  <SelectItem key={pageSize} value={`${pageSize}`}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex w-fit items-center justify-center text-sm font-medium">
            Page {props.pageIndex + 1} of{" "}
            {Math.ceil(props.total / props.pageSize)}
          </div>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => props.onPageIndexChange(0)}
              disabled={props.pageIndex === 0}
            >
              <span className="sr-only">Go to first page</span>
              <ChevronsLeft />
            </Button>
            <Button
              variant="outline"
              className="size-8"
              size="icon"
              onClick={() => props.onPageIndexChange(props.pageIndex - 1)}
              disabled={props.pageIndex === 0}
            >
              <span className="sr-only">Go to previous page</span>
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              className="size-8"
              size="icon"
              onClick={() => props.onPageIndexChange(props.pageIndex + 1)}
              disabled={
                props.pageIndex >= Math.ceil(props.total / props.pageSize) - 1
              }
            >
              <span className="sr-only">Go to next page</span>
              <ChevronRight />
            </Button>
            <Button
              variant="outline"
              className="hidden size-8 lg:flex"
              size="icon"
              onClick={() =>
                props.onPageIndexChange(
                  Math.ceil(props.total / props.pageSize) - 1,
                )
              }
              disabled={
                props.pageIndex >= Math.ceil(props.total / props.pageSize) - 1
              }
            >
              <span className="sr-only">Go to last page</span>
              <ChevronsRight />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

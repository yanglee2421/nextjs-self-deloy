"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { User } from "@/db/schema";
import { deleteUserAction } from "@/shared/server/action";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Trash } from "lucide-react";
import Link from "next/link";
import React from "react";

type Row = Omit<User, "password">;

const columnHelper = createColumnHelper<Row>();
const columns = [
  columnHelper.accessor("id", {
    header: "ID",
    cell: ({ getValue }) => {
      return <Link href={`/users/${getValue()}`}>#{getValue()}</Link>;
    },
  }),
  columnHelper.accessor("phone", {
    header: "手机号",
    cell: ({ getValue, row }) => {
      return (
        <Button variant={"link"} asChild className="p-0">
          <Link href={`/users/${row.id}`}>{getValue()}</Link>
        </Button>
      );
    },
  }),
  columnHelper.accessor("real_name", {
    header: "实名",
  }),
  columnHelper.accessor("nickname", {
    header: "昵称",
  }),
  columnHelper.accessor("balance", {
    header: "余额",
  }),

  columnHelper.accessor("status", {
    header: "状态",
    cell: ({ getValue }) => {
      return <Checkbox checked={getValue()} aria-readonly />;
    },
  }),
  columnHelper.accessor("create_time", {
    header: "创建时间",
    cell: ({ getValue }) => {
      return (
        <HoverCard>
          <HoverCardTrigger>
            {new Date(getValue()).toLocaleDateString()}
          </HoverCardTrigger>
          <HoverCardContent>
            {new Date(getValue()).toLocaleString("zh-CN", {
              dateStyle: "full",
              timeStyle: "medium",
            })}
          </HoverCardContent>
        </HoverCard>
      );
    },
  }),
  columnHelper.accessor("update_time", {
    header: "更新时间",
    cell: ({ getValue }) => {
      return (
        <HoverCard>
          <HoverCardTrigger>
            {new Date(getValue()).toLocaleDateString()}
          </HoverCardTrigger>
          <HoverCardContent>
            {new Date(getValue()).toLocaleString("zh-CN", {
              dateStyle: "full",
              timeStyle: "medium",
            })}
          </HoverCardContent>
        </HoverCard>
      );
    },
  }),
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

  const renderIcon = () => {
    if (mutation.isPending) {
      return <Spinner />;
    }

    return <Trash />;
  };

  return (
    <Button
      onClick={() => {
        mutation.mutate(id);
      }}
      disabled={mutation.isPending}
      variant={"outline"}
      size={"icon"}
    >
      {renderIcon()}
    </Button>
  );
};

type UserTableProps = {
  data: Row[];
  total: number;
  isPending?: boolean;
  isError?: boolean;
  error?: React.ReactNode;
};

export const UserTable = (props: UserTableProps) => {
  "use no memo";

  const table = useReactTable({
    getCoreRowModel: getCoreRowModel(),
    columns,
    data: props.data,
    getRowId: (row) => row.id.toString(),
    initialState: {
      columnVisibility: {
        id: false,
      },
    },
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
    <Table>
      <TableHeader className="bg-muted">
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
    </Table>
  );
};

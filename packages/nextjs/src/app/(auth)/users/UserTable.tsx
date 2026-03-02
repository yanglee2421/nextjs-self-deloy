"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Trash,
} from "lucide-react";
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
          <Link href={`/users/${row.id}`}>#{getValue()}</Link>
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
    <>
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
      <div className="flex items-center justify-between border-t px-4 py-3">
        <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
          {table.getFilteredSelectedRowModel().rows.length} /{" "}
          {table.getFilteredRowModel().rows.length} 行已选择。
        </div>
        <div className="flex w-full items-center gap-8 lg:w-fit">
          <div className="hidden items-center gap-2 lg:flex">
            <Label htmlFor="rows-per-page" className="text-sm font-medium">
              每页行数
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
            {props.pageIndex + 1} / {Math.ceil(props.total / props.pageSize)}
          </div>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => props.onPageIndexChange(0)}
              disabled={props.pageIndex === 0}
            >
              <span className="sr-only">第一页</span>
              <ChevronsLeft />
            </Button>
            <Button
              variant="outline"
              className="size-8"
              size="icon"
              onClick={() => props.onPageIndexChange(props.pageIndex - 1)}
              disabled={props.pageIndex === 0}
            >
              <span className="sr-only">上一页</span>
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
              <span className="sr-only">下一页</span>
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
              <span className="sr-only">尾页</span>
              <ChevronsRight />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

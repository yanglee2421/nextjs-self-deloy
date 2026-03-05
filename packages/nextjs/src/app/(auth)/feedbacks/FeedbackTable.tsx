"use client";
import { DateCell } from "@/components/DateCell";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { UserFeedback } from "@/db/schema";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import React from "react";

const columnHelper = createColumnHelper<UserFeedback>();
const columns = [
  columnHelper.accessor("cabinet_id", {
    header: "充电柜ID",
  }),
  columnHelper.accessor("content", {
    header: "反馈内容",
  }),
  columnHelper.accessor("create_time", {
    header: "创建时间",
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return null;

      return <DateCell date={new Date(value)} />;
    },
  }),
  columnHelper.accessor("id", {
    header: "ID",
  }),
  columnHelper.accessor("order_id", {
    header: "订单ID",
  }),
  columnHelper.accessor("reply_content", {
    header: "回复内容",
  }),
  columnHelper.accessor("socket_id", {
    header: "充电接口ID",
  }),
  columnHelper.accessor("status", {
    header: "状态",
  }),
  columnHelper.accessor("user_id", {
    header: "用户ID",
  }),
];

type FeedbackTableProps = {
  data: UserFeedback[];
  total: number;
  isPending?: boolean;
  isError?: boolean;
  error?: React.ReactNode;
};

export const FeedbackTable = (props: FeedbackTableProps) => {
  "use no memo";

  const data = React.useMemo(() => props.data, [props.data]);

  const table = useReactTable({
    getCoreRowModel: getCoreRowModel(),
    columns,
    data,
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

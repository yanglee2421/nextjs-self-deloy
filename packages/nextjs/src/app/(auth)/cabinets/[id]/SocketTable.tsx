"use client";
import { DateCell } from "@/components/DateCell";
import { SpinnerWrapper } from "@/components/SpinnerWrapper";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ChargingSocket } from "@/db/schema";
import { deleteSocketAction } from "@/shared/server/action";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Trash } from "lucide-react";
import React from "react";
import { toast } from "sonner";

const columnHelper = createColumnHelper<ChargingSocket>();
const columns = [
  columnHelper.accessor("cabinet_id", {
    header: "所属充电柜ID",
  }),
  columnHelper.accessor("create_time", {
    header: "创建时间",
    cell: ({ getValue }) => {
      const value = getValue();
      return <DateCell date={new Date(value)} />;
    },
  }),
  columnHelper.accessor("fault_note", {
    header: "故障备注",
  }),
  columnHelper.accessor("id", {
    header: "ID",
  }),
  columnHelper.accessor("last_used_time", {
    header: "上次使用时间",
    cell: ({ getValue }) => {
      const value = getValue();
      return value && <DateCell date={new Date(value)} />;
    },
  }),
  columnHelper.accessor("rated_current", {
    header: "额定电流",
  }),
  columnHelper.accessor("rated_power", {
    header: "额定功率",
  }),
  columnHelper.accessor("rated_voltage", {
    header: "额定电压",
  }),
  columnHelper.accessor("socket_code", {
    header: "充电接口编号",
  }),
  columnHelper.accessor("socket_type", {
    header: "充电接口类型",
  }),
  columnHelper.accessor("status", {
    header: "状态",
  }),
  columnHelper.accessor("update_time", {
    header: "更新时间",
    cell: ({ getValue }) => {
      const value = getValue();
      return <DateCell date={new Date(value)} />;
    },
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    cell: ({ row }) => {
      const id = row.original.id;
      return <DeleteCell socketId={id} />;
    },
  }),
];

type DeleteCellProps = {
  socketId: number;
};

const DeleteCell = (props: DeleteCellProps) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (socketId: number) => {
      return deleteSocketAction(socketId);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sockets"] });
    },
  });

  return (
    <Button
      variant={"outline"}
      size={"icon"}
      onClick={() => mutation.mutate(props.socketId)}
      disabled={mutation.isPending}
    >
      <SpinnerWrapper isLoading={mutation.isPending}>
        <Trash />
      </SpinnerWrapper>
    </Button>
  );
};

type SocketTableProps = {
  data: ChargingSocket[];
  total: number;
  isPending?: boolean;
  isError?: boolean;
  error?: React.ReactNode;
};

export const SocketTable = (props: SocketTableProps) => {
  "use no memo";

  const table = useReactTable({
    getCoreRowModel: getCoreRowModel(),
    columns,
    data: props.data,
    getRowId: (row) => row.id.toString(),
    initialState: {
      columnVisibility: {
        id: false,
        cabinet_id: false,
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

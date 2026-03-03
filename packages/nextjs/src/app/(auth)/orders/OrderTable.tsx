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
import { type ChargingOrder } from "@/db/schema";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper<ChargingOrder>();
const columns = [
  columnHelper.accessor("cabinet_id", {
    header: "充电柜ID",
  }),
  columnHelper.accessor("create_time", {
    header: "创建时间",
  }),
  columnHelper.accessor("end_time", {
    header: "结束时间",
  }),
  columnHelper.accessor("id", {
    header: "ID",
  }),
  columnHelper.accessor("order_status", {
    header: "订单状态",
  }),
  columnHelper.accessor("paid_amount", {
    header: "已支付金额",
  }),
  columnHelper.accessor("payment_status", {
    header: "支付状态",
  }),
  columnHelper.accessor("socket_id", {
    header: "充电接口ID",
  }),
  columnHelper.accessor("start_time", {
    header: "开始时间",
  }),
  columnHelper.accessor("total_amount", {
    header: "总金额",
  }),
  columnHelper.accessor("total_kwh", {
    header: "总电量",
  }),
  columnHelper.accessor("user_id", {
    header: "用户ID",
  }),
  columnHelper.accessor("update_time", {
    header: "更新时间",
    cell: ({ getValue }) => {
      return <DateCell date={new Date(getValue())} />;
    },
  }),
];

type CabinetTableProps = {
  data: ChargingOrder[];
  total: number;
  isPending?: boolean;
  isError?: boolean;
  error?: React.ReactNode;
};

export const OrderTable = (props: CabinetTableProps) => {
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

"use client";
import { SpinnerWrapper } from "@/components/SpinnerWrapper";
import { TableButtonContainer } from "@/components/TableButtonContainer";
import { TableContainer } from "@/components/TableContainer";
import { TableFieldGrid } from "@/components/TableFieldGrid";
import { TablePagination } from "@/components/TablePagination";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePagination } from "@/shared/client/usePagination";
import { RefreshCcw } from "lucide-react";
import { OrderTable } from "./OrderTable";

export const OrderList = () => {
  const { pageIndex, pageSize, setPageIndex, setPageSize } = usePagination();

  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>充电柜列表</CardTitle>
        <CardDescription>
          这里展示了系统中的充电柜信息，可以进行查看和管理
        </CardDescription>
        <CardAction>
          <Button variant={"outline"} size={"icon"}>
            <SpinnerWrapper>
              <RefreshCcw />
            </SpinnerWrapper>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form action="">
          <TableFieldGrid></TableFieldGrid>
        </form>
      </CardContent>
      <TableButtonContainer></TableButtonContainer>
      <TableContainer
        footer={
          <TablePagination
            pageIndex={pageIndex}
            pageSize={pageSize}
            onPageIndexChange={setPageIndex}
            onPageSizeChange={setPageSize}
            total={0}
          />
        }
      >
        <OrderTable data={[]} total={0} />
      </TableContainer>
    </Card>
  );
};

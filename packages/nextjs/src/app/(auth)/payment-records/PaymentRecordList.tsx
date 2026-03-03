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
import { useForm } from "@tanstack/react-form";
import { RefreshCcw, RotateCcw, Search } from "lucide-react";
import React from "react";
import { PaymentRecordTable } from "./PaymentRecordTable";

export const PaymentRecordList = () => {
  const formId = React.useId();

  const { pageIndex, pageSize, setPageIndex, setPageSize } = usePagination();

  const form = useForm({});

  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>支付历史</CardTitle>
        <CardDescription></CardDescription>
        <CardAction>
          <Button size={"icon"} variant={"outline"}>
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
      <TableButtonContainer>
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
        >
          {([canSubmit, isSubmitting]) => (
            <Button type="submit" form={formId} disabled={!canSubmit}>
              <SpinnerWrapper isLoading={isSubmitting}>
                <Search />
              </SpinnerWrapper>
              搜索
            </Button>
          )}
        </form.Subscribe>
        <Button variant={"secondary"} type="reset" form={formId}>
          <RotateCcw />
          重置
        </Button>
      </TableButtonContainer>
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
        <PaymentRecordTable data={[]} total={0} />
      </TableContainer>
    </Card>
  );
};

"use client";
import { DateRangePicker } from "@/components/DateRangePicker";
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
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePagination } from "@/shared/client/usePagination";
import { readOrderList } from "@/shared/server/action";
import { useField, useForm } from "@tanstack/react-form";
import { useQuery } from "@tanstack/react-query";
import { RefreshCcw, RotateCcw, Search } from "lucide-react";
import React from "react";
import { z } from "zod";
import { OrderTable } from "./OrderTable";

const calculateOrderStatus = (status: string) => {
  switch (status) {
    case "pending":
    case "in_progress":
    case "completed":
    case "cancelled":
      return status;
    default:
      return "";
  }
};

const calculatePayload = ({
  pageIndex,
  pageSize,
  startDate,
  endDate,
  orderStatus,
}: {
  pageIndex: number;
  pageSize: number;
  startDate: Date | null;
  endDate: Date | null;
  orderStatus: string;
  orderSn: string;
}): Parameters<typeof readOrderList> => {
  return [
    {
      pageIndex,
      pageSize,
      startDate: startDate ? startDate.toISOString() : undefined,
      endDate: endDate ? endDate.toISOString() : undefined,
      orderStatus: calculateOrderStatus(orderStatus),
    },
  ];
};

const formSchema = z.object({
  startDate: z.date().nullable(),
  endDate: z.date().nullable(),
  orderStatus: z.string(),
  orderSn: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export const OrderList = () => {
  const [startDate, setStartDate] = React.useState<Date | null>(null);
  const [endDate, setEndDate] = React.useState<Date | null>(null);
  const [orderStatus, setOrderStatus] = React.useState("");
  const [orderSn, setOrderSn] = React.useState("");

  const formId = React.useId();

  const { pageIndex, pageSize, setPageIndex, setPageSize } = usePagination();

  const form = useForm({
    defaultValues: {
      startDate: null,
      endDate: null,
      orderStatus: "",
      orderSn: "",
    } as FormValues,
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      setPageIndex(0);
      setStartDate(value.startDate);
      setEndDate(value.endDate);
      setOrderStatus(value.orderStatus);
      setOrderSn(value.orderSn);
    },
  });

  const payload = calculatePayload({
    pageIndex,
    pageSize,
    startDate,
    endDate,
    orderStatus,
    orderSn,
  });

  const query = useQuery({
    queryKey: ["orders", payload],
    queryFn: async () => {
      return readOrderList(...payload);
    },
  });

  const endDateField = useField({
    form,
    name: "endDate",
  });

  const rows = query.data?.rows || [];
  const total = query.data?.total || 0;

  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>订单列表</CardTitle>
        <CardDescription>
          这里展示了系统中的充电订单信息，可以进行查看和管理
        </CardDescription>
        <CardAction>
          <Button
            variant={"outline"}
            size={"icon"}
            disabled={query.isRefetching}
            onClick={() => query.refetch()}
          >
            <SpinnerWrapper isLoading={query.isRefetching}>
              <RefreshCcw />
            </SpinnerWrapper>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form
          id={formId}
          onSubmit={(e) => {
            e.stopPropagation();
            e.preventDefault();
            form.handleSubmit();
          }}
          onReset={() => {
            form.reset();
          }}
          noValidate
        >
          <TableFieldGrid>
            <form.Field name="orderSn">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>订单号</FieldLabel>
                    <Input
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      placeholder="搜索订单号"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="orderStatus">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>订单状态</FieldLabel>
                    <Select
                      value={field.state.value || "all"}
                      onValueChange={field.handleChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="订单状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>订单状态</SelectLabel>
                          <SelectItem value="all">全部</SelectItem>
                          <SelectItem value="pending">待处理</SelectItem>
                          <SelectItem value="in_progress">进行中</SelectItem>
                          <SelectItem value="completed">已完成</SelectItem>
                          <SelectItem value="cancelled">已取消</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="startDate">
              {(field) => {
                return (
                  <Field>
                    <FieldLabel>开始时间</FieldLabel>
                    <DateRangePicker
                      value={{
                        from: field.state.value || void 0,
                        to: endDateField.state.value || void 0,
                      }}
                      onValueChange={(value) => {
                        console.log("onValueChange");

                        field.handleChange(value?.from || null);
                        endDateField.handleChange(value?.to || null);
                      }}
                    />
                    <FieldError />
                  </Field>
                );
              }}
            </form.Field>
          </TableFieldGrid>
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
            total={total}
          />
        }
      >
        <OrderTable data={rows} total={total} />
      </TableContainer>
    </Card>
  );
};

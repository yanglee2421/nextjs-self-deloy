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
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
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
import { readPaymentRecordList } from "@/shared/server/action";
import { useForm } from "@tanstack/react-form";
import { useQuery } from "@tanstack/react-query";
import { RefreshCcw, RotateCcw, Search } from "lucide-react";
import React from "react";
import { z } from "zod";
import { PaymentRecordTable } from "./PaymentRecordTable";

const calculatePaymentStatus = (value: string) => {
  switch (value) {
    case "pending":
    case "paid":
    case "failed":
    case "refunded":
      return value;
    default:
      return;
  }
};

const calculatePayload = ({
  pageIndex,
  pageSize,
  paymentStatus,
}: {
  pageIndex: number;
  pageSize: number;
  paymentStatus: string;
}): Parameters<typeof readPaymentRecordList> => {
  return [
    {
      pageIndex,
      pageSize,
      paymentStatus: calculatePaymentStatus(paymentStatus),
    },
  ];
};

const formSchema = z.object({
  paymentStatus: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export const PaymentRecordList = () => {
  const [paymentStatus, setPaymentStatus] = React.useState("");

  const formId = React.useId();

  const { pageIndex, pageSize, setPageIndex, setPageSize } = usePagination();

  const form = useForm({
    defaultValues: {
      paymentStatus: "",
    } as FormValues,
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      setPageIndex(0);
      setPaymentStatus(value.paymentStatus);
    },
  });

  const payload = calculatePayload({ pageIndex, pageSize, paymentStatus });

  const query = useQuery({
    queryKey: ["payment-record-list", payload],
    queryFn: async () => {
      return readPaymentRecordList(...payload);
    },
  });

  const rows = query.data?.rows || [];
  const total = query.data?.total || 0;

  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>支付历史</CardTitle>
        <CardDescription></CardDescription>
        <CardAction>
          <Button
            size={"icon"}
            variant={"outline"}
            disabled={query.isPending}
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
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          onReset={() => {
            form.reset();
          }}
        >
          <TableFieldGrid>
            <form.Field name="paymentStatus">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>支付状态</FieldLabel>
                    <Select
                      value={field.state.value}
                      onValueChange={field.handleChange}
                      aria-invalid={isInvalid}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="请选择支付状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>支付状态</SelectLabel>
                          <SelectItem value="all">全部</SelectItem>
                          <SelectItem value="pending">待支付</SelectItem>
                          <SelectItem value="paid">已支付</SelectItem>
                          <SelectItem value="failed">支付失败</SelectItem>
                          <SelectItem value="refunded">已退款</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FieldError errors={field.state.meta.errors} />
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
        <PaymentRecordTable data={rows} total={total} />
      </TableContainer>
    </Card>
  );
};

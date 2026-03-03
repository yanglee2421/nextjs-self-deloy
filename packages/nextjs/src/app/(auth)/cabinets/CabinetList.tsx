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
import { readCabinetList } from "@/shared/server/action";
import { useForm } from "@tanstack/react-form";
import { useQuery } from "@tanstack/react-query";
import { Plus, RefreshCcw, RotateCcw, Search } from "lucide-react";
import Link from "next/link";
import React from "react";
import { z } from "zod";
import { CabinetTable } from "./CabinetTable";

type FormValues = z.infer<typeof formSchema>;

const formSchema = z.object({
  status: z.enum(["available", "maintenance", "fault", ""]),
  cabinet_code: z.string(),
  province: z.string(),
  city: z.string(),
  district: z.string(),
  detail_address: z.string(),
  longitude: z.string(),
  latitude: z.string(),
});

const calcualteStatus = (status: string) => {
  switch (status) {
    case "available":
    case "maintenance":
    case "fault":
      return status;
    case "":
    default:
      return "";
  }
};

const calculatePayload = (
  pageIndex: number,
  pageSize: number,
  cabinet_code: string,
  status: string,
): Parameters<typeof readCabinetList> => {
  return [
    {
      pageIndex,
      pageSize,
      cabinet_code,
      status: calcualteStatus(status),
    },
  ];
};

export const CabinetList = () => {
  const [status, setStatus] = React.useState("");
  const [cabinet_code, setCabinetCode] = React.useState("");

  const formId = React.useId();

  const { pageIndex, pageSize, setPageIndex, setPageSize } = usePagination();

  const form = useForm({
    defaultValues: {
      status: "",
      cabinet_code: "",
      province: "",
      city: "",
      district: "",
      detail_address: "",
      longitude: "",
      latitude: "",
    } as FormValues,
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      setPageIndex(0);
      setCabinetCode(value.cabinet_code);
      setStatus(value.status);
    },
  });

  const payload = calculatePayload(pageIndex, pageSize, cabinet_code, status);

  const query = useQuery({
    queryKey: ["cabinets", payload],
    queryFn: async () => {
      return readCabinetList(...payload);
    },
  });

  const data = query.data?.rows || [];
  const total = query.data?.total || 0;

  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>充电柜列表</CardTitle>
        <CardDescription>
          这里展示了系统中的充电柜信息，可以进行查看和管理
        </CardDescription>
        <CardAction>
          <Button
            variant={"outline"}
            size={"icon"}
            onClick={() => {
              query.refetch();
            }}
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
        >
          <TableFieldGrid>
            <form.Field name="cabinet_code">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>充电柜编号</FieldLabel>
                    <Input
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      placeholder="搜索充电柜编号"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="status">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>充电柜状态</FieldLabel>
                    <Select
                      value={field.state.value || "all"}
                      onValueChange={(value) =>
                        field.handleChange(calcualteStatus(value))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="充电柜状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>充电柜状态</SelectLabel>
                          <SelectItem value="all">全部</SelectItem>
                          <SelectItem value="available">可用</SelectItem>
                          <SelectItem value="maintenance">维护中</SelectItem>
                          <SelectItem value="fault">损坏</SelectItem>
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
        <Button type="reset" form={formId} variant={"secondary"}>
          <RotateCcw />
          重置
        </Button>
        <Button asChild variant={"outline"} className="sm:ms-auto">
          <Link href="/cabinets/new">
            <Plus />
            新增充电柜
          </Link>
        </Button>
      </TableButtonContainer>
      <TableContainer
        footer={
          <TablePagination
            pageIndex={pageIndex}
            pageSize={pageSize}
            total={total}
            onPageIndexChange={setPageIndex}
            onPageSizeChange={setPageSize}
          />
        }
      >
        <CabinetTable data={data} total={total} />
      </TableContainer>
    </Card>
  );
};

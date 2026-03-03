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
import { useForm } from "@tanstack/react-form";
import { Plus, RefreshCcw, RotateCcw, Search } from "lucide-react";
import Link from "next/link";
import React from "react";
import z from "zod";
import { SocketTable } from "./SocketTable";

const formSchema = z.object({
  cabinet_id: z.number(),
  socket_code: z.string(),
  status: z.enum(["all", "available", "maintenance", "fault", "in_use"]),
});

export const SocketList = () => {
  const formId = React.useId();

  const { pageIndex, pageSize, setPageIndex, setPageSize } = usePagination();

  const form = useForm({
    defaultValues: {
      cabinet_id: 0,
      socket_code: "",
      status: "all",
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async () => {},
  });

  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>插座列表</CardTitle>
        <CardDescription>插座列表</CardDescription>
        <CardAction>
          <Button size={"icon"} variant={"outline"}>
            <SpinnerWrapper>
              <RefreshCcw />
            </SpinnerWrapper>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <TableFieldGrid>
            <form.Field name="socket_code">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>插座编号</FieldLabel>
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
                    <FieldLabel>插座状态</FieldLabel>
                    <Select
                      value={field.state.value}
                      onValueChange={field.handleChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="插座状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>插座状态</SelectLabel>
                          <SelectItem value="all">全部</SelectItem>
                          <SelectItem value="available">可用</SelectItem>
                          <SelectItem value="in_use">使用中</SelectItem>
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
        <Button variant={"secondary"} type="reset" form={formId}>
          <RotateCcw />
          重置
        </Button>
        <Button asChild className="sm:ms-auto" variant={"outline"}>
          <Link href="/sockets/new">
            <Plus />
            新增插座
          </Link>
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
        <SocketTable data={[]} total={0} />
      </TableContainer>
    </Card>
  );
};

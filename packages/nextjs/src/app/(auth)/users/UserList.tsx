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
import { usePagination } from "@/shared/client/usePagination";
import { getUsersAction } from "@/shared/server/action";
import { useForm } from "@tanstack/react-form";
import { useQuery } from "@tanstack/react-query";
import { Plus, RefreshCcw, RotateCcw, Search } from "lucide-react";
import Link from "next/link";
import React from "react";
import { z } from "zod";
import { zhCN } from "zod/locales";
import { UserTable } from "./UserTable";

z.config(zhCN());

const formSchema = z.object({
  phone: z.string().max(11),
});

export const UserList = () => {
  const [phone, setPhone] = React.useState("");

  const formId = React.useId();

  const { pageIndex, pageSize, setPageIndex, setPageSize } = usePagination();

  const form = useForm({
    defaultValues: {
      phone: "",
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      setPhone(value.phone);
      setPageIndex(0);
    },
  });

  const query = useQuery({
    queryKey: ["users", { phone, pageIndex, pageSize }],
    queryFn: async () => {
      return getUsersAction({ phone, pageIndex, pageSize });
    },
  });

  const users = query.data?.rows ?? [];
  const total = query.data?.total ?? 0;

  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>用户管理</CardTitle>
        <CardDescription>管理系统中的用户信息</CardDescription>
        <CardAction>
          <Button
            disabled={query.isRefetching}
            onClick={() => {
              query.refetch();
            }}
            variant={"outline"}
            size={"icon"}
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
            <form.Field name="phone">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>手机号</FieldLabel>
                    <Input
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      placeholder="搜索手机号"
                    />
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
        <Button asChild variant={"outline"} className="sm:ms-auto">
          <Link href="/users/new">
            <Plus />
            新增用户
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
            total={total}
          />
        }
      >
        <UserTable data={users} total={total} />
      </TableContainer>
    </Card>
  );
};

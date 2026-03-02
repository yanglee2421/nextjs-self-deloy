"use client";
import { SpinnerWrapper } from "@/components/SpinnerWrapper";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUsersAction } from "@/shared/server/action";
import { useQuery } from "@tanstack/react-query";
import { Plus, RefreshCcw } from "lucide-react";
import Link from "next/link";
import React from "react";
import { UserFilterForm } from "./UserFilterForm";
import { UserTable } from "./UserTable";

export const UserPage = () => {
  const [phone, setPhone] = React.useState("");
  const [pageIndex, setPageIndex] = React.useState(0);
  const [pageSize, setPageSize] = React.useState(20);

  const query = useQuery({
    queryKey: ["users", { phone, pageIndex, pageSize }],
    queryFn: async () => {
      return getUsersAction({ phone, pageIndex, pageSize });
    },
  });

  const users = query.data?.rows ?? [];
  const total = query.data?.total ?? 0;

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>用户管理</CardTitle>
          <CardDescription>管理系统中的用户信息</CardDescription>
        </CardHeader>
        <CardContent>
          <UserFilterForm
            onSubmit={(values) => {
              setPhone(values.phone);
            }}
          />
        </CardContent>
      </Card>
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
          <Button asChild>
            <Link href="/users/new">
              <Plus />
              新增用户
            </Link>
          </Button>
        </CardContent>
        <div className="w-full overflow-x-auto border-t">
          <UserTable
            data={users}
            total={total}
            pageIndex={pageIndex}
            pageSize={pageSize}
            onPageIndexChange={setPageIndex}
            onPageSizeChange={setPageSize}
          />
        </div>
      </Card>
    </>
  );
};

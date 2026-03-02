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
import { Plus, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { CabinetTable } from "./CabinetTable";
import { FilterForm } from "./FilterForm";
import { TablePagination } from "./TablePagination";

export const CabinetPage = () => {
  return (
    <div className="space-y-4">
      <Card>
        <CardContent>
          <FilterForm />
        </CardContent>
      </Card>
      <Card className="pb-0">
        <CardHeader>
          <CardTitle>充电柜列表</CardTitle>
          <CardDescription>
            这里展示了系统中的充电柜信息，可以进行查看和管理
          </CardDescription>
          <CardAction>
            <Button variant={"outline"}>
              <SpinnerWrapper>
                <RefreshCcw />
              </SpinnerWrapper>
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/cabinets/new">
              <Plus />
              新增充电柜
            </Link>
          </Button>
        </CardContent>
        <div>
          <div className="w-full overflow-x-auto">
            <CabinetTable data={[]} total={20} />
          </div>
          <TablePagination
            pageIndex={0}
            pageSize={20}
            total={20}
            onPageIndexChange={() => {}}
            onPageSizeChange={() => {}}
          />
        </div>
      </Card>
    </div>
  );
};

"use client";
import { ModeToggle } from "@/components/theme";
import type { UserView } from "@/db/schema";
import { AuthContext } from "@/shared/client/AuthContext";
import { usePathname } from "next/navigation";
import React from "react";
import { AppSidebar } from "../AppSidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { Separator } from "../ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "../ui/sidebar";

type SegmentProps = {
  segment: string;
};

const Segment = ({ segment }: SegmentProps) => {
  switch (segment) {
    case "new":
      return "新增";
    case "edit":
      return "编辑";
    case "users":
      return "用户列表";
    case "cabinets":
      return "充电柜列表";
    case "feedbacks":
      return "用户反馈";
    case "payment-records":
      return "支付历史";
    case "orders":
      return "订单列表";
    case "sockets":
      return "插座列表";
    default:
      return segment;
  }
};

const AppBreadcrumb = () => {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {segments.map((segment, index) => {
          const isLast = Object.is(index + 1, segments.length);
          const href = `/${segments.slice(0, index + 1).join("/")}`;

          return (
            <React.Fragment key={href}>
              <BreadcrumbItem className="hidden md:block">
                {isLast ? (
                  <BreadcrumbPage>
                    <Segment segment={segment} />
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={href}>
                    <Segment segment={segment} />
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {isLast || <BreadcrumbSeparator className="hidden md:block" />}
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

type DashboardLayoutProps = React.PropsWithChildren<{
  user: UserView;
}>;

export const DashboardLayout = (props: DashboardLayoutProps) => {
  return (
    <AuthContext value={{ user: props.user }}>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0">
          <header className="bg-background sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <AppBreadcrumb />
            <div className="mx-auto"></div>
            <ModeToggle />
          </header>
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            {props.children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </AuthContext>
  );
};

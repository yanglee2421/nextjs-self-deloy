"use client";
import { SearchForm } from "@/components/search-form";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { VersionSwitcher } from "@/components/version-switcher";
import { AuthContext } from "@/shared/client/AuthContext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { NavUser } from "./NavUser";

// This is sample data.
const data = {
  versions: ["1.0.1", "2.0.0-beta1"],
  navMain: [
    {
      title: "用户管理",
      url: "#",
      items: [
        {
          title: "用户列表",
          url: "/users",
        },
        {
          title: "新建用户",
          url: "/users/new",
        },
      ],
    },
    {
      title: "充电柜管理",
      url: "#",
      items: [
        {
          title: "充电柜列表",
          url: "/cabinets",
        },
        {
          title: "新增充电柜",
          url: "/cabinets/new",
        },
      ],
    },
    // {
    //   title: "插座管理",
    //   url: "#",
    //   items: [
    //     {
    //       title: "插座列表",
    //       url: "/sockets",
    //     },
    //     {
    //       title: "新增插座",
    //       url: "/sockets/new",
    //     },
    //   ],
    // },
    {
      title: "订单管理",
      url: "#",
      items: [
        {
          title: "订单列表",
          url: "/orders",
        },
      ],
    },
    {
      title: "支付管理",
      url: "#",
      items: [
        {
          title: "支付历史",
          url: "/payment-records",
        },
      ],
    },
    {
      title: "用户反馈",
      url: "#",
      items: [
        {
          title: "反馈列表",
          url: "/feedbacks",
        },
        {
          title: "新增反馈",
          url: "/feedbacks/new",
        },
      ],
    },
  ],
};

export const AppSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => {
  const pathname = usePathname();

  const { user } = React.use(AuthContext);

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={pathname === item.url}>
                      <Link href={item.url}>{item.title}</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            name: user?.nickname || `用户#${user?.id}`,
            email: user?.phone || "未提供手机号",
            avatar: "",
          }}
        />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};

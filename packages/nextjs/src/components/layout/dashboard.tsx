import React from "react";
import { AppSidebar } from "../AppSidebar";
import { SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import { ModeToggle } from "@/components/theme";

export const DashboardLayout = (props: React.PropsWithChildren) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main>
        <SidebarTrigger />
        <ModeToggle />
        {props.children}
      </main>
    </SidebarProvider>
  );
};

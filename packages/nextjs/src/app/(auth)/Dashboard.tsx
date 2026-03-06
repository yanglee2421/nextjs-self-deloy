import React from "react";
import { ChartAreaInteractive } from "./ChartArea";
import { DataTable } from "./DataTable";
import { SectionCards } from "./SectionCard";
import data from "./data.json";

type DashboardProps = {
  userCount: number;
  feedbackCount: number;
  orderCount: number;
  paymentRecordCount: number;
  cabinetCount: number;
};

export const Dashboard = (props: DashboardProps) => {
  return (
    <>
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards {...props} />
            <div className="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <DataTable data={data} />
          </div>
        </div>
      </div>

      <React.Activity mode="hidden">
        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
          <div className="bg-muted/50 aspect-video rounded-xl">
            用户总数：{props.userCount}
          </div>
          <div className="bg-muted/50 aspect-video rounded-xl">
            反馈总数：{props.feedbackCount}
          </div>
          <div className="bg-muted/50 aspect-video rounded-xl">
            订单总数：{props.orderCount}
          </div>
          <div className="bg-muted/50 aspect-video rounded-xl">
            支付记录总数：{props.paymentRecordCount}
          </div>
          <div className="bg-muted/50 aspect-video rounded-xl">
            充电柜总数：{props.cabinetCount}
          </div>
          <div className="bg-muted/50 aspect-video rounded-xl" />
        </div>
        <div className="bg-muted/50 min-h-dvh flex-1 rounded-xl md:min-h-min"></div>
      </React.Activity>
    </>
  );
};

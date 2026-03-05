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
    </>
  );
};

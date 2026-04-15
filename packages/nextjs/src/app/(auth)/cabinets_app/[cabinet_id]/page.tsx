import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface CustomBadgeProps {
  color?: "blue" | "green" | "sky" | "purple" | "red";
  children: React.ReactNode;
  className?: string;
}

const CustomBadge = ({ color, children, className }: CustomBadgeProps) => {
  switch (color) {
    case "blue":
      return (
        <Badge
          className={cn(
            "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
            className,
          )}
        >
          {children}
        </Badge>
      );
    case "green":
      return (
        <Badge
          className={cn(
            "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
            className,
          )}
        >
          {children}
        </Badge>
      );
    case "sky":
      return (
        <Badge
          className={cn(
            "bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
            className,
          )}
        >
          {children}
        </Badge>
      );
    case "purple":
      return (
        <Badge
          className={cn(
            "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
            className,
          )}
        >
          {children}
        </Badge>
      );
    case "red":
      return (
        <Badge
          className={cn(
            "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
            className,
          )}
        >
          {children}
        </Badge>
      );
    default:
      return <Badge className={className}>{children}</Badge>;
  }
};

export default function CabinetsAppPage() {
  const list = [
    {
      id: 1,
      title: "#01 智能仓",
      desc: "大功率快充专区",
      status: "normal",
      sockets: [
        { id: 1, status: "idle", label: "空闲" },
        { id: 2, status: "charging", label: "充电中" },
        { id: 3, status: "idle", label: "空闲" },
        { id: 4, status: "fault", label: "故障" },
        { id: 5, status: "idle", label: "空闲" },
        { id: 6, status: "charging", label: "充电中" },
      ],
    },
    {
      id: 2,
      title: "#02 标准仓",
      desc: "普通设备充电区",
      status: "normal",
      sockets: [
        { id: 1, status: "idle", label: "空闲" },
        { id: 2, status: "idle", label: "空闲" },
        { id: 3, status: "disabled", label: "禁用" },
        { id: 4, status: "idle", label: "空闲" },
      ],
    },
    {
      id: 3,
      title: "#03 临时仓",
      desc: "临时应急充电",
      status: "warning",
      sockets: [
        { id: 1, status: "charging", label: "充电中" },
        { id: 2, status: "charging", label: "充电中" },
      ],
    },
    {
      id: 4,
      title: "#04 备用仓",
      desc: "备用设备存放",
      status: "offline",
      sockets: [
        { id: 1, status: "offline", label: "离线" },
        { id: 2, status: "offline", label: "离线" },
        { id: 3, status: "offline", label: "离线" },
      ],
    },
  ];

  const socketStatusColorMap: Map<string, CustomBadgeProps["color"]> = new Map([
    ["idle", "blue"],
    ["charging", "green"],
    ["fault", "red"],
    ["disabled", "sky"],
    ["offline", "purple"],
  ]);

  return (
    <div className="p-6">
      <div></div>
      <h1>16351351</h1>
      <Separator className="my-3"></Separator>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {list.map((item, i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
              <CardAction>
                <CustomBadge color="green">正常</CustomBadge>
              </CardAction>
              <CardDescription>{item.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-1.5">
                {item.sockets.map((socket, index) => (
                  <CustomBadge
                    key={index}
                    className="w-full"
                    color={socketStatusColorMap.get(socket.status)}
                  >
                    {socket.label}
                  </CustomBadge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="mt-auto">
              <Button className="w-full" asChild>
                <Link href={`/cabinets_app/${i + 1}/${i}`}>查看</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

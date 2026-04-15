import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

export default function CabinetsAppPage() {
  const mockList = [
    {
      icon: "�",
      title: "一楼大厅 01号柜",
      desc: "公共手机充电专柜 - 前台管理",
    },
    {
      icon: "📱",
      title: "二楼会议室 02号柜",
      desc: "平板电脑专用充电柜 - 行政部",
    },
    {
      icon: "💻",
      title: "三楼办公区 03号柜",
      desc: "笔记本电脑充电柜 - IT部",
    },
    {
      icon: "⚡",
      title: "四楼休息区 04号柜",
      desc: "共享充电宝机柜 - 后勤部",
    },
    {
      icon: "⌚",
      title: "五楼健身房 05号柜",
      desc: "智能手环/手表充电 - 健身房前台",
    },
    {
      icon: "🛵",
      title: "负一楼车库 06号柜",
      desc: "电动车电池充电柜 - 物业处",
    },
  ];

  return (
    <div>
      <div></div>
      <div className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {mockList.map((item, i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle>
                {item.title}
                {item.icon}
              </CardTitle>
              <CardAction>
                <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                  正常
                </Badge>
              </CardAction>
              <CardDescription>{item.desc}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Button className="w-full" asChild>
                <Link href={`/cabinets_app/${i + 1}`}>查看</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

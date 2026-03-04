"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChargingCabinet } from "@/db/schema";
import { Edit } from "lucide-react";
import Link from "next/link";
import { SocketList } from "./SocketList";

const formatDateTime = (iso: string) => {
  return iso
    ? new Date(iso).toLocaleString("zh-CN", {
        dateStyle: "full",
        timeStyle: "medium",
      })
    : "";
};

type CabinetDetailProps = {
  data: ChargingCabinet;
};

export const CabinetDetail = (props: CabinetDetailProps) => {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>充电柜详情</CardTitle>
          <CardDescription>充电柜的基本信息</CardDescription>
          <CardAction>
            <Button size={"icon"} variant={"outline"} asChild>
              <Link href={`/cabinets/${props.data.id}/edit`}>
                <Edit />
              </Link>
            </Button>
          </CardAction>
        </CardHeader>
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>属性</TableHead>
              <TableHead>值</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>电柜编号:</TableCell>
              <TableCell>{props.data.cabinet_code}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>城市:</TableCell>
              <TableCell>{props.data.city}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>创建时间:</TableCell>
              <TableCell>{formatDateTime(props.data.create_time)}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>详细地址:</TableCell>
              <TableCell>{props.data.detail_address}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>区县:</TableCell>
              <TableCell>{props.data.district}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>纬度:</TableCell>
              <TableCell>{props.data.latitude}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>经度:</TableCell>
              <TableCell>{props.data.longitude}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>省份:</TableCell>
              <TableCell>{props.data.province}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>状态:</TableCell>
              <TableCell>{props.data.status}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>更新时间:</TableCell>
              <TableCell>{formatDateTime(props.data.update_time)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>
      <SocketList cabinetId={props.data.id} />
    </>
  );
};

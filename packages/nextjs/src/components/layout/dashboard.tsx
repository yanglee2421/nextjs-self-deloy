"use client";
import { usePathname } from "next/navigation";
import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";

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

export const AppBreadcrumb = () => {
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

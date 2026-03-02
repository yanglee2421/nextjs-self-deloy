import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";

type DateCellProps = {
  date: Date;
};

export const DateCell = ({ date }: DateCellProps) => {
  return (
    <HoverCard>
      <HoverCardTrigger>{date.toLocaleDateString()}</HoverCardTrigger>
      <HoverCardContent>
        {date.toLocaleString("zh-CN", {
          dateStyle: "full",
          timeStyle: "medium",
        })}
      </HoverCardContent>
    </HoverCard>
  );
};

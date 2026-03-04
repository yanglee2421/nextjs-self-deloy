import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";

type DateCellProps = {
  date: Date;
};

export const DateCell = ({ date }: DateCellProps) => {
  return (
    <HoverCard>
      <HoverCardTrigger>{date.toLocaleDateString()}</HoverCardTrigger>
      <HoverCardContent>
        {date.toLocaleDateString("zh-CN", {
          dateStyle: "full",
        })}
        <br />
        {date.toLocaleTimeString("zh-CN", {
          timeStyle: "medium",
        })}
      </HoverCardContent>
    </HoverCard>
  );
};

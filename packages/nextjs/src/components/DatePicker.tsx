"use client";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";

type DatePickerProps = {
  value?: Date | null;
  onValueChange: (date: Date | null) => void;
};

export const DatePicker = (props: DatePickerProps) => {
  const { value: date, onValueChange: setDate } = props;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date}
          className="data-[empty=true]:text-muted-foreground w-70 justify-start text-left font-normal"
        >
          <CalendarIcon />
          {date ? (
            format(date, "PPP", { locale: zhCN })
          ) : (
            <span>选择一个日期</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date || void 0}
          onSelect={(date) => {
            setDate(date || null);
          }}
          required={false}
        />
      </PopoverContent>
    </Popover>
  );
};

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
import { CalendarIcon } from "lucide-react";
import { type DateRange } from "react-day-picker";

type DateRangePickerProps = {
  value?: DateRange | null;
  onValueChange: (date: DateRange | null) => void;
};

export const DateRangePicker = ({
  value,
  onValueChange,
}: DateRangePickerProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          id="date-picker-range"
          className="justify-start px-2.5 font-normal"
        >
          <CalendarIcon />
          {value?.from ? (
            value.to ? (
              <>
                {format(value.from, "yyyy/MM/dd", { locale: zhCN })} -{" "}
                {format(value.to, "yyyy/MM/dd", { locale: zhCN })}
              </>
            ) : (
              format(value.from, "yyyy/MM/dd", { locale: zhCN })
            )
          ) : (
            <span>选择一个日期</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          defaultMonth={value?.from}
          selected={value || void 0}
          onSelect={(dr) => onValueChange(dr || null)}
          numberOfMonths={2}
          required={false}
          resetOnSelect
        />
      </PopoverContent>
    </Popover>
  );
};

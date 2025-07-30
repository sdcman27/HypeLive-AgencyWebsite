"use client";

import { useState } from "react";
import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  addDays,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
} from "date-fns";

import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function DatePickerWithRange({ className }) {
  const [date, setDate] = useState({
    from: new Date(2020, 10, 16), // Nov 16, 2020
    to: addDays(new Date(2020, 10, 16), 30), // Dec 16, 2020
  });

  const [currentMonth, setCurrentMonth] = useState(new Date(2020, 10, 1));
  const [selectingFrom, setSelectingFrom] = useState(true);

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const handleDateClick = (clickedDate) => {
    if (selectingFrom) {
      setDate({ from: clickedDate, to: null });
      setSelectingFrom(false);
    } else {
      if (clickedDate < date.from) {
        setDate({ from: clickedDate, to: date.from });
      } else {
        setDate({ ...date, to: clickedDate });
      }
      setSelectingFrom(true);
    }
  };

  const isInRange = (day) => {
    if (!date.from || !date.to) return false;
    return day >= date.from && day <= date.to;
  };

  const isRangeStart = (day) => date.from && isSameDay(day, date.from);
  const isRangeEnd = (day) => date.to && isSameDay(day, date.to);

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 w-[280px] hover:bg-gray-50 transition-colors">
            <CalendarIcon className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-700">
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, "MMM dd, yyyy")} -{" "}
                    {format(date.to, "MMM dd, yyyy")}
                  </>
                ) : (
                  format(date.from, "MMM dd, yyyy")
                )
              ) : (
                "Pick a date range"
              )}
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0 z-50 border-2 border-white rounded-lg shadow-lg"
          align="end"
          side="bottom"
          sideOffset={8}
        >
          <div className="p-4 bg-white  rounded-lg max-w-sm">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() - 1
                    )
                  )
                }
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <h3 className="font-semibold">
                {format(currentMonth, "MMMM yyyy")}
              </h3>
              <button
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() + 1
                    )
                  )
                }
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <div
                  key={day}
                  className="p-2 text-center text-xs font-medium text-gray-500"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-1 min-h-[240px]">
              {days.map((day, index) => {
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const inRange = isInRange(day);
                const rangeStart = isRangeStart(day);
                const rangeEnd = isRangeEnd(day);

                return (
                  <button
                    key={index}
                    onClick={() => handleDateClick(day)}
                    disabled={!isCurrentMonth}
                    className={cn(
                      "p-2 text-sm rounded hover:bg-blue-100 transition-colors",
                      !isCurrentMonth && "text-gray-300 cursor-not-allowed",
                      inRange && "bg-blue-100",
                      (rangeStart || rangeEnd) &&
                        "bg-blue-500 text-white hover:bg-blue-600",
                      isCurrentMonth && !inRange && "hover:bg-gray-100"
                    )}
                  >
                    {format(day, "d")}
                  </button>
                );
              })}
            </div>

            {/* Instructions */}
            <div className="mt-4 text-xs text-gray-500 text-center">
              {selectingFrom ? "Select start date" : "Select end date"}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

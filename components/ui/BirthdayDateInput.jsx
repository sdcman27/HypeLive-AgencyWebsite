"use client";

import { useRef } from "react";
import { CalendarIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";

export const BirthdayDateInput = ({
  value,
  onChange,
  readOnly = false,
  placeholder = "dd/mm/yyyy",
}) => {
  const inputRef = useRef(null);

  const openCalendar = () => {
    const el = inputRef.current;
    if (!el || readOnly || el.readOnly) return;
    if (el.showPicker) {
      el.showPicker();
    } else {
      el.focus();
    }
  };

  const formattedDate =
    value && !isNaN(new Date(value))
      ? format(new Date(value), "dd/MM/yyyy")
      : "";

  return (
    <div className="relative w-full">
      <Input
        type="text"
        ref={inputRef}
        readOnly={readOnly}
        value={formattedDate}
        onChange={onChange}
        tabIndex={readOnly ? -1 : 0}
        placeholder={placeholder}
        className={`
          pr-10 border-gray-200 bg-white
          ${readOnly ? "cursor-default caret-transparent text-black" : ""}
          focus:outline-none focus:ring-0
        `}
      />
      <CalendarIcon
        className={`
          absolute right-3 top-3 h-4 w-4
          ${
            readOnly
              ? "cursor-not-allowed text-gray-400"
              : "cursor-pointer text-gray-400"
          }
        `}
        onClick={openCalendar}
      />
    </div>
  );
};

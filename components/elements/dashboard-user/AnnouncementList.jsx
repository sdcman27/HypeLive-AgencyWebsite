"use client";

import {
  Tooltip,
  // TooltipProvider,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Clock } from "lucide-react";

const COLOR_MAP = {
  announcement: "bg-blue-500",
  birthday: "bg-pink-400",
};

export function AnnouncementList({ feed = [] }) {
  return (
    <div className="pr-1 space-y-4 max-h-[26rem] overflow-y-auto">
      {feed?.map((item) => {
        const rail = COLOR_MAP[item.colorKey] || "bg-gray-300";
        const pillText = item?.pill?.text ?? "";
        const showPill = pillText && pillText !== "0h";

        return (
          <div
            key={item.id || item.userId}
            className="flex items-start gap-3 mb-8"
          >
            {/* Left color rail */}
            <div className={`w-1.5 h-20 rounded-full ${rail}`} />

            {/* Card */}
            <div className="flex items-center justify-between w-full bg-white rounded-xl px-3 py-3 shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
              {/* Left (text) */}
              <div className="flex items-center gap-3">
                <div className="flex flex-col gap-4">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <h3
                        className="text-base font-semibold text-[#0A1629] truncate max-w-[200px] cursor-default"
                        aria-label={item.title}
                      >
                        {item.title}
                      </h3>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{item.title}</p>
                    </TooltipContent>
                  </Tooltip>

                  <p className="text-xs text-[#91929E] mt-0.5">
                    {item.occursLabel}
                  </p>
                </div>
              </div>

              {/* Right (pill) */}
              {showPill && (
                <div className="flex items-center gap-1.5 bg-[#F4F9FD] px-2.5 py-1 rounded-md shrink-0">
                  <Clock className="h-3.5 w-3.5 text-gray-500" />
                  <span className="text-xs text-gray-600">{pillText}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

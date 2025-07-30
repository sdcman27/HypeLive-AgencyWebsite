"use client";

import { Clock } from "lucide-react";

export function AnnouncementList({ announcements }) {
  const borderColors = ["bg-blue-500", "bg-pink-400", "bg-purple-400"];

  return (
    <div className="pr-1 space-y-4 max-h-[26rem] overflow-y-auto">
      {announcements.map((announcement, index) => (
        <div key={index} className="flex items-start gap-3 mb-8">
          <div
            className={`w-1.5 h-24 rounded-full ${
              borderColors[index % borderColors.length]
            }`}
          />
          <div className="flex justify-between items-center w-full bg-white p-2">
            <div className="flex flex-col gap-4">
              <h3 className="text-base font-semibold text-[#0A1629]">
                {announcement.title}
              </h3>
              <div className="flex items-center gap-4 mt-1">
                <p className="text-sm text-[#91929E]">{announcement.time}</p>
                <div className="flex items-center gap-2 bg-[#F4F9FD] px-3 py-1 rounded-lg">
                  <Clock className="h-3.5 w-3.5 text-gray-500" />
                  <span className="text-xs text-gray-500">
                    {announcement.duration}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

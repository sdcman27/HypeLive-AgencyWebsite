"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function MessageBubble({ msg = {} }) {
  const {
    fromMe = false,
    avatar = "",
    sender = "",
    text = "",
    time = "",
  } = msg;

  const initials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div
      className={`flex items-end ${fromMe ? "justify-end" : "justify-start"}`}
    >
      {!fromMe && (
        <Avatar className="w-8 h-8 mr-2 bg-gray-300">
          <AvatarImage src={avatar} alt={sender} />
          <AvatarFallback>{initials(sender)}</AvatarFallback>
        </Avatar>
      )}

      <div
        className={`max-w-[70%] ${
          fromMe
            ? "bg-[#3F8CFF] text-white rounded-tl-xl"
            : "bg-[#F3F3F3] text-black rounded-[0px_12px_12px_12px]"
        } rounded-lg px-4 py-2`}
      >
        <div className="flex items-center gap-2 text-sm">
          <span className="break-words">{text}</span>
          {time && (
            <span
              className={`text-xs ${
                fromMe ? "text-[#EAECF0]" : "text-[#999]"
              } whitespace-nowrap`}
            >
              {time}
            </span>
          )}
        </div>
      </div>

      {fromMe && (
        <Avatar className="w-8 h-8 ml-2 bg-gray-300">
          <AvatarImage src={avatar} alt={sender} />
          <AvatarFallback>{initials(sender)}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link as LinkIcon } from "lucide-react";

export default function MessageBubble({ message }) {
  const bubbleClasses = message.isOwn
    ? "bg-blue-500 text-white"
    : message.isLink
    ? "bg-cyan-100 text-cyan-700 border border-cyan-200"
    : "bg-gray-100 text-gray-900";

  return (
    <div className={`flex gap-3 ${message.isOwn ? "flex-row-reverse" : ""}`}>
      <Avatar className="h-8 w-8 bg-gray-300">
        <AvatarImage src={message.avatar} />
        <AvatarFallback>{message.sender[0]}</AvatarFallback>
      </Avatar>

      <div
        className={`flex flex-col ${
          message.isOwn ? "items-end" : "items-start"
        } max-w-[85%] sm:max-w-md`}
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-gray-900">
            {message.sender}
          </span>
          <span className="text-xs text-gray-500">{message.time}</span>
        </div>

        <div className={`px-4 py-2 rounded-2xl ${bubbleClasses}`}>
          {message.isLink ? (
            <div className="flex items-center gap-2">
              <LinkIcon className="h-4 w-4" />
              <span className="text-sm font-medium">{message.content}</span>
            </div>
          ) : (
            <p className="text-sm whitespace-pre-line">{message.content}</p>
          )}
        </div>
      </div>
    </div>
  );
}

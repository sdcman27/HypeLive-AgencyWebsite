"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function ChatHeader({ name, avatar, isOnline = false }) {
  const initials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="border-b border-gray-200 p-[22px] flex items-center gap-2">
      <Avatar className="w-8 h-8 bg-gray-300">
        <AvatarImage src={avatar} alt={name} />
        <AvatarFallback>{initials(name)}</AvatarFallback>
      </Avatar>
      {isOnline && <span className="w-3 h-3 bg-green-500 rounded-full"></span>}
      <p className="text-base font-medium text-[#333]">{name}</p>
    </div>
  );
}

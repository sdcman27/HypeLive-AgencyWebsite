"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

export const OnlineNowList = ({ onlineUsers }) => {
  const users = onlineUsers?.users || [];

  return (
    <Card className="border-none shadow-[1px_2px_16px_rgba(0,0,0,0.10)] bg-white rounded-[10px] max-h-[27rem] flex flex-col py-0">
      <CardContent className="p-6 flex-1 flex flex-col overflow-hidden">
        <h2 className="text-base font-bold text-[#2D2D2D] mb-4">Online Now</h2>

        {users.length > 0 ? (
          <div className="space-y-6 overflow-y-auto pr-2 flex-1">
            {users.map((user, index) => (
              <div className="flex items-center gap-3" key={index}>
                <Avatar className="h-12 w-12 bg-gray-300">
                  <AvatarImage
                    src={user.avatar}
                    className="object-cover h-full w-full"
                    alt="User Avatar"
                  />
                  <AvatarFallback>
                    {user?.avatar
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <p className="font-bold text-[#0A1629] text-base">
                    {user.username}
                  </p>
                  <p className="text-sm text-[#0A1629] flex items-center gap-1">
                    <Image
                      src="/png/Hype-Live.png"
                      alt="coin"
                      width={18}
                      height={18}
                    />
                    {user.coinCount}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-sm text-gray-500">
            No users are online right now 🚫
          </div>
        )}
      </CardContent>
    </Card>
  );
};

"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export function UserGrid({ users }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {users.slice(0, 8).map((user, index) => (
        <Card
          key={index}
          className="p-4 bg-[#F4F9FD] rounded-2xl shadow-sm border border-none hover:shadow-md transition-shadow"
        >
          <CardContent className="p-0">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="relative h-14 w-14">
                <div className="absolute inset-0 rounded-full border-2 border-blue-500 z-0" />
                <Avatar className="h-14 w-14 relative z-10">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-base text-[#0A1629]">
                  {user.name}
                </h3>
                <div className="flex items-center justify-center gap-1">
                  <Image
                    src="/png/Hype-Live.png"
                    alt="status"
                    width={18}
                    height={18}
                    className="object-contain"
                  />
                  <span className="text-sm text-[#0A1629]">{user.status}</span>
                </div>
              </div>

              <Badge variant={user.badgeVariant} className="text-xs">
                {user.badge}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

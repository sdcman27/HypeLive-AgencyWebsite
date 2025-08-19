// src/components/shared/UserGridSkeleton.js
"use client";

import { Card, CardContent } from "@/components/ui/card";

export function UserGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <Card
          key={i}
          className="p-4 bg-[#F4F9FD] rounded-2xl shadow-sm border border-none"
        >
          <CardContent className="p-0">
            <div className="flex flex-col items-center text-center space-y-3">
              {/* Avatar shimmer */}
              <div className="h-14 w-14 rounded-full bg-gray-300" />

              <div className="space-y-2 w-full">
                {/* Name shimmer */}
                <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto" />
                {/* Coins shimmer */}
                <div className="h-3 bg-gray-200 rounded w-1/4 mx-auto" />
              </div>

              {/* Badge shimmer */}
              <div className="h-5 w-16 bg-gray-300 rounded mx-auto" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { TopFollowersCard } from "@/components/elements/creators/TopFollowersCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function TopFollowersCarousel({ selectedUser }) {
  console.log("selectedUser", selectedUser);

  const topFollowers = selectedUser?.topFollowers || [];

  // ❌ No data, return nothing at all
  if (!topFollowers.length) return null;

  const showArrows = topFollowers.length > 3;

  return (
    <div className="w-full">
      <div className="container mx-auto px-6 overflow-visible">
        {/* ✅ Always show title if at least 1 follower */}
        <h2 className="text-2xl font-bold text-[#0A1629] mb-4">
          Top Followers
        </h2>

        <div className="relative">
          <Carousel
            opts={{ align: "start", slidesToScroll: 1 }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 flex">
              {topFollowers.map((follower, i) => (
                <CarouselItem
                  key={i}
                  className="pl-4 basis-[calc(100%/3)] max-w-[calc(100%/3)]"
                >
                  <TopFollowersCard
                    name={follower?.username}
                    avatar={follower?.avatar}
                    coins={follower?.totalGifts}
                    status="Gifted"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* ✅ Show buttons only if more than 3 */}
            {showArrows && (
              <>
                <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-300 rounded-full shadow-md flex items-center justify-center z-10">
                  <ChevronLeft className="w-5 h-5 text-[#6C5F3D]" />
                </CarouselPrevious>
                <CarouselNext className="absolute -right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-300 rounded-full shadow-md flex items-center justify-center z-10">
                  <ChevronRight className="w-5 h-5 text-[#6C5F3D]" />
                </CarouselNext>
              </>
            )}
          </Carousel>
        </div>
      </div>
    </div>
  );
}

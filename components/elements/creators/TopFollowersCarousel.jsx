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

export default function TopFollowersCarousel() {
  return (
    <div className="w-full">
      <div className="container mx-auto px-4 overflow-visible">
        <h2 className="text-xl font-semibold text-[#0A1629] mb-4">
          Top Followers
        </h2>

        {/* Wrap carousel with overflow-visible to avoid arrow cut-off */}
        <div className="relative overflow-visible">
          <Carousel
            opts={{ align: "start", slidesToScroll: 1 }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <CarouselItem
                  key={i}
                  className="pl-4 basis-[calc(100%/3)] max-w-[calc(100%/3)]"
                >
                  <TopFollowersCard
                    name="Emily Tyler"
                    avatar="/png/avatar-3.png"
                    coins={3000}
                    status="Gifted"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Left Arrow */}
            <CarouselPrevious className="absolute -left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-300 rounded-full shadow-md flex items-center justify-center z-10">
              <ChevronLeft className="w-5 h-5 text-[#6C5F3D]" />
            </CarouselPrevious>

            {/* Right Arrow */}
            <CarouselNext className="absolute -right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-300 rounded-full shadow-md flex items-center justify-center z-10">
              <ChevronRight className="w-5 h-5 text-[#6C5F3D]" />
            </CarouselNext>
          </Carousel>
        </div>
      </div>
    </div>
  );
}

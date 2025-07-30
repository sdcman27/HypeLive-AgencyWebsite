"use client";

import { RevenueTrendsChart } from "@/components/elements/creators/RevenueTrendsChart";
import { CreatorSidebarCard } from "@/components/elements/creators/CreatorSidebar";
import TopFollowersCarousel from "@/components/elements/creators/TopFollowersCarousel";
import { DatePickerWithRange } from "@/components/shared/DatePickerWithRange";
import StreamControls from "@/components/elements/creators/StreamControls";

export default function CreatorProfilePage() {
  return (
    <div className="bg-[#F6FAFD] min-h-screen">
      <h1 className="text-3xl font-semibold text-[#0A1629] mb-6">
        Creator Profile
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        {/* Left Panel */}
        <CreatorSidebarCard />
        {/* Right Panel */}
        <div className="flex flex-col gap-6">
          {/* Top Followers */}
          <TopFollowersCarousel />

          {/* Revenue Trends */}
          <div className="flex justify-end items-end mt-6">
            <DatePickerWithRange />
          </div>
          <div className="">
            <RevenueTrendsChart />
          </div>

          {/* Toggles & Actions */}

          <StreamControls />
        </div>
      </div>
    </div>
  );
}

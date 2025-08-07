"use client";

import { CreatorSidebarCard } from "@/components/elements/creators/CreatorSidebar";
import TopFollowersCarousel from "@/components/elements/creators/TopFollowersCarousel";

import { Button } from "@/components/ui/button";
import { Instagram, LinkedIn, Spotify, X } from "@/components/assets";

export default function PendingRequestProfilePage() {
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

          {/* Social Icons + Actions */}
          <div className="flex flex-col items-center gap-6">
            {/* Social Icons */}
            <div className="flex justify-center gap-10 mt-12">
              {[
                { label: "Twitter", icon: <X /> },
                { label: "Instagram", icon: <Instagram /> },
                { label: "LinkedIn", icon: <LinkedIn /> },
                { label: "Spotify", icon: <Spotify /> },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center">
                    {item.icon}
                  </div>
                  <p className="text-sm text-[#0A1629]">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Message Creator Button */}
            <Button className="bg-[#3F8CFF] hover:bg-[#1f6fe0] text-white font-medium px-6 py-3 rounded-xl text-base shadow mt-12">
              Message Creator
            </Button>

            {/* Accept / Deny Buttons */}
            <div className="flex items-center gap-6 mt-12">
              <Button
                className="w-[220px] h-12 rounded-xl text-black font-medium text-base shadow"
                style={{
                  background:
                    "linear-gradient(270deg, #70602C 0%, #D2BF91 48.33%, #70602C 100%)",
                }}
              >
                Accept
              </Button>
              <Button
                className="w-[220px] h-12 rounded-xl text-black font-medium text-base shadow"
                style={{
                  background:
                    "linear-gradient(270deg, #702C2C 0%, #E93838 48.33%, #702C2C 100%)",
                }}
              >
                Deny
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

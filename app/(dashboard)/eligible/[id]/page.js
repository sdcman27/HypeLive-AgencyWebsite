"use client";

import { CreatorSidebarCard } from "@/components/elements/creators/CreatorSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function EligibleDetail() {
  const invoiceData = [
    { label: "Fixed Payment", amount: "$200.00" },
    { label: "Comms Payment", amount: "$1500.00" },
    { label: "Content Payment", amount: "$600.00" },
    { label: "Sponsored Lives", amount: "$200.00" },
    { label: "Brand Deals", amount: "$600.00" },
    { label: "Talent Hub", amount: "$600.00" },
  ];

  return (
    <div className="bg-[#F6FAFD] min-h-screen">
      <h1 className="text-3xl font-semibold text-[#0A1629] mb-6">
        Eligible Details
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        {/* Left Panel */}
        <CreatorSidebarCard />

        {/* Right Panel */}
        <div className="flex flex-col gap-8">
          {/* Top Followers */}
          {/* <TopFollowersCarousel /> */}

          {/* Invoice Breakdown */}
          <div className="bg-white rounded-xl p-6 shadow">
            <h2 className="text-2xl font-semibold text-center text-[#0A1629] mb-8">
              Invoice Breakdown
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {invoiceData.map((item, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <label className="text-[#0A1629] font-medium text-sm">
                    {item.label}
                  </label>
                  <div className="">
                    <Input
                      readOnly
                      value={item.amount}
                      className="pr-10 focus:outline-none focus:ring-0 border-gray-200"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-6 mt-12">
              <Button
                className="w-[220px] h-12 rounded-xl text-black font-medium text-base shadow"
                style={{
                  background:
                    "linear-gradient(270deg, #70602C 0%, #D2BF91 48.33%, #70602C 100%)",
                }}
              >
                Approve
              </Button>
              <Button
                className="w-[220px] h-12 rounded-xl text-black font-medium text-base shadow"
                style={{
                  background:
                    "linear-gradient(270deg, #702C2C 0%, #E93838 48.33%, #702C2C 100%)",
                }}
              >
                Challenge
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

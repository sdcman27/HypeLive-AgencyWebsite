"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CreatorCard } from "../../shared/CreatorCard";
import { Funnel } from "lucide-react";
import { pendingRequests } from "@/components/ui_data/dashboardData";
import Pagination from "@/components/shared/Pagination";
import { useRouter } from "next/navigation";

export function EligibleList() {
  const router = useRouter();

  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  const listData = pendingRequests.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const totalItems = pendingRequests.length;

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 w-full">
        <h1 className="text-4xl font-bold text-[#0A1629] whitespace-nowrap">
          Creators ({totalItems})
        </h1>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right: Filter + Add */}
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            className="bg-white rounded-xl px-3 py-5 hover:bg-gray-100"
            style={{
              boxShadow: "0 6px 58px 0 rgba(196, 203, 214, 0.10)",
            }}
          >
            <Funnel />
          </Button>

          <Button className="rounded-xl bg-[#247EFF] hover:bg-[#1f6fe0] text-white font-medium p-5 shadow">
            <span className="text-base">+</span> Add Creator
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {listData.map((creator, idx) => (
          <CreatorCard
            key={idx}
            creator={creator}
            onViewClick={() => router.push(`/eligible/${creator.id}`)}
          />
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        page={page}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={setPage}
      />
    </div>
  );
}

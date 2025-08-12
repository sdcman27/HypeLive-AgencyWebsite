"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { CreatorCard } from "../../shared/CreatorCard";
import { Funnel } from "lucide-react";
import { cn } from "@/lib/utils";
import { UserGrid } from "../../shared/UserGrid";
import Pagination from "@/components/shared/Pagination";
import { useRouter } from "next/navigation";
import { fetchAgencyUsers } from "@/components/redux/slices/agencyUsersSlice";
import CreatorListSkeleton from "@/components/shared/CreatorCardSkeleton";

export function CreatorList() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [view, setView] = useState("list");
  const [page, setPage] = useState(1);
  const itemsPerPage = 20;

  const agencyId = useSelector((state) => state.agency?.data?.agencyId);
  const userList = useSelector(
    (state) => state.agencyUsers?.users?.users || []
  );
  const totalItems = useSelector(
    (state) => state.agencyUsers?.users?.total || 0
  );

  const loading = useSelector((state) => state.agencyUsers.loading);

  console.log("userList", userList);

  useEffect(() => {
    if (agencyId) {
      dispatch(fetchAgencyUsers({ agencyId, page, limit: itemsPerPage }));
    }
  }, [agencyId, page, dispatch]);

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 w-full">
        <h1 className="text-4xl font-bold text-[#0A1629] whitespace-nowrap">
          Creators ({totalItems})
        </h1>

        {/* Toggle */}
        <div className="flex-1 flex justify-center">
          <div className="flex items-center bg-[#E6EDF5] p-1 rounded-full shadow-sm">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPage(1);
                setView("list");
              }}
              className={cn(
                "px-12 py-1 text-sm font-medium rounded-full transition",
                view === "list"
                  ? "bg-[#247EFF] text-white shadow"
                  : "text-[#0A1629]"
              )}
            >
              List
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPage(1);
                setView("grid");
              }}
              className={cn(
                "px-12 py-1 text-sm font-medium rounded-full transition",
                view === "grid"
                  ? "bg-[#247EFF] text-white shadow"
                  : "text-[#0A1629]"
              )}
            >
              Grid
            </Button>
          </div>
        </div>

        {/* Right: Filter + Add */}
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            className="bg-white rounded-xl px-3 py-5 hover:bg-gray-100"
            style={{ boxShadow: "0 6px 58px 0 rgba(196, 203, 214, 0.10)" }}
          >
            <Funnel />
          </Button>

          <Button className="rounded-xl bg-[#247EFF] hover:bg-[#1f6fe0] text-white font-medium p-5 shadow">
            <span className="text-base">+</span> Add Creator
          </Button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        // <div className="text-center py-10">Loading...</div>
        <CreatorListSkeleton view={view} />
      ) : view === "list" ? (
        <div className="space-y-4">
          {userList.map((creator) => (
            <CreatorCard
              key={creator.userId}
              creator={creator}
              onViewClick={() => router.push(`/creators/${creator.userId}`)}
            />
          ))}
        </div>
      ) : (
        <UserGrid
          users={userList}
          onViewClick={(userId) => router.push(`/creators/${userId}`)}
        />
      )}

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

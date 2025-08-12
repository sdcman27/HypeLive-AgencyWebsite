"use client";

import { cn } from "@/lib/utils"; // used for class merging

// Reusable shimmer block (nicer than plain gray)
function Shimmer({ className }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md bg-slate-200/80",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite_linear]
                   bg-gradient-to-r from-transparent via-white/60 to-transparent"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}

function HeaderSkeleton() {
  return (
    <div className="flex items-center justify-between mb-8 w-full">
      <Shimmer className="h-9 w-56 rounded-lg" />
      <div className="flex-1 flex justify-center">
        <div className="flex items-center bg-[#E6EDF5] p-1 rounded-full shadow-sm gap-2">
          <Shimmer className="h-8 w-24 rounded-full" />
          <Shimmer className="h-8 w-24 rounded-full" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Shimmer className="h-10 w-10 rounded-xl" />
        <Shimmer className="h-10 w-36 rounded-xl" />
      </div>
    </div>
  );
}

export function CreatorCardSkeleton() {
  return (
    <div className="bg-white px-5 py-4 rounded-xl shadow-sm flex items-center justify-between ring-1 ring-slate-100">
      {/* Left: avatar + text */}
      <div className="flex items-center gap-4 min-w-[200px]">
        <Shimmer className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Shimmer className="h-4 w-36 rounded-md" />
          <Shimmer className="h-3 w-48 rounded-md" />
        </div>
      </div>

      {/* Center: 4 labeled stats */}
      <div className="flex-1 flex justify-evenly text-sm px-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <Shimmer className="h-3 w-16 rounded" />
            <Shimmer className="h-4 w-14 rounded" />
          </div>
        ))}
      </div>

      {/* Right: menu button */}
      <div className="pl-4">
        <Shimmer className="h-9 w-9 rounded-lg" />
      </div>
    </div>
  );
}

export function UserGridSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-xl p-4 shadow-sm ring-1 ring-slate-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <Shimmer className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Shimmer className="h-4 w-28 rounded" />
              <Shimmer className="h-3 w-36 rounded" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[...Array(4)].map((_, j) => (
              <div key={j} className="space-y-2">
                <Shimmer className="h-3 w-20 rounded" />
                <Shimmer className="h-4 w-16 rounded" />
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-end">
            <Shimmer className="h-8 w-8 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CreatorListSkeleton({
  view = "list",
  showHeader = false,
}) {
  return (
    <div className="w-full">
      {showHeader && <HeaderSkeleton />}

      {view === "list" ? (
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <CreatorCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <UserGridSkeleton />
      )}

      {/* Pagination skeleton */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <Shimmer className="h-9 w-9 rounded-md" />
        <Shimmer className="h-9 w-9 rounded-md" />
        <Shimmer className="h-9 w-16 rounded-md" />
      </div>
    </div>
  );
}

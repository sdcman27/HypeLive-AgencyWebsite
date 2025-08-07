"use client";

import { cn } from "@/lib/utils";

export default function Pagination({
  page,
  totalItems,
  itemsPerPage,
  onPageChange,
}) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  // Fix: Handle zero items case properly
  const from = totalItems === 0 ? 0 : (page - 1) * itemsPerPage + 1;
  const to = Math.min(page * itemsPerPage, totalItems);

  return (
    <div className="flex justify-end pt-6">
      <div className="flex items-center gap-4 bg-white px-5 py-2 rounded-2xl shadow-sm">
        <p className="text-sm text-[#0A1629] font-medium">
          {from}-{to} of {totalItems}
        </p>

        {/* Previous button */}
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={cn(
            "text-xl transition",
            page === 1
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-400 hover:text-[#247EFF]"
          )}
        >
          ←
        </button>

        {/* Next button */}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={cn(
            "text-xl transition",
            page === totalPages
              ? "text-gray-300 cursor-not-allowed"
              : "text-[#247EFF] hover:text-blue-600"
          )}
        >
          →
        </button>
      </div>
    </div>
  );
}

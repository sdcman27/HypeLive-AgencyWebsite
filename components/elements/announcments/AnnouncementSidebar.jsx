"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";

export default function AnnouncementSidebar({
  items = [],
  selectedId,
  onSelect,
  onCreate,
  loading,
}) {
  const [showTopGradient, setShowTopGradient] = useState(false);
  const [showBottomGradient, setShowBottomGradient] = useState(false);
  const scrollContainerRef = useRef(null);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    const SCROLL_THRESHOLD = 5;
    
    // Show top gradient if scrolled down from top
    setShowTopGradient(scrollTop > SCROLL_THRESHOLD);
    
    // Show bottom gradient if there's scrollable content and not at bottom
    const hasScrollableContent = scrollHeight > clientHeight;
    const isAtBottom = scrollTop >= scrollHeight - clientHeight - SCROLL_THRESHOLD;
    setShowBottomGradient(hasScrollableContent && !isAtBottom);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Initial check after a small delay to ensure content is rendered
    const timeoutId = setTimeout(handleScroll, 100);

    container.addEventListener('scroll', handleScroll);
    
    // Also check when window resizes
    window.addEventListener('resize', handleScroll);
    
    return () => {
      clearTimeout(timeoutId);
      container.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [items]);
  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-[22px] border-b border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#0A1629]">Past Announcements</span>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onCreate}
              className="h-8 w-8 p-0 bg-blue-500 text-white hover:bg-blue-600 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        {/* Top gradient overlay */}
        {showTopGradient && (
          <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-blue-100 via-blue-50/90 via-blue-50/60 to-transparent z-10 pointer-events-none" />
        )}
        
        {/* Bottom gradient overlay */}
        {showBottomGradient && (
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-blue-100 via-blue-50/90 via-blue-50/60 to-transparent z-10 pointer-events-none" />
        )}
        
        <div ref={scrollContainerRef} className="absolute inset-0 overflow-y-auto">
          <div className="p-3 space-y-1">
          {loading ? (
            <div className="text-sm text-gray-500 p-3">Loading…</div>
          ) : items.length === 0 ? (
            <div className="text-sm text-gray-500 p-3">No announcements</div>
          ) : (
            items.map((announcement) => {
              const isDraft = announcement.isDraft;
              const isSelected = selectedId === announcement.id;
              const displayTitle = announcement.title || (isDraft ? "New Announcement" : "");
              const displayDescription = announcement.description || (isDraft ? "Draft announcement" : "");
              
              return (
                <button
                  key={announcement.id}
                  onClick={() => onSelect?.(announcement.id)}
                  className={`
                    w-full text-left p-3 rounded-lg transition
                    ${isSelected ? "bg-blue-50" : "hover:bg-gray-100"}
                    ${isDraft ? "border-2 border-dashed border-blue-300" : ""}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-[#0A1629] truncate">
                      {displayTitle}
                      {isDraft && <span className="ml-2 text-xs text-blue-600">(draft)</span>}
                    </p>
                    {!isDraft && !announcement.isRead && (
                      <span className="inline-block w-2 h-2 rounded-full bg-blue-500" />
                    )}
                  </div>
                  <p className="text-xs text-[#91929E] truncate">
                    {displayDescription}
                  </p>
                </button>
              );
            })
          )}
          </div>
        </div>
      </div>
    </div>
  );
}

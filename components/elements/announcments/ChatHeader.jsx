"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check, X, Edit3 } from "lucide-react";

// Helper function to check if title is empty
const isTitleEmpty = (title) => !title || title.trim() === '';

export default function ChatHeader({ title, pillDate, isDraft, onSaveTitle, onCancelDraft }) {
  const [isEditing, setIsEditing] = useState(isDraft && isTitleEmpty(title));
  const [editTitle, setEditTitle] = useState(title || '');
  
  const handleSave = () => {
    const trimmedTitle = editTitle.trim();
    if (trimmedTitle) {
      onSaveTitle?.(trimmedTitle);
      setIsEditing(false);
    }
  };
  
  const handleCancel = () => {
    if (isTitleEmpty(title)) {
      // If no title was set, show confirmation and cancel the draft entirely
      const confirmed = confirm('Are you sure you want to delete this draft?');
      if (confirmed) {
        onCancelDraft?.();
      }
    } else {
      // If title exists, just cancel editing
      setEditTitle(title);
      setIsEditing(false);
    }
  };
  
  // Update local state when title prop changes
  useEffect(() => {
    setEditTitle(title || '');
    setIsEditing(isDraft && isTitleEmpty(title));
  }, [title, isDraft]);
  return (
    <>
      <div className="bg-white border-b border-gray-200 p-[26px] flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          {isDraft && (isEditing || isTitleEmpty(title)) ? (
            <div className="flex items-center gap-2 flex-1">
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSave();
                  if (e.key === 'Escape') handleCancel();
                }}
                placeholder="Enter announcement title..."
                className="text-base font-bold border-gray-300 focus:border-blue-500 h-10"
                autoFocus
              />
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                onClick={handleSave}
                disabled={!editTitle.trim()}
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={handleCancel}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <p className="text-base font-bold text-[#0A1629]">
                {title || (isDraft ? "New Announcement" : "")}
                {isDraft && <span className="ml-2 text-sm text-blue-600 font-normal">(draft)</span>}
              </p>
              {isDraft && title && !isTitleEmpty(title) && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 text-gray-500 hover:text-gray-700"
                  onClick={() => {
                    setIsEditing(true);
                    setEditTitle(title);
                  }}
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {pillDate && (
            <div className="text-center">
              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {pillDate}
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

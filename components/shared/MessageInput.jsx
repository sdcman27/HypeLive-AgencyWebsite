"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  AddLinkIcon,
  AddMentionIcon,
  AttachmentIcon,
  SendIcon,
  SmilyIcon,
} from "@/components/assets";

export default function MessageInput() {
  return (
    <div className="bg-white border-t border-gray-200 p-4">
      <div className="flex items-center gap-3">
        <AttachmentIcon />
        <AddLinkIcon />
        <AddMentionIcon />

        <div className="flex-1 relative">
          <Input
            placeholder="Type your message here..."
            className="pr-20 border-gray-300 focus:border-blue-500 focus:ring-blue-500 h-10"
          />

          {/* Emoji button */}
          <div className="absolute right-12 top-1/2 -translate-y-1/2 mr-3">
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 !justify-start"
            >
              <SmilyIcon />
            </Button>
          </div>

          {/* Send button */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 rounded-2xl">
            <Button
              size="sm"
              className="bg-[#3F8CFF] hover:bg-blue-600 h-9 w-9 p-0"
            >
              <SendIcon />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Search, Pin, MoreVertical } from "lucide-react";
import { useState } from "react";

export default function ChatHeader({ name, isGroup = false, participants = [], conversationId, onToggleDetails }) {
  const [showParticipants, setShowParticipants] = useState(false);
  
  // For direct messages, try to get the other participant's info
  const otherParticipant = !isGroup && participants.length > 0 ? participants.find(p => p.userId !== 'current-user') : null;
  const displayName = name || (otherParticipant ? otherParticipant.username : 'Unknown');
  const displayAvatar = otherParticipant?.avatar;
  
  const getDisplaySubtitle = () => {
    if (isGroup) {
      return `${participants.length} members`;
    }
    return 'Direct message';
  };
  const initials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="border-b border-gray-200 p-[22px] flex items-center justify-between">
      <div 
        className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors"
        onClick={onToggleDetails}
        title="Click to view details"
      >
        <Avatar className="w-9 h-9 bg-gray-300">
          <AvatarImage src={displayAvatar} alt={displayName} />
          <AvatarFallback>{initials(displayName)}</AvatarFallback>
        </Avatar>
        
        <div>
          <p className="text-sm font-medium text-[#0A1629] leading-tight">{displayName}</p>
          <p className="text-xs text-[#91929E] leading-tight">{getDisplaySubtitle()}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Search className="h-4 w-4" />
        </Button>
        
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Pin className="h-4 w-4" />
        </Button>
        
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

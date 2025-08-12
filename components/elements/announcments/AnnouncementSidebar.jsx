"use client";

import { Search, Plus, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function AnnouncementSidebar({
  selectedChat,
  setSelectedChat,
  groupsExpanded,
  setGroupsExpanded,
  directMessagesExpanded,
  setDirectMessagesExpanded,
  groups,
  directMessages,
}) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-[22px] border-b border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#0A1629]">
            Past Announcements
          </span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Search className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 bg-blue-500 text-white hover:bg-blue-600"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Groups */}
        <div className="p-4">
          <button
            onClick={() => setGroupsExpanded(!groupsExpanded)}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-3 hover:text-gray-900"
          >
            {groupsExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            Groups
          </button>

          {groupsExpanded && (
            <div className="space-y-2">
              {groups.map((group) => (
                <div
                  key={group.id}
                  onClick={() => setSelectedChat(group.id)}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <Avatar className="h-10 w-10 bg-gray-300">
                    <AvatarImage src={group.avatar} />
                    <AvatarFallback>{group.name[0]}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-base font-bold text-[#0A1629] truncate">
                        {group.name}
                      </p>
                      <span className="text-sm text-[#91929E]">
                        {group.time}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 truncate">
                      {group.lastMessage}
                    </p>
                  </div>

                  {group.unread > 0 && (
                    <Badge
                      variant="destructive"
                      className="h-5 min-w-5 text-xs"
                    >
                      {group.unread}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Direct Messages */}
        <div className="p-4">
          <button
            onClick={() => setDirectMessagesExpanded(!directMessagesExpanded)}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-3 hover:text-gray-900"
          >
            {directMessagesExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            Direct Messages
          </button>

          {directMessagesExpanded && (
            <div className="space-y-2">
              {directMessages.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => setSelectedChat(contact.id)}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedChat === contact.id
                      ? "bg-blue-50"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <Avatar className="h-10 w-10 bg-gray-300">
                    <AvatarImage src={contact.avatar} />
                    <AvatarFallback>{contact.name[0]}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-base font-bold text-[#0A1629] truncate">
                        {contact.name}
                      </p>
                      <span className="text-sm text-[#91929E]">
                        {contact.time}
                      </span>
                    </div>
                    <p className="text-sm text-[#91929E]">
                      {contact.lastMessage}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

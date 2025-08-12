"use client";

import { useState } from "react";
import {
  messages,
  groups,
  directMessages,
} from "@/components/ui_data/dashboardData";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "../../shared/MessageInput";
import AnnouncementSidebar from "./AnnouncementSidebar";

export default function Announcement() {
  const [selectedChat, setSelectedChat] = useState("oscar-holloway");
  const [groupsExpanded, setGroupsExpanded] = useState(false);
  const [directMessagesExpanded, setDirectMessagesExpanded] = useState(true);

  return (
    <div>
      <h1 className="text-4xl font-bold text-[#0A1629] hidden lg:block mb-6">
        Announcements
      </h1>{" "}
      <div className="w-full  h-[100vh] sm:h-[600px] bg-white rounded-[12px] border border-[#EAECF0] shadow-[0_6px_58px_0_rgba(196,203,214,0.10)] flex flex-col sm:flex-row overflow-hidden mx-auto">
        {/* content */}
        <AnnouncementSidebar
          selectedChat={selectedChat}
          setSelectedChat={setSelectedChat}
          groupsExpanded={groupsExpanded}
          setGroupsExpanded={setGroupsExpanded}
          directMessagesExpanded={directMessagesExpanded}
          setDirectMessagesExpanded={setDirectMessagesExpanded}
          groups={groups}
          directMessages={directMessages}
        />{" "}
        <div className="flex-1 flex flex-col min-h-0">
          {" "}
          <ChatHeader
            title="We have a new contest"
            pillDate="Friday, September 8"
          />
          <MessageList messages={messages} dayPill="Friday, September 8" />
          <MessageInput />
        </div>
      </div>
    </div>
  );
}

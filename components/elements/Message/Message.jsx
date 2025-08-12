"use client";

import { useState, useEffect, useRef } from "react";
import MessageInput from "../../shared/MessageInput";
import AnnouncementSidebar from "../announcments/AnnouncementSidebar";
import { directMessages, groups } from "@/components/ui_data/dashboardData";
import MessageBubble from "./MessageBubble";
import ChatHeader from "./ChatHeader";
import MessageSidebar from "./MessageSidebar";

export default function Message() {
  const [input, setInput] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "Savannah Nguyen",
      avatar: "/images/savannah.jpg",
      text: "Hey Angel, How are you?",
      time: "16:32",
      fromMe: false,
    },
    {
      sender: "Me",
      avatar: "/images/me.jpg",
      text: "Hey Angel, How are you?",
      time: "16:32",
      fromMe: true,
    },
  ]);

  const [selectedChat, setSelectedChat] = useState("oscar-holloway");
  const [groupsExpanded, setGroupsExpanded] = useState(false);
  const [directMessagesExpanded, setDirectMessagesExpanded] = useState(true);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSendMessage = () => {
    if (!input.trim()) return;
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) => [
      ...prev,
      {
        sender: "Me",
        avatar: "/images/me.jpg",
        text: input,
        time: formattedTime,
        fromMe: true,
      },
    ]);
    setInput("");
  };

  return (
    <div className="text-[#07052A] bg-[#F9FCFF]">
      <h2 className="text-4xl font-semibold text-secondary mb-4">Messages</h2>

      <div className="w-full h-[100vh] sm:h-[600px] bg-white rounded-[12px] border border-[#EAECF0] flex flex-col sm:flex-row overflow-hidden mx-auto">
        <MessageSidebar
          selectedChat={selectedChat}
          setSelectedChat={setSelectedChat}
          groupsExpanded={groupsExpanded}
          setGroupsExpanded={setGroupsExpanded}
          directMessagesExpanded={directMessagesExpanded}
          setDirectMessagesExpanded={setDirectMessagesExpanded}
          groups={groups}
          directMessages={directMessages}
        />

        <div className="flex-1 flex flex-col min-h-0">
          {/* Header */}
          <ChatHeader
            name="Savannah Nguyen"
            avatar="/images/savannah.jpg"
            isOnline={false}
          />
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((msg, i) => (
              <MessageBubble key={i} msg={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Composer */}
          <MessageInput />
        </div>
      </div>
    </div>
  );
}

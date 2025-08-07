"use client";

import { useState } from "react";
import { Search, Plus, ChevronDown, ChevronRight, Link } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  AddLinkIcon,
  AddMentionIcon,
  AttachmentIcon,
  SendIcon,
  SmilyIcon,
} from "@/components/assets";

export default function MessengerApp() {
  const [selectedChat, setSelectedChat] = useState("oscar-holloway");
  const [groupsExpanded, setGroupsExpanded] = useState(false);
  const [directMessagesExpanded, setDirectMessagesExpanded] = useState(true);

  const groups = [
    {
      id: "medical-team",
      name: "Medical App Team",
      lastMessage: "Caroline: Hi guys! I've shared yo...",
      time: "12:04",
      unread: 12,
      avatar: "/placeholder.svg?height=40&width=40&text=MT",
    },
    {
      id: "food-delivery",
      name: "Food Delivery Service",
      lastMessage: "Olive: Hi guys! I've shared yo...",
      time: "12:04",
      unread: 1,
      avatar: "/placeholder.svg?height=40&width=40&text=FD",
    },
  ];

  const directMessages = [
    {
      id: "garrett-watson",
      name: "Garrett Watson",
      lastMessage: "Hi! Please, change the statu...",
      time: "12:04",
      avatar: "/placeholder.svg?height=40&width=40&text=GW",
    },
    {
      id: "caroline-santos",
      name: "Caroline Santos",
      lastMessage: "Hi! Please, change the statu...",
      time: "12:04",
      avatar: "/placeholder.svg?height=40&width=40&text=CS",
    },
    {
      id: "leon-nunez",
      name: "Leon Nunez",
      lastMessage: "Hi! Please, change the statu...",
      time: "12:04",
      avatar: "/placeholder.svg?height=40&width=40&text=LN",
    },
    {
      id: "oscar-holloway",
      name: "Oscar Holloway",
      lastMessage: "Hi! Please, change the status in...",
      time: "12:04",
      avatar: "/placeholder.svg?height=40&width=40&text=OH",
    },
    {
      id: "ralph-harris",
      name: "Ralph Harris",
      lastMessage: "Hi! Please, change the statu...",
      time: "12:04",
      avatar: "/placeholder.svg?height=40&width=40&text=RH",
    },
  ];

  const messages = [
    {
      id: 1,
      sender: "Olive Dixon",
      time: "12:04 AM",
      content:
        "Hi team! We have a new contest for content creators. If you follow each other you will get a trip to Hawaiii",
      avatar: "/placeholder.svg?height=32&width=32&text=OD",
    },
    // {
    //   id: 2,
    //   sender: "You",
    //   time: "12:15 AM",
    //   content:
    //     "Hi, Oscar! Nice to meet you\nWe will work with new project together",
    //   isOwn: true,
    //   avatar: "/placeholder.svg?height=32&width=32&text=Y",
    // },
    // {
    //   id: 3,
    //   sender: "Olive Dixon",
    //   time: "12:04 AM",
    //   content: "Hi! Please, change the status in this task",
    //   avatar: "/placeholder.svg?height=32&width=32&text=OD",
    // },
    // {
    //   id: 4,
    //   sender: "Olive Dixon",
    //   time: "12:04 AM",
    //   content: "UX Login + Registration",
    //   isLink: true,
    //   avatar: "/placeholder.svg?height=32&width=32&text=OD",
    // },
    // {
    //   id: 5,
    //   sender: "You",
    //   time: "12:15 AM",
    //   content:
    //     "Hi, Oscar! Nice to meet you\nWe will work with new project together",
    //   isOwn: true,
    //   avatar: "/placeholder.svg?height=32&width=32&text=Y",
    // },
    // {
    //   id: 6,
    //   sender: "Olive Dixon",
    //   time: "12:04 AM",
    //   content: "Ok",
    //   avatar: "/placeholder.svg?height=32&width=32&text=OD",
    // },
  ];

  const selectedContact = directMessages.find(
    (contact) => contact.id === selectedChat
  );

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 hidden lg:block mb-6">
        Announcements
      </h1>
      <div className="flex min-h-screen bg-gray-50 ">
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col ">
          <div className="p-[22px] border-b border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-gray-900">
                Past Announcements{" "}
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
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={group.avatar} />
                        <AvatarFallback>{group.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {group.name}
                          </p>
                          <span className="text-xs text-gray-500">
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
            <div className="p-4">
              <button
                onClick={() =>
                  setDirectMessagesExpanded(!directMessagesExpanded)
                }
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
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={contact.avatar} />
                        <AvatarFallback>{contact.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {contact.name}
                          </p>
                          <span className="text-xs text-gray-500">
                            {contact.time}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 truncate">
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

        <div className="flex-1 flex flex-col">
          <div className="bg-white border-b border-gray-200 p-[26px] flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* <Avatar className="h-10 w-10">
                <AvatarImage src="/placeholder.svg?height=40&width=40&text=OH" />
                <AvatarFallback>OH</AvatarFallback>
              </Avatar> */}
              {/* <div>
                <h2 className="font-semibold text-gray-900">
                  {selectedContact?.name || "Oscar Holloway"}
                </h2> */}
              <p className="text-base font-bold text-[#0A1629]">
                We have a new contest
              </p>
              {/* </div> */}
            </div>
            <div className="flex items-center gap-2">
              <div className="text-center">
                <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  Friday, September 8
                </span>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="text-center">
              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                Friday, September 8
              </span>
            </div>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.isOwn ? "flex-row-reverse" : ""
                }`}
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={message.avatar} />
                  <AvatarFallback>{message.sender[0]}</AvatarFallback>
                </Avatar>
                <div
                  className={`flex flex-col ${
                    message.isOwn ? "items-end" : "items-start"
                  } max-w-[85%] sm:max-w-md`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-900">
                      {message.sender}
                    </span>
                    <span className="text-xs text-gray-500">
                      {message.time}
                    </span>
                  </div>
                  <div
                    className={`px-4 py-2 rounded-2xl ${
                      message.isOwn
                        ? "bg-blue-500 text-white"
                        : message.isLink
                        ? "bg-cyan-100 text-cyan-700 border border-cyan-200"
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    {message.isLink ? (
                      <div className="flex items-center gap-2">
                        <Link className="h-4 w-4" />
                        <span className="text-sm font-medium">
                          {message.content}
                        </span>
                      </div>
                    ) : (
                      <p className="text-sm whitespace-pre-line">
                        {message.content}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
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
        </div>
      </div>
    </div>
  );
}

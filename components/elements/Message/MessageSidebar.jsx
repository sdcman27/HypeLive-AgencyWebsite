"use client";

import { Search, Plus, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useEffect, useMemo, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listConversations, setSelectedConversation } from "@/components/redux/slices/chatsSlice";

export default function MessageSidebar({
  groupsExpanded,
  setGroupsExpanded,
  directMessagesExpanded,
  setDirectMessagesExpanded,
  onCreateChat,
}) {
  const dispatch = useDispatch();
  const { conversations, selectedConversationId } = useSelector((state) => state.chats);
  const { items: conversationItems, loading } = conversations;
  
  // Gradient states
  const [showTopGradient, setShowTopGradient] = useState(false);
  const [showBottomGradient, setShowBottomGradient] = useState(false);
  const scrollContainerRef = useRef(null);
  
  // Separate conversations into groups and direct messages
  const { groups, directMessages } = useMemo(() => {
    const groups = conversationItems.filter(conv => conv.isGroup);
    const directMessages = conversationItems.filter(conv => !conv.isGroup);
    return { groups, directMessages };
  }, [conversationItems]);
  
  // Handle scroll for gradient effects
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
    console.log('MessageSidebar: Loading conversations...');
    dispatch(listConversations())
      .unwrap()
      .then((result) => {
        console.log('MessageSidebar: Conversations loaded successfully:', result);
      })
      .catch((error) => {
        console.error('MessageSidebar: Failed to load conversations:', error);
      });
  }, [dispatch]);

  // Debug logging
  useEffect(() => {
    console.log('MessageSidebar state:', { 
      conversationItems, 
      conversationItemsType: Array.isArray(conversationItems) ? 'array' : typeof conversationItems,
      conversationItemsLength: conversationItems?.length,
      loading, 
      groups: groups.length, 
      directMessages: directMessages.length,
      fullConversationsState: conversations
    });
  }, [conversationItems, loading, groups, directMessages, conversations]);
  
  // Gradient scroll effect setup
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
  }, [conversationItems]);
  
  const handleSelectConversation = (conversationId) => {
    dispatch(setSelectedConversation(conversationId));
  };
  
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    
    // If today, show time
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    // If this week, show day
    const daysDiff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (daysDiff < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    }
    
    // Otherwise show date
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };
  
  const renderConversationItem = (conversation) => {
    const isSelected = selectedConversationId === conversation.conversationId;
    const displayName = conversation.name || (conversation.isGroup ? 'Group Chat' : 'Direct Message');
    
    return (
      <div
        key={conversation.conversationId}
        onClick={() => handleSelectConversation(conversation.conversationId)}
        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
          isSelected ? "bg-blue-50" : "hover:bg-gray-100"
        }`}
      >
        <Avatar className="h-10 w-10 bg-gray-300">
          <AvatarImage src={conversation.avatar} />
          <AvatarFallback>
            {displayName.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-base font-bold text-[#0A1629] truncate">
              {displayName}
            </p>
            <span className="text-sm text-[#91929E]">
              {formatTime(conversation.lastMessageAt)}
            </span>
          </div>
          <p className="text-sm text-[#91929E] truncate">
            {conversation.lastMessage || 'No messages yet'}
          </p>
        </div>

        {conversation.unreadCount > 0 && (
          <Badge variant="destructive" className="h-5 min-w-5 text-xs">
            {conversation.unreadCount}
          </Badge>
        )}
      </div>
    );
  };
  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-[22px] border-b border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#0A1629]">
            Conversations
          </span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Search className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onCreateChat}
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
        {loading ? (
          <div className="p-4 text-center">
            <div className="text-sm text-gray-500">Loading conversations...</div>
          </div>
        ) : conversationItems.length === 0 ? (
          <div className="p-4 text-center">
            <div className="text-sm text-gray-500 mb-4">No conversations yet</div>
            <p className="text-xs text-gray-400">Click the + button to start a new chat</p>
          </div>
        ) : (
          <>
            {/* Groups - Only show if there are group conversations */}
            {groups.length > 0 && (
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
                    {groups.map(renderConversationItem)}
                  </div>
                )}
              </div>
            )}

            {/* Direct Messages - Only show if there are direct message conversations */}
            {directMessages.length > 0 && (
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
                    {directMessages.map(renderConversationItem)}
                  </div>
                )}
              </div>
            )}
          </>
        )}
        </div>
      </div>
    </div>
  );
}

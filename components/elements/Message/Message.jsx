"use client";

import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useMessagesHeight } from "@/hooks/useViewportHeight";
import MessageInput from "../../shared/MessageInput";
import MessageBubble from "./MessageBubble";
import ChatHeader from "./ChatHeader";
import MessageSidebar from "./MessageSidebar";
import CreateChatDialog from "./CreateChatDialog";
import ChatDetailsPanel from "./ChatDetailsPanel";
import { 
  getConversationDetails, 
  getMessages, 
  markConversationRead,
  clearSelectedConversation 
} from "@/components/redux/slices/chatsSlice";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Message() {
  const dispatch = useDispatch();
  const { 
    selectedConversationId, 
    currentConversation, 
    messages: messagesState
  } = useSelector((state) => state.chats);
  const currentUser = useSelector((state) => state.user.data);
  
  const [groupsExpanded, setGroupsExpanded] = useLocalStorage('message-sidebar-groups-expanded', true);
  const [directMessagesExpanded, setDirectMessagesExpanded] = useLocalStorage('message-sidebar-direct-messages-expanded', true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);
  
  const messagesEndRef = useRef(null);
  const dynamicHeight = useMessagesHeight();
  
  // Get current conversation messages
  const currentMessages = selectedConversationId ? messagesState[selectedConversationId] : null;
  const conversationDetails = currentConversation.details;
  
  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current && currentMessages?.items) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentMessages?.items]);
  
  // Load conversation details and messages when selected
  useEffect(() => {
    if (selectedConversationId) {
      dispatch(getConversationDetails(selectedConversationId));
      dispatch(getMessages({ conversationId: selectedConversationId, page: 1 }));
      
      // Mark as read when opening conversation
      dispatch(markConversationRead(selectedConversationId));
    }
  }, [selectedConversationId, dispatch]);
  
  const handleCreateChat = () => {
    setShowCreateDialog(true);
  };

  const handleToggleDetailsPanel = () => {
    setShowDetailsPanel(!showDetailsPanel);
  };
  
  const renderChatContent = () => {
    if (!selectedConversationId) {
      return (
        <div className="flex-1 flex items-center justify-center flex-col gap-4 text-gray-500">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Select a conversation</h3>
            <p className="text-sm">Choose a conversation from the sidebar to start messaging</p>
          </div>
          <Button 
            onClick={handleCreateChat}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Start New Chat
          </Button>
        </div>
      );
    }
    
    if (currentConversation.loading) {
      return (
        <div className="flex-1 flex items-center justify-center text-gray-500">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p>Loading conversation...</p>
          </div>
        </div>
      );
    }
    
    if (!conversationDetails) {
      return (
        <div className="flex-1 flex items-center justify-center text-gray-500">
          <p>Failed to load conversation</p>
        </div>
      );
    }
    
    const messages = currentMessages?.items || [];
    const isLoading = currentMessages?.loading || false;
    
    return (
      <>
        <ChatHeader
          name={conversationDetails.name}
          isGroup={conversationDetails.isGroup}
          participants={conversationDetails.participants}
          conversationId={selectedConversationId}
          onToggleDetails={handleToggleDetailsPanel}
        />
        
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {isLoading && messages.length === 0 ? (
            <div className="flex justify-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <p className="text-lg font-medium mb-2">No messages yet</p>
                <p className="text-sm">Start the conversation by sending a message!</p>
              </div>
            </div>
          ) : (
            messages.slice().reverse().map((message) => (
              <MessageBubble 
                key={message.id} 
                msg={{
                  id: message.id,
                  sender: message.senderUsername,
                  avatar: message.senderAvatar,
                  text: message.content,
                  time: new Date(message.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  }),
                  fromMe: message.senderId === currentUser?.id || message.senderId === currentUser?.userId,
                  isOptimistic: message.isOptimistic
                }}
              />
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <MessageInput 
          conversationId={selectedConversationId}
          disabled={false}
        />
      </>
    );
  };


  return (
    <div className="text-[#07052A] bg-[#F9FCFF]">
      <h2 className="text-4xl font-semibold text-secondary mb-4">Messages</h2>

      <div className="w-full bg-white rounded-[12px] border border-[#EAECF0] flex flex-col sm:flex-row overflow-hidden mx-auto" style={{ height: dynamicHeight }}>
        <MessageSidebar
          groupsExpanded={groupsExpanded}
          setGroupsExpanded={setGroupsExpanded}
          directMessagesExpanded={directMessagesExpanded}
          setDirectMessagesExpanded={setDirectMessagesExpanded}
          onCreateChat={handleCreateChat}
        />

        <div className="flex-1 flex flex-col min-h-0">
          {renderChatContent()}
        </div>

        {/* Chat Details Panel */}
        {showDetailsPanel && selectedConversationId && (
          <ChatDetailsPanel
            isOpen={showDetailsPanel}
            onClose={() => setShowDetailsPanel(false)}
            conversationDetails={conversationDetails}
            currentUser={currentUser}
          />
        )}
      </div>
      
      <CreateChatDialog 
        isOpen={showCreateDialog} 
        onClose={() => setShowCreateDialog(false)} 
      />
    </div>
  );
}

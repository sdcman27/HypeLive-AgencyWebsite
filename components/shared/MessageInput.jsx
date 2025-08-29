"use client";

import { useState, useRef, useEffect, useMemo, Suspense, lazy } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { sendMessage, addOptimisticMessage, removeOptimisticMessage } from "@/components/redux/slices/chatsSlice";
import { toast } from "sonner";
import {
  AddLinkIcon,
  AddMentionIcon,
  AttachmentIcon,
  SendIcon,
  SmilyIcon,
} from "@/components/assets";

// Lazy load emoji picker to improve initial performance
const EmojiPicker = lazy(() => import('emoji-picker-react'));

export default function MessageInput({ conversationId, disabled = false }) {
  const [input, setInput] = useState('');
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const [selectedMentionIndex, setSelectedMentionIndex] = useState(0);
  const [cursorPosition, setCursorPosition] = useState(0);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  const inputRef = useRef(null);
  const dispatch = useDispatch();
  const { sending, currentConversation } = useSelector((state) => state.chats);
  const currentUser = useSelector((state) => state.user.data);
  
  // Get conversation participants for mentions
  const participants = useMemo(() => {
    if (!currentConversation?.details?.participants) return [];
    return currentConversation.details.participants
      .filter(p => p.userId !== currentUser?.id && p.userId !== currentUser?.userId)
      .map(p => ({
        id: p.userId,
        username: p.username || `${p.firstName || ''} ${p.lastName || ''}`.trim() || p.email,
        avatar: p.avatar
      }));
  }, [currentConversation?.details?.participants, currentUser]);
  
  const handleSendMessage = async () => {
    if (!input.trim() || !conversationId || sending) return;
    
    const messageContent = input.trim();
    const tempId = `temp_${Date.now()}`;
    
    // Add optimistic message
    dispatch(addOptimisticMessage({
      conversationId,
      tempId,
      content: messageContent,
      senderId: currentUser?.id || currentUser?.userId
    }));
    
    // Clear input immediately
    setInput('');
    
    try {
      await dispatch(sendMessage({
        conversationId,
        content: messageContent
      })).unwrap();
      
      // Refocus input after successful send
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    } catch (error) {
      toast.error(error?.message || 'Failed to send message');
      // Remove optimistic message on error
      dispatch(removeOptimisticMessage({ tempId, conversationId }));
      // Refocus input even on error
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  };
  
  // Filter participants based on mention query
  const filteredParticipants = useMemo(() => {
    if (!mentionQuery) return participants;
    return participants.filter(p => 
      p.username.toLowerCase().includes(mentionQuery.toLowerCase())
    );
  }, [participants, mentionQuery]);

  // Extract mention detection logic to reuse
  const checkForMentions = (value, cursorPos) => {
    const textBeforeCursor = value.substring(0, cursorPos);
    const mentionMatch = textBeforeCursor.match(/@([\w]*)$/);
    
    if (mentionMatch && currentConversation?.details?.isGroup) {
      setMentionQuery(mentionMatch[1]);
      setShowMentions(true);
      setSelectedMentionIndex(0);
    } else {
      setShowMentions(false);
      setMentionQuery('');
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    const cursorPos = e.target.selectionStart;
    setInput(value);
    setCursorPosition(cursorPos);
    
    // Check for @ mentions
    checkForMentions(value, cursorPos);
  };

  const handleMentionSelect = (participant) => {
    const textBeforeCursor = input.substring(0, cursorPosition);
    const textAfterCursor = input.substring(cursorPosition);
    
    // Replace the @query with @username
    const mentionMatch = textBeforeCursor.match(/@([\w]*)$/);
    if (mentionMatch) {
      const beforeMention = textBeforeCursor.substring(0, mentionMatch.index);
      const newText = `${beforeMention}@${participant.username} ${textAfterCursor}`;
      setInput(newText);
      
      // Set cursor position after the mention
      setTimeout(() => {
        const newCursorPos = beforeMention.length + participant.username.length + 2;
        inputRef.current?.setSelectionRange(newCursorPos, newCursorPos);
        inputRef.current?.focus();
      }, 0);
    }
    
    setShowMentions(false);
    setMentionQuery('');
  };

  const handleKeyPress = (e) => {
    if (showMentions && filteredParticipants.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedMentionIndex(prev => 
          prev < filteredParticipants.length - 1 ? prev + 1 : 0
        );
        return;
      }
      
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedMentionIndex(prev => 
          prev > 0 ? prev - 1 : filteredParticipants.length - 1
        );
        return;
      }
      
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        if (filteredParticipants[selectedMentionIndex]) {
          handleMentionSelect(filteredParticipants[selectedMentionIndex]);
        }
        return;
      }
      
      if (e.key === 'Escape') {
        setShowMentions(false);
        setMentionQuery('');
        return;
      }
    }
    
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };


  // Close mentions and emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if click is outside mentions, emoji picker, and emoji button
      const isOutsideMentions = !event.target.closest('.mention-dropdown');
      const isOutsideEmojiPicker = !event.target.closest('.emoji-picker-container');
      const isOutsideEmojiButton = !event.target.closest('.emoji-button');
      
      if (isOutsideMentions && isOutsideEmojiPicker && isOutsideEmojiButton) {
        setShowMentions(false);
        setShowEmojiPicker(false);
      } else if (isOutsideMentions) {
        // Only close mentions if clicking outside mentions but not emoji stuff
        setShowMentions(false);
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Handle @ mention icon click
  const handleMentionIconClick = () => {
    if (!currentConversation?.details?.isGroup || disabled) return;
    
    const currentCursorPos = inputRef.current?.selectionStart || input.length;
    const textBefore = input.substring(0, currentCursorPos);
    const textAfter = input.substring(currentCursorPos);
    
    // Add @ at cursor position
    const newText = textBefore + '@' + textAfter;
    const newCursorPos = currentCursorPos + 1;
    
    setInput(newText);
    setCursorPosition(newCursorPos);
    
    // Use setTimeout to ensure state has updated before checking for mentions
    setTimeout(() => {
      checkForMentions(newText, newCursorPos);
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  // Handle emoji selection
  const handleEmojiSelect = (emojiObject) => {
    const currentCursorPos = inputRef.current?.selectionStart || input.length;
    const textBefore = input.substring(0, currentCursorPos);
    const textAfter = input.substring(currentCursorPos);
    
    const newText = textBefore + emojiObject.emoji + textAfter;
    const newCursorPos = currentCursorPos + emojiObject.emoji.length;
    
    setInput(newText);
    setShowEmojiPicker(false);
    
    // Focus input and set cursor position after emoji
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  // Handle emoji button click
  const handleEmojiButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    
    setShowEmojiPicker(!showEmojiPicker);
    setShowMentions(false); // Close mentions if open
  };

  return (
    <div className="bg-white border-t border-gray-200 p-4">
      <div className="flex items-center gap-3">
        <AttachmentIcon />
        <AddLinkIcon />
        {/* Only show @ mention button in group chats */}
        {currentConversation?.details?.isGroup && (
          <button 
            onClick={handleMentionIconClick}
            disabled={disabled}
            className={`transition-opacity ${
              !disabled 
                ? 'hover:opacity-75 cursor-pointer' 
                : 'opacity-50 cursor-not-allowed'
            }`}
            type="button"
          >
            <AddMentionIcon />
          </button>
        )}

        <div className="flex-1 relative">
          <div className="relative">
            <Input
              ref={inputRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              placeholder={disabled ? "Select a conversation to start messaging" : currentConversation?.details?.isGroup ? "Type your message here... Use @ to mention users" : "Type your message here..."}
              disabled={disabled || sending}
              className="pr-20 border-gray-300 focus:border-blue-500 focus:ring-blue-500 h-10"
            />
            
            {/* Mention Suggestions Dropdown */}
            {showMentions && filteredParticipants.length > 0 && (
              <div className="mention-dropdown absolute bottom-12 left-0 right-20 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto">
                {filteredParticipants.map((participant, index) => (
                  <div
                    key={participant.id}
                    onClick={() => handleMentionSelect(participant)}
                    className={`flex items-center gap-3 p-3 cursor-pointer transition-colors ${
                      index === selectedMentionIndex ? 'bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
                      {participant.username[0]?.toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">@{participant.username}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Emoji Picker */}
            {showEmojiPicker && (
              <div className="emoji-picker-container absolute bottom-12 right-0 z-[60] bg-white rounded-lg shadow-lg border border-gray-200">
                <style jsx>{`
                  .emoji-picker-container :global(.epr-category-nav button:focus),
                  .emoji-picker-container :global(.epr-category-nav button:focus-visible) {
                    outline: none !important;
                    box-shadow: none !important;
                    border: none !important;
                  }
                  .emoji-picker-container :global(.epr-category-nav button:focus):after,
                  .emoji-picker-container :global(.epr-category-nav button:focus-visible):after {
                    display: none !important;
                  }
                `}</style>
                <Suspense fallback={
                  <div className="w-[300px] h-[350px] flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                }>
                  <EmojiPicker
                    onEmojiClick={handleEmojiSelect}
                    width={300}
                    height={350}
                    previewConfig={{ showPreview: false }}
                    lazyLoadEmojis={true}
                    searchDisabled={false}
                    skinTonesDisabled={false}
                    style={{
                      '--epr-category-navigation-button-size': '24px',
                      '--epr-category-navigation-button-active-bg': '#3F8CFF',
                      '--epr-category-navigation-button-active-color': 'white',
                      '--epr-category-navigation-button-hover-bg': '#f0f0f0',
                      '--epr-category-navigation-button-border-radius': '4px'
                    }}
                  />
                </Suspense>
              </div>
            )}
            
          </div>

          {/* Emoji button */}
          <div className="absolute right-12 top-1/2 -translate-y-1/2 mr-3 emoji-button">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleEmojiButtonClick}
              disabled={disabled}
              className={`h-6 w-6 p-0 !justify-start transition-opacity ${
                disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-75 cursor-pointer'
              } ${showEmojiPicker ? 'bg-blue-100' : ''}`}
              title="Click to open emoji picker"
            >
              <SmilyIcon />
            </Button>
          </div>

          {/* Send button */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 rounded-2xl">
            <Button
              size="sm"
              onClick={handleSendMessage}
              disabled={disabled || !input.trim() || sending}
              className="bg-[#3F8CFF] hover:bg-blue-600 h-9 w-9 p-0 cursor-pointer"
            >
              <SendIcon />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

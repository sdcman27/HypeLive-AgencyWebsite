"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function MessageBubble({ msg = {} }) {
  const {
    fromMe = false,
    avatar = "",
    sender = "",
    text = "",
    time = "",
    isOptimistic = false,
    postTitle = null,
    postThumbnail = null,
    postUrl = null,
    streamTitle = null,
    streamThumbnail = null
  } = msg;
  
  const hasAttachment = postTitle || streamTitle;
  const displayText = text || (postTitle ? `Shared: ${postTitle}` : streamTitle ? `Live Stream: ${streamTitle}` : '');
  
  // Check if message is emoji-only (1-3 emojis with no other text)
  const isEmojiOnly = (text) => {
    if (!text) return false;
    // Remove all emojis and check if anything remains
    const textWithoutEmojis = text.replace(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu, '').trim();
    // Count emojis
    const emojiCount = (text.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu) || []).length;
    
    return textWithoutEmojis === '' && emojiCount >= 1 && emojiCount <= 3;
  };
  
  const isLargeEmoji = isEmojiOnly(displayText);
  
  // Parse mentions in text
  const parseMessageWithMentions = (text) => {
    if (!text) return text;
    
    const mentionRegex = /@(\w+)/g;
    const parts = text.split(mentionRegex);
    
    return parts.map((part, index) => {
      // Every odd index is a username (captured group from regex)
      if (index % 2 === 1) {
        return (
          <span 
            key={index} 
            className={`font-medium ${
              fromMe ? 'text-blue-100 bg-blue-600/30' : 'text-blue-600 bg-blue-100'
            } px-1 py-0.5 rounded`}
          >
            @{part}
          </span>
        );
      }
      return part;
    });
  };

  const initials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  // Special layout for large emoji messages
  if (isLargeEmoji) {
    return (
      <div
        className={`flex items-end ${fromMe ? "justify-end" : "justify-start"}`}
      >
        {!fromMe && (
          <Avatar className="w-8 h-8 mr-2 bg-gray-300">
            <AvatarImage src={avatar} alt={sender} />
            <AvatarFallback>{initials(sender)}</AvatarFallback>
          </Avatar>
        )}

        <div className={`flex flex-col ${fromMe ? 'items-end' : 'items-start'} ${isOptimistic ? 'opacity-70' : ''}`}>
          {/* Large emoji display */}
          <div className="text-6xl leading-none mb-1">
            {displayText}
          </div>
          
          {/* Time below emoji */}
          {time && (
            <span className="text-[10px] italic text-white bg-[#3F8CFF] px-2 py-1 rounded-md">
              {time}
            </span>
          )}
        </div>

        {fromMe && (
          <Avatar className="w-8 h-8 ml-2 bg-gray-300">
            <AvatarImage src={avatar} alt={sender} />
            <AvatarFallback>{initials(sender)}</AvatarFallback>
          </Avatar>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex items-end ${fromMe ? "justify-end" : "justify-start"}`}
    >
      {!fromMe && (
        <Avatar className="w-8 h-8 mr-2 bg-gray-300">
          <AvatarImage src={avatar} alt={sender} />
          <AvatarFallback>{initials(sender)}</AvatarFallback>
        </Avatar>
      )}

      <div
        className={`max-w-[70%] ${
          fromMe
            ? "bg-[#3F8CFF] text-white rounded-tl-xl"
            : "bg-[#F3F3F3] text-black rounded-[0px_12px_12px_12px]"
        } rounded-lg px-4 py-2 ${isOptimistic ? 'opacity-70' : ''}`}
      >
        {/* Attachment preview */}
        {hasAttachment && (
          <div className="mb-2">
            {postThumbnail && (
              <img 
                src={postThumbnail} 
                alt={postTitle}
                className="w-full h-32 object-cover rounded mb-2"
              />
            )}
            {streamThumbnail && (
              <img 
                src={streamThumbnail} 
                alt={streamTitle}
                className="w-full h-32 object-cover rounded mb-2"
              />
            )}
            {postUrl && (
              <a 
                href={postUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`text-sm underline ${fromMe ? 'text-blue-100' : 'text-blue-600'}`}
              >
                View Post
              </a>
            )}
          </div>
        )}
        
        {/* Message content */}
        {displayText && (
          <div className="flex items-end justify-between gap-2 text-sm">
            <span className="break-words flex-1">{parseMessageWithMentions(displayText)}</span>
            <div className="flex items-center gap-1">
              {isOptimistic && (
                <span className={`text-xs ${fromMe ? 'text-blue-200' : 'text-gray-500'}`}>
                  •••
                </span>
              )}
              {time && (
                <span
                  className={`text-[10px] italic ${
                    fromMe ? "text-[#EAECF0]" : "text-[#999]"
                  } whitespace-nowrap`}
                >
                  {time}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {fromMe && (
        <Avatar className="w-8 h-8 ml-2 bg-gray-300">
          <AvatarImage src={avatar} alt={sender} />
          <AvatarFallback>{initials(sender)}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

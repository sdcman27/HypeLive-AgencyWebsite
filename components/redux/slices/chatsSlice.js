import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getData, postData, patchData, deleteData } from "@/api/apiConfig";

// Constants
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const API_ENDPOINTS = {
  CHATS: '/agency/chats',
  CHAT_DETAILS: (conversationId) => `/agency/chats/${conversationId}`,
  MESSAGES: (conversationId) => `/agency/chats/${conversationId}/messages`,
  SEND_MESSAGE: (conversationId) => `/agency/chats/${conversationId}/messages`,
  MARK_READ: (conversationId) => `/agency/chats/${conversationId}/read`,
  PARTICIPANTS: (conversationId) => `/agency/chats/${conversationId}/participants`,
  REMOVE_PARTICIPANT: (conversationId, userId) => `/agency/chats/${conversationId}/participants/${userId}`,
};

// Async Thunks

// GET /agency/chats — List my conversations
export const listConversations = createAsyncThunk(
  "chats/listConversations",
  async ({ page = DEFAULT_PAGE, limit = DEFAULT_LIMIT } = {}, { rejectWithValue }) => {
    try {
      const response = await getData(API_ENDPOINTS.CHATS, { page, limit });
      return response?.items ?? response ?? [];
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to load conversations");
    }
  }
);

// GET /agency/chats/:conversationId — Conversation details
export const getConversationDetails = createAsyncThunk(
  "chats/getConversationDetails",
  async (conversationId, { rejectWithValue }) => {
    try {
      const response = await getData(API_ENDPOINTS.CHAT_DETAILS(conversationId));
      return response;
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to load conversation details");
    }
  }
);

// GET /agency/chats/:conversationId/messages — List messages
export const getMessages = createAsyncThunk(
  "chats/getMessages",
  async ({ conversationId, page = DEFAULT_PAGE, limit = DEFAULT_LIMIT }, { rejectWithValue }) => {
    try {
      const response = await getData(API_ENDPOINTS.MESSAGES(conversationId), { page, limit });
      return {
        conversationId,
        messages: Array.isArray(response) ? response : [],
        page,
        hasMore: Array.isArray(response) && response.length === limit
      };
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to load messages");
    }
  }
);

// POST /agency/chats/:conversationId/messages — Send a message
export const sendMessage = createAsyncThunk(
  "chats/sendMessage",
  async ({ conversationId, content, postId, liveStreamId }, { rejectWithValue }) => {
    try {
      const body = {};
      if (content) body.content = content;
      if (postId) body.postId = postId;
      if (liveStreamId) body.liveStreamId = liveStreamId;

      // Validate at least one field is provided
      if (!content && !postId && !liveStreamId) {
        return rejectWithValue("At least one of content, postId, or liveStreamId is required");
      }

      const response = await postData(API_ENDPOINTS.SEND_MESSAGE(conversationId), body);
      return {
        conversationId,
        message: response.data || response
      };
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to send message");
    }
  }
);

// POST /agency/chats/:conversationId/read — Mark conversation read
export const markConversationRead = createAsyncThunk(
  "chats/markRead",
  async (conversationId, { rejectWithValue }) => {
    try {
      await postData(API_ENDPOINTS.MARK_READ(conversationId));
      return { conversationId };
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to mark conversation as read");
    }
  }
);

// POST /agency/chats — Create conversation
export const createConversation = createAsyncThunk(
  "chats/createConversation",
  async ({ agencyId, isGroup, name, participantIds }, { rejectWithValue }) => {
    try {
      const body = { agencyId, isGroup, participantIds };
      if (name) body.name = name;

      const response = await postData(API_ENDPOINTS.CHATS, body);
      return {
        conversation: response.conversation,
        created: response.created
      };
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to create conversation");
    }
  }
);

// PATCH /agency/chats/:conversationId — Rename conversation
export const renameConversation = createAsyncThunk(
  "chats/renameConversation",
  async ({ conversationId, name }, { rejectWithValue }) => {
    try {
      await patchData(API_ENDPOINTS.CHAT_DETAILS(conversationId), { name });
      return { conversationId, name };
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to rename conversation");
    }
  }
);

// POST /agency/chats/:conversationId/participants — Add participants
export const addParticipants = createAsyncThunk(
  "chats/addParticipants",
  async ({ conversationId, userIds }, { rejectWithValue }) => {
    try {
      await postData(API_ENDPOINTS.PARTICIPANTS(conversationId), { userIds });
      return { conversationId, userIds };
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to add participants");
    }
  }
);

// DELETE /agency/chats/:conversationId/participants/:userId — Remove participant
export const removeParticipant = createAsyncThunk(
  "chats/removeParticipant",
  async ({ conversationId, userId }, { rejectWithValue }) => {
    try {
      await deleteData(API_ENDPOINTS.REMOVE_PARTICIPANT(conversationId, userId));
      return { conversationId, userId };
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to remove participant");
    }
  }
);

const chatsSlice = createSlice({
  name: "chats",
  initialState: {
    // Conversations list
    conversations: {
      items: [],
      loading: false,
      error: null,
      page: 1,
      hasMore: true
    },
    
    // Current conversation details
    currentConversation: {
      details: null,
      loading: false,
      error: null
    },
    
    // Messages for conversations
    messages: {
      // Structure: { [conversationId]: { items: [], loading: false, error: null, page: 1, hasMore: true } }
    },
    
    // UI state
    selectedConversationId: null,
    
    // Action states
    sending: false,
    sendError: null,
    creating: false,
    createError: null,
    
    // Optimistic updates
    optimisticMessages: []
  },
  
  reducers: {
    // UI actions
    setSelectedConversation: (state, action) => {
      state.selectedConversationId = action.payload;
    },
    
    clearSelectedConversation: (state) => {
      state.selectedConversationId = null;
      state.currentConversation.details = null;
    },
    
    // Optimistic message handling
    addOptimisticMessage: (state, action) => {
      const { conversationId, tempId, content, senderId } = action.payload;
      const optimisticMessage = {
        id: tempId,
        conversationId,
        senderId,
        content,
        createdAt: new Date().toISOString(),
        isOptimistic: true,
        senderUsername: 'You', // Will be updated when real message comes back
        senderAvatar: null
      };
      
      state.optimisticMessages.push(optimisticMessage);
      
      // Also add to messages array if it exists
      if (state.messages[conversationId]) {
        state.messages[conversationId].items.unshift(optimisticMessage);
      }
    },
    
    removeOptimisticMessage: (state, action) => {
      const { tempId, conversationId } = action.payload;
      state.optimisticMessages = state.optimisticMessages.filter(msg => msg.id !== tempId);
      
      // Remove from messages array too
      if (state.messages[conversationId]) {
        state.messages[conversationId].items = state.messages[conversationId].items.filter(
          msg => msg.id !== tempId
        );
      }
    },
    
    // Handle real-time message updates
    addRealtimeMessage: (state, action) => {
      const message = action.payload;
      const { conversationId } = message;
      
      // Remove any optimistic message with same temp content
      state.optimisticMessages = state.optimisticMessages.filter(
        opt => !(opt.conversationId === conversationId && opt.content === message.content)
      );
      
      // Add to messages if conversation is loaded
      if (state.messages[conversationId]) {
        // Check if message already exists (avoid duplicates)
        const exists = state.messages[conversationId].items.some(msg => msg.id === message.id);
        if (!exists) {
          state.messages[conversationId].items.unshift(message);
        }
      }
      
      // Update conversation lastMessageAt
      const conversation = state.conversations.items.find(conv => conv.conversationId === conversationId);
      if (conversation) {
        conversation.lastMessageAt = message.createdAt;
        // Move to top of list
        state.conversations.items = [
          conversation,
          ...state.conversations.items.filter(conv => conv.conversationId !== conversationId)
        ];
      }
    },
    
    clearMessages: (state, action) => {
      const conversationId = action.payload;
      if (state.messages[conversationId]) {
        delete state.messages[conversationId];
      }
    }
  },
  
  extraReducers: (builder) => {
    // List conversations
    builder
      .addCase(listConversations.pending, (state) => {
        state.conversations.loading = true;
        state.conversations.error = null;
      })
      .addCase(listConversations.fulfilled, (state, action) => {
        state.conversations.loading = false;
        const conversations = Array.isArray(action.payload) ? action.payload : [];
        
        if (state.conversations.page === 1) {
          state.conversations.items = conversations;
        } else {
          // Append for pagination
          state.conversations.items = [...state.conversations.items, ...conversations];
        }
        
        state.conversations.hasMore = conversations.length === DEFAULT_LIMIT;
      })
      .addCase(listConversations.rejected, (state, action) => {
        state.conversations.loading = false;
        state.conversations.error = action.payload;
      });

    // Get conversation details
    builder
      .addCase(getConversationDetails.pending, (state) => {
        state.currentConversation.loading = true;
        state.currentConversation.error = null;
      })
      .addCase(getConversationDetails.fulfilled, (state, action) => {
        state.currentConversation.loading = false;
        state.currentConversation.details = action.payload;
      })
      .addCase(getConversationDetails.rejected, (state, action) => {
        state.currentConversation.loading = false;
        state.currentConversation.error = action.payload;
      });

    // Get messages
    builder
      .addCase(getMessages.pending, (state, action) => {
        const { conversationId } = action.meta.arg;
        if (!state.messages[conversationId]) {
          state.messages[conversationId] = { items: [], loading: false, error: null, page: 1, hasMore: true };
        }
        state.messages[conversationId].loading = true;
        state.messages[conversationId].error = null;
      })
      .addCase(getMessages.fulfilled, (state, action) => {
        const { conversationId, messages, page, hasMore } = action.payload;
        
        if (!state.messages[conversationId]) {
          state.messages[conversationId] = { items: [], loading: false, error: null, page: 1, hasMore: true };
        }
        
        const conversationMessages = state.messages[conversationId];
        conversationMessages.loading = false;
        conversationMessages.hasMore = hasMore;
        conversationMessages.page = page;
        
        if (page === 1) {
          // First load - replace messages
          conversationMessages.items = messages;
        } else {
          // Pagination - append older messages
          conversationMessages.items = [...conversationMessages.items, ...messages];
        }
      })
      .addCase(getMessages.rejected, (state, action) => {
        const { conversationId } = action.meta.arg;
        if (state.messages[conversationId]) {
          state.messages[conversationId].loading = false;
          state.messages[conversationId].error = action.payload;
        }
      });

    // Send message
    builder
      .addCase(sendMessage.pending, (state) => {
        state.sending = true;
        state.sendError = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sending = false;
        const { conversationId, message } = action.payload;
        
        // Remove corresponding optimistic message
        const optimisticIndex = state.optimisticMessages.findIndex(
          opt => opt.conversationId === conversationId && opt.content === message.content
        );
        if (optimisticIndex !== -1) {
          state.optimisticMessages.splice(optimisticIndex, 1);
        }
        
        // Add real message
        if (state.messages[conversationId]) {
          // Remove optimistic message from conversation messages too
          state.messages[conversationId].items = state.messages[conversationId].items.filter(
            msg => !(msg.isOptimistic && msg.content === message.content)
          );
          
          // Add real message
          const exists = state.messages[conversationId].items.some(msg => msg.id === message.id);
          if (!exists) {
            state.messages[conversationId].items.unshift(message);
          }
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.sending = false;
        state.sendError = action.payload;
      });

    // Create conversation
    builder
      .addCase(createConversation.pending, (state) => {
        state.creating = true;
        state.createError = null;
      })
      .addCase(createConversation.fulfilled, (state, action) => {
        state.creating = false;
        const { conversation, created } = action.payload;
        
        if (created || !state.conversations.items.some(conv => conv.conversationId === conversation.id)) {
          // Add to conversations list
          state.conversations.items.unshift({
            conversationId: conversation.id,
            name: conversation.name,
            isGroup: conversation.isGroup,
            agencyId: conversation.agencyId,
            lastMessageAt: conversation.lastMessageAt || conversation.createdAt
          });
        }
        
        // Set as selected conversation
        state.selectedConversationId = conversation.id;
      })
      .addCase(createConversation.rejected, (state, action) => {
        state.creating = false;
        state.createError = action.payload;
      });

    // Mark conversation read
    builder
      .addCase(markConversationRead.fulfilled, (state, action) => {
        const { conversationId } = action.payload;
        // Could update unread count here if we track it
      });

    // Rename conversation
    builder
      .addCase(renameConversation.fulfilled, (state, action) => {
        const { conversationId, name } = action.payload;
        
        // Update in conversations list
        const conversation = state.conversations.items.find(conv => conv.conversationId === conversationId);
        if (conversation) {
          conversation.name = name;
        }
        
        // Update current conversation details
        if (state.currentConversation.details?.id === conversationId) {
          state.currentConversation.details.name = name;
        }
      });
  }
});

export const {
  setSelectedConversation,
  clearSelectedConversation,
  addOptimisticMessage,
  removeOptimisticMessage,
  addRealtimeMessage,
  clearMessages
} = chatsSlice.actions;

export default chatsSlice.reducer;
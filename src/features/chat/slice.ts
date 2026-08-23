import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { ChatRole, type ChatMessage, type Conversation } from "@/types";
import type { AsyncStatus } from "@/store/thunk-helpers";
import {
  createConversation,
  deleteConversation,
  fetchConversation,
  fetchConversations,
} from "./thunk";

export interface ChatState {
  conversations: Conversation[];
  current: Conversation | null;
  messages: ChatMessage[];
  status: AsyncStatus;
  error: string | null;
  /** Assistant text accumulated so far in the in-flight reply. */
  streamingReply: string | null;
}

const initialState: ChatState = {
  conversations: [],
  current: null,
  messages: [],
  status: "idle",
  error: null,
  streamingReply: null,
};

/** Optimistic message shown immediately; replaced when the server confirms. */
function localMessage(conversationId: string, content: string): ChatMessage {
  return {
    id: `local-${Date.now()}`,
    conversationId,
    role: ChatRole.USER,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    messageSent(state, action: PayloadAction<{ conversationId: string; content: string }>) {
      state.messages.push(localMessage(action.payload.conversationId, action.payload.content));
      state.streamingReply = "";
      state.error = null;
    },
    replyDeltaReceived(state, action: PayloadAction<string>) {
      state.streamingReply = (state.streamingReply ?? "") + action.payload;
    },
    replyCompleted(state, action: PayloadAction<ChatMessage>) {
      state.messages.push(action.payload);
      state.streamingReply = null;
      const conversation = state.conversations.find((item) => item.id === action.payload.conversationId);
      if (conversation) {
        conversation.lastMessageAt = action.payload.createdAt;
      }
    },
    replyFailed(state, action: PayloadAction<string>) {
      state.streamingReply = null;
      state.error = action.payload;
    },
    conversationCleared(state) {
      state.current = null;
      state.messages = [];
      state.streamingReply = null;
      state.error = null;
      state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.conversations = action.payload;
      })
      .addCase(fetchConversation.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchConversation.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.current = action.payload;
        state.messages = action.payload.messages ?? [];
      })
      .addCase(fetchConversation.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load this conversation";
      })
      .addCase(createConversation.fulfilled, (state, action) => {
        state.conversations.unshift(action.payload);
        state.current = action.payload;
        state.messages = [];
      })
      .addCase(deleteConversation.fulfilled, (state, action) => {
        state.conversations = state.conversations.filter((item) => item.id !== action.payload);
        if (state.current?.id === action.payload) {
          state.current = null;
          state.messages = [];
        }
      });
  },
});

export const {
  messageSent,
  replyDeltaReceived,
  replyCompleted,
  replyFailed,
  conversationCleared,
} = chatSlice.actions;

export default chatSlice.reducer;

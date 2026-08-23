import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ApplicationMessage, UnreadCount } from "@/types";
import type { AsyncStatus } from "@/store/thunk-helpers";
import { fetchMessages, fetchUnreadCounts, markThreadRead, sendMessage } from "./thunk";

export interface MessagesState {
  items: ApplicationMessage[];
  status: AsyncStatus;
  error: string | null;
  unread: UnreadCount[];
}

const initialState: MessagesState = {
  items: [],
  status: "idle",
  error: null,
  unread: [],
};

/** The live stream can echo a message this client already has. */
function upsert(items: ApplicationMessage[], message: ApplicationMessage) {
  if (items.some((item) => item.id === message.id)) return;
  items.push(message);
}

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    messageReceived(state, action: PayloadAction<ApplicationMessage>) {
      upsert(state.items, action.payload);
    },
    threadCleared(state) {
      state.items = [];
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load this conversation";
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        upsert(state.items, action.payload);
      })
      .addCase(markThreadRead.fulfilled, (state, action) => {
        state.unread = state.unread.filter((item) => item.applicationId !== action.payload);
      })
      .addCase(fetchUnreadCounts.fulfilled, (state, action) => {
        state.unread = action.payload;
      });
  },
});

export const { messageReceived, threadCleared } = messagesSlice.actions;
export default messagesSlice.reducer;

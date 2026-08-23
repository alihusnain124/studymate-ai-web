import { createAsyncThunk } from "@reduxjs/toolkit";
import { messagesApi } from "./services";

export const fetchMessages = createAsyncThunk("messages/fetchAll", (applicationId: string) =>
  messagesApi.list(applicationId),
);

export const sendMessage = createAsyncThunk(
  "messages/send",
  ({ applicationId, content }: { applicationId: string; content: string }) =>
    messagesApi.send(applicationId, content),
);

export const markThreadRead = createAsyncThunk(
  "messages/markRead",
  async (applicationId: string) => {
    await messagesApi.markRead(applicationId);
    return applicationId;
  },
);

export const fetchUnreadCounts = createAsyncThunk("messages/unread", () =>
  messagesApi.unreadCounts(),
);

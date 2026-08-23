import { createAsyncThunk } from "@reduxjs/toolkit";
import { chatApi } from "./services";

export const fetchConversations = createAsyncThunk("chat/fetchAll", () => chatApi.list());

export const fetchConversation = createAsyncThunk("chat/fetchOne", (id: string) =>
  chatApi.getById(id),
);

export const createConversation = createAsyncThunk(
  "chat/create",
  (applicationId: string | undefined) => chatApi.create(applicationId),
);

export const deleteConversation = createAsyncThunk("chat/delete", async (id: string) => {
  await chatApi.remove(id);
  return id;
});

import { createAsyncThunk } from "@reduxjs/toolkit";
import { invitationsApi } from "./services";

export const createInvitation = createAsyncThunk("invitations/create", (email: string) =>
  invitationsApi.create(email),
);

export const fetchInvitationByToken = createAsyncThunk("invitations/fetchByToken", (token: string) =>
  invitationsApi.getByToken(token),
);

export const acceptInvitation = createAsyncThunk("invitations/accept", (token: string) =>
  invitationsApi.accept(token),
);

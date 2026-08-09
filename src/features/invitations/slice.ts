import { createSlice } from "@reduxjs/toolkit";
import type { InvitationLookup } from "@/types";
import type { AsyncStatus } from "@/store/thunk-helpers";
import { fetchInvitationByToken } from "./thunk";

export interface InvitationsState {
  current: InvitationLookup | null;
  status: AsyncStatus;
  error: string | null;
}

const initialState: InvitationsState = {
  current: null,
  status: "idle",
  error: null,
};

const invitationsSlice = createSlice({
  name: "invitations",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvitationByToken.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchInvitationByToken.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.current = action.payload;
      })
      .addCase(fetchInvitationByToken.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Invitation not found";
      });
  },
});

export default invitationsSlice.reducer;

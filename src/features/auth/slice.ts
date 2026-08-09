import { createSlice } from "@reduxjs/toolkit";
import type { AuthUser } from "@/types";
import type { AsyncStatus } from "@/store/thunk-helpers";
import { bootstrapAuth, loginUser, logoutUser, registerUser, verifyLoginOtp } from "./thunk";

export interface AuthState {
  user: AuthUser | null;
  status: AsyncStatus;
  error: string | null;
  /** True once the silent-refresh bootstrap on app load has resolved. */
  initialized: boolean;
  /** Set after step 1 (password) succeeds — the email the OTP was sent to. */
  pendingOtpEmail: string | null;
}

const initialState: AuthState = {
  user: null,
  status: "idle",
  error: null,
  initialized: false,
  pendingOtpEmail: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearPendingOtp(state) {
      state.pendingOtpEmail = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Could not create your account";
      })
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.pendingOtpEmail = action.payload.email;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Invalid email or password";
      })
      .addCase(verifyLoginOtp.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(verifyLoginOtp.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.pendingOtpEmail = null;
      })
      .addCase(verifyLoginOtp.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Invalid or expired code";
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.status = "idle";
      })
      .addCase(bootstrapAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.initialized = true;
      })
      .addCase(bootstrapAuth.rejected, (state) => {
        state.user = null;
        state.initialized = true;
      });
  },
});

export const { clearPendingOtp } = authSlice.actions;
export default authSlice.reducer;

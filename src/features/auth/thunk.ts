import { createAsyncThunk } from "@reduxjs/toolkit";
import { authApi, type LoginPayload, type RegisterPayload } from "./services";

export const registerUser = createAsyncThunk("auth/register", async (payload: RegisterPayload) => {
  return authApi.register(payload);
});

/** Step 1 of login: password check — triggers an emailed OTP. */
export const loginUser = createAsyncThunk("auth/login", async (payload: LoginPayload) => {
  return authApi.login(payload);
});

/** Step 2 of login: verifying the OTP establishes the session. */
export const verifyLoginOtp = createAsyncThunk(
  "auth/verifyLoginOtp",
  async ({ email, code }: { email: string; code: string }) => {
    const { user } = await authApi.verifyLoginOtp(email, code);
    return user;
  },
);

export const resendLoginOtp = createAsyncThunk("auth/resendLoginOtp", async (email: string) => {
  return authApi.resendLoginOtp(email);
});

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await authApi.logout().catch(() => undefined);
});

// Runs once on app load: the refresh endpoint reads the httpOnly refresh
// cookie and, if valid, rotates both cookies and returns the user in one
// call — no valid session just means the visitor isn't logged in.
export const bootstrapAuth = createAsyncThunk("auth/bootstrap", async (_: void, { rejectWithValue }) => {
  try {
    const { user } = await authApi.refresh();
    return user;
  } catch {
    return rejectWithValue(null);
  }
});

export const forgotPassword = createAsyncThunk("auth/forgotPassword", async (email: string) => {
  return authApi.forgotPassword(email);
});

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ token, newPassword }: { token: string; newPassword: string }) => {
    return authApi.resetPassword(token, newPassword);
  },
);

export const verifyEmail = createAsyncThunk("auth/verifyEmail", async (token: string) => {
  return authApi.verifyEmail(token);
});

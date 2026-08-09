import { createSlice } from "@reduxjs/toolkit";
import type { Application } from "@/types";
import type { AsyncStatus } from "@/store/thunk-helpers";
import { assignConsultant, createApplication, fetchApplications } from "./thunk";

export interface ApplicationsState {
  items: Application[];
  status: AsyncStatus;
  error: string | null;
}

const initialState: ApplicationsState = {
  items: [],
  status: "idle",
  error: null,
};

const applicationsSlice = createSlice({
  name: "applications",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchApplications.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchApplications.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchApplications.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load applications";
      })
      .addCase(createApplication.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(assignConsultant.fulfilled, (state, action) => {
        const index = state.items.findIndex((app) => app.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export default applicationsSlice.reducer;

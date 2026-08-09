import { createSlice } from "@reduxjs/toolkit";
import type { ConsultantProfile, MyStudent } from "@/types";
import type { AsyncStatus } from "@/store/thunk-helpers";
import { fetchConsultants, fetchMyStudents } from "./thunk";

export interface ConsultantsState {
  items: ConsultantProfile[];
  status: AsyncStatus;
  error: string | null;
  myStudents: MyStudent[];
  myStudentsStatus: AsyncStatus;
}

const initialState: ConsultantsState = {
  items: [],
  status: "idle",
  error: null,
  myStudents: [],
  myStudentsStatus: "idle",
};

const consultantsSlice = createSlice({
  name: "consultants",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConsultants.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchConsultants.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchConsultants.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load consultants";
      })
      .addCase(fetchMyStudents.pending, (state) => {
        state.myStudentsStatus = "loading";
      })
      .addCase(fetchMyStudents.fulfilled, (state, action) => {
        state.myStudentsStatus = "succeeded";
        state.myStudents = action.payload;
      })
      .addCase(fetchMyStudents.rejected, (state, action) => {
        state.myStudentsStatus = "failed";
        state.error = action.error.message ?? "Failed to load students";
      });
  },
});

export default consultantsSlice.reducer;

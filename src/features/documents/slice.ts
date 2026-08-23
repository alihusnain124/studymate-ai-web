import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import type { Checklist } from "@/types";
import type { AsyncStatus } from "@/store/thunk-helpers";
import {
  deleteDocument,
  fetchChecklist,
  requestDocumentReview,
  updateDocumentStatus,
  uploadDocument,
} from "./thunk";

export interface DocumentsState {
  checklist: Checklist | null;
  status: AsyncStatus;
  error: string | null;
}

const initialState: DocumentsState = {
  checklist: null,
  status: "idle",
  error: null,
};

const documentsSlice = createSlice({
  name: "documents",
  initialState,
  reducers: {
    clearChecklist(state) {
      state.checklist = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchChecklist.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchChecklist.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load the document checklist";
      })
      // Uploads, reviews and deletes all resolve to a fresh checklist.
      .addMatcher(
        isAnyOf(
          fetchChecklist.fulfilled,
          uploadDocument.fulfilled,
          updateDocumentStatus.fulfilled,
          deleteDocument.fulfilled,
          requestDocumentReview.fulfilled,
        ),
        (state, action) => {
          state.status = "succeeded";
          state.checklist = action.payload;
        },
      );
  },
});

export const { clearChecklist } = documentsSlice.actions;
export default documentsSlice.reducer;

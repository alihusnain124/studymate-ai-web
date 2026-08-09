import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import { shouldSkipFetch } from "@/store/thunk-helpers";
import { applicationsApi, type CreateApplicationPayload } from "./services";

export const fetchApplications = createAsyncThunk<
  Awaited<ReturnType<typeof applicationsApi.list>>,
  void,
  { state: RootState }
>("applications/fetchAll", () => applicationsApi.list(), {
  condition: (_, { getState }) => !shouldSkipFetch(getState().applications.status),
});

export const createApplication = createAsyncThunk(
  "applications/create",
  (payload: CreateApplicationPayload) => applicationsApi.create(payload),
);

export const assignConsultant = createAsyncThunk(
  "applications/assignConsultant",
  ({ id, consultantId }: { id: string; consultantId: string | null }) =>
    applicationsApi.assignConsultant(id, consultantId),
);

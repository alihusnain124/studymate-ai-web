import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  consultantsApi,
  type ListConsultantsParams,
  type UpdateConsultantPayload,
} from "./services";

export const fetchConsultants = createAsyncThunk(
  "consultants/fetchAll",
  (params: ListConsultantsParams | undefined) => consultantsApi.list(params),
);

export const fetchMyStudents = createAsyncThunk("consultants/fetchMyStudents", () =>
  consultantsApi.myStudents(),
);

export const updateConsultant = createAsyncThunk(
  "consultants/update",
  ({ id, dto }: { id: string; dto: UpdateConsultantPayload }) => consultantsApi.update(id, dto),
);

import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import { shouldSkipFetch } from "@/store/thunk-helpers";
import { catalogApi } from "./services";

export const fetchCountries = createAsyncThunk<
  Awaited<ReturnType<typeof catalogApi.getCountries>>,
  void,
  { state: RootState }
>("catalog/fetchCountries", () => catalogApi.getCountries(), {
  condition: (_, { getState }) => !shouldSkipFetch(getState().catalog.countriesStatus),
});

export const fetchUniversities = createAsyncThunk(
  "catalog/fetchUniversities",
  (countryId: string) => catalogApi.getUniversities(countryId),
);

export const fetchPrograms = createAsyncThunk("catalog/fetchPrograms", (universityId: string) =>
  catalogApi.getPrograms(universityId),
);

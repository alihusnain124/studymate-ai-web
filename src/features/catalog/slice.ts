import { createSlice } from "@reduxjs/toolkit";
import type { Country, Program, University } from "@/types";
import type { AsyncStatus } from "@/store/thunk-helpers";
import { fetchCountries, fetchPrograms, fetchUniversities } from "./thunk";

export interface CatalogState {
  countries: Country[];
  countriesStatus: AsyncStatus;
  universities: University[];
  universitiesStatus: AsyncStatus;
  programs: Program[];
  programsStatus: AsyncStatus;
}

const initialState: CatalogState = {
  countries: [],
  countriesStatus: "idle",
  universities: [],
  universitiesStatus: "idle",
  programs: [],
  programsStatus: "idle",
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    resetUniversities(state) {
      state.universities = [];
      state.universitiesStatus = "idle";
    },
    resetPrograms(state) {
      state.programs = [];
      state.programsStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.countriesStatus = "loading";
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.countriesStatus = "succeeded";
        state.countries = action.payload;
      })
      .addCase(fetchCountries.rejected, (state) => {
        state.countriesStatus = "failed";
      })
      .addCase(fetchUniversities.pending, (state) => {
        state.universitiesStatus = "loading";
      })
      .addCase(fetchUniversities.fulfilled, (state, action) => {
        state.universitiesStatus = "succeeded";
        state.universities = action.payload;
      })
      .addCase(fetchUniversities.rejected, (state) => {
        state.universitiesStatus = "failed";
      })
      .addCase(fetchPrograms.pending, (state) => {
        state.programsStatus = "loading";
      })
      .addCase(fetchPrograms.fulfilled, (state, action) => {
        state.programsStatus = "succeeded";
        state.programs = action.payload;
      })
      .addCase(fetchPrograms.rejected, (state) => {
        state.programsStatus = "failed";
      });
  },
});

export const { resetUniversities, resetPrograms } = catalogSlice.actions;
export default catalogSlice.reducer;

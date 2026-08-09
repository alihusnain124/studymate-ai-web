import { apiClient } from "@/lib/axios";
import type { Country, Program, University } from "@/types";

export const catalogApi = {
  getCountries: () => apiClient.get<Country[]>("/countries"),
  getUniversities: (countryId: string) =>
    apiClient.get<University[]>("/universities", { params: { countryId } }),
  getPrograms: (universityId: string) =>
    apiClient.get<Program[]>("/programs", { params: { universityId } }),
};

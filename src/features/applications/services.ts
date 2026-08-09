import { apiClient } from "@/lib/axios";
import type { Application, DegreeLevel, IntakeTerm } from "@/types";

export interface CreateApplicationPayload {
  consultantId?: string;
  countryId: string;
  universityId: string;
  programId: string;
  degreeLevel: DegreeLevel;
  intakeTerm: IntakeTerm;
  intakeYear: number;
}

export const applicationsApi = {
  create: (payload: CreateApplicationPayload) => apiClient.post<Application>("/applications", payload),
  list: () => apiClient.get<Application[]>("/applications"),
  getById: (id: string) => apiClient.get<Application>(`/applications/${id}`),
  assignConsultant: (id: string, consultantId: string | null) =>
    apiClient.patch<Application>(`/applications/${id}/consultant`, { consultantId }),
};

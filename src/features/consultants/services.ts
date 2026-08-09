import { apiClient } from "@/lib/axios";
import type { ConsultantProfile, MyStudent } from "@/types";

export interface ListConsultantsParams {
  q?: string;
  countryId?: string;
  includeUnavailable?: boolean;
}

export interface UpdateConsultantPayload {
  title?: string;
  bio?: string;
  rating?: number;
  isAvailable?: boolean;
  countryIds?: string[];
}

export const consultantsApi = {
  list: (params?: ListConsultantsParams) =>
    apiClient.get<ConsultantProfile[]>("/consultants", { params }),
  myStudents: () => apiClient.get<MyStudent[]>("/consultants/me/students"),
  update: (id: string, dto: UpdateConsultantPayload) =>
    apiClient.patch<ConsultantProfile>(`/consultants/${id}`, dto),
};

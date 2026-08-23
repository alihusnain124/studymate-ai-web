import { apiClient } from "@/lib/axios";
import type { ApplicationDocument, Checklist, DocumentStatus, DocumentType } from "@/types";

export const documentsApi = {
  list: (applicationId: string) =>
    apiClient.get<ApplicationDocument[]>(`/applications/${applicationId}/documents`),

  checklist: (applicationId: string) =>
    apiClient.get<Checklist>(`/applications/${applicationId}/documents/checklist`),

  upload: (applicationId: string, type: DocumentType, file: File) => {
    const formData = new FormData();
    formData.append("type", type);
    formData.append("file", file);
    // Let the browser set the multipart Content-Type (with boundary) itself.
    return apiClient.post<ApplicationDocument>(
      `/applications/${applicationId}/documents`,
      formData,
      { headers: { "Content-Type": undefined } },
    );
  },

  updateStatus: (id: string, status: DocumentStatus, reviewNotes?: string) =>
    apiClient.patch<ApplicationDocument>(`/documents/${id}/status`, { status, reviewNotes }),

  requestReview: (id: string) =>
    apiClient.post<ApplicationDocument>(`/documents/${id}/review`),

  remove: (id: string) => apiClient.delete<void>(`/documents/${id}`),
};

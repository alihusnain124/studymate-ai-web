import { apiClient } from "@/lib/axios";
import type { Invitation, InvitationLookup } from "@/types";

export const invitationsApi = {
  create: (email: string) => apiClient.post<Invitation>("/invitations", { email }),
  getByToken: (token: string) => apiClient.get<InvitationLookup>(`/invitations/${token}`),
  accept: (token: string) => apiClient.post<{ consultantId: string }>(`/invitations/${token}/accept`),
};

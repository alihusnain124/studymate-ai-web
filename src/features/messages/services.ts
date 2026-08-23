import { apiClient, axiosInstance } from "@/lib/axios";
import type { ApplicationMessage, UnreadCount } from "@/types";

export const messagesApi = {
  list: (applicationId: string, before?: string) =>
    apiClient.get<ApplicationMessage[]>(`/applications/${applicationId}/messages`, {
      params: before ? { before } : undefined,
    }),

  send: (applicationId: string, content: string) =>
    apiClient.post<ApplicationMessage>(`/applications/${applicationId}/messages`, { content }),

  markRead: (applicationId: string) =>
    apiClient.post<void>(`/applications/${applicationId}/messages/read`),

  unreadCounts: () => apiClient.get<UnreadCount[]>("/messages/unread"),

  /**
   * Opens the live feed for one thread. EventSource is used rather than fetch
   * because it reconnects on its own; `withCredentials` sends the session
   * cookies to the API origin.
   */
  openStream: (applicationId: string) =>
    new EventSource(
      `${axiosInstance.defaults.baseURL}/applications/${applicationId}/messages/stream`,
      { withCredentials: true },
    ),
};

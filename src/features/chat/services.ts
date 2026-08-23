import { apiClient, axiosInstance } from "@/lib/axios";
import type { Conversation } from "@/types";

/** One frame of the SSE stream the API sends while the assistant replies. */
export type ChatStreamEvent =
  | { type: "delta"; text: string }
  | { type: "done"; message: { id: string; content: string; createdAt: string } }
  | { type: "error"; message: string };

export const chatApi = {
  create: (applicationId?: string) =>
    apiClient.post<Conversation>("/chat/conversations", { applicationId }),

  list: () => apiClient.get<Conversation[]>("/chat/conversations"),

  getById: (id: string) => apiClient.get<Conversation>(`/chat/conversations/${id}`),

  remove: (id: string) => apiClient.delete<void>(`/chat/conversations/${id}`),

  /**
   * Sends a message and yields the assistant's reply as it arrives. Axios can't
   * read a streaming body in the browser, so this one call goes through fetch —
   * the session cookies ride along via credentials: "include".
   */
  async *streamMessage(
    conversationId: string,
    content: string,
    signal?: AbortSignal,
  ): AsyncGenerator<ChatStreamEvent, void, undefined> {
    const response = await fetch(
      `${axiosInstance.defaults.baseURL}/chat/conversations/${conversationId}/messages`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
        signal,
      },
    );

    if (!response.ok || !response.body) {
      const problem = await response.json().catch(() => null);
      const message = problem?.message ?? "The assistant is unavailable right now.";
      throw new Error(Array.isArray(message) ? message.join(", ") : message);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      // Frames are separated by a blank line; keep any partial tail in the buffer.
      const frames = buffer.split("\n\n");
      buffer = frames.pop() ?? "";

      for (const frame of frames) {
        const payload = frame.replace(/^data: /, "").trim();
        if (payload) yield JSON.parse(payload) as ChatStreamEvent;
      }
    }
  },
};

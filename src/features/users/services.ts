import { apiClient } from "@/lib/axios";
import type { AuthUser } from "@/types";

export const usersApi = {
  list: (role?: string) => apiClient.get<AuthUser[]>("/users", { params: role ? { role } : undefined }),
};

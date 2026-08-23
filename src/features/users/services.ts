import { apiClient } from "@/lib/axios";
import type {
  AuthUser,
  ConsultantProfileDetails,
  MyProfile,
  StudentProfileDetails,
} from "@/types";
import type {
  ConsultantProfileInput,
  StudentProfileInput,
} from "@/lib/validation/profile.schema";

export const usersApi = {
  list: (role?: string) => apiClient.get<AuthUser[]>("/users", { params: role ? { role } : undefined }),
  getMyProfile: () => apiClient.get<MyProfile>("/users/me/profile"),
  /** Onboarding's profile picture — the browser sets the multipart boundary. */
  uploadAvatar: (avatar: File) => {
    const formData = new FormData();
    formData.append("avatar", avatar);
    return apiClient.post<AuthUser>("/users/me/avatar", formData, {
      headers: { "Content-Type": undefined },
    });
  },
  updateStudentProfile: (payload: StudentProfileInput) =>
    apiClient.patch<StudentProfileDetails>("/users/me/student-profile", payload),
  updateConsultantProfile: (payload: ConsultantProfileInput) =>
    apiClient.patch<ConsultantProfileDetails>("/users/me/consultant-profile", payload),
};

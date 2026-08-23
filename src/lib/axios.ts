import axios, { type AxiosRequestConfig } from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

// The API mounts uploaded files (e.g. avatars) outside the /api/v1 prefix,
// directly off the server origin — this is that origin, for building <img> URLs.
export const API_ORIGIN = new URL(BASE_URL).origin;

// Every response from the NestJS API is wrapped in a
// { statusCode, message, data } envelope by the global ResponseInterceptor.
interface ResponseEnvelope<T> {
  statusCode: number;
  message: string;
  data: T;
}

// Both the access and refresh tokens live in httpOnly cookies set by the
// API — the browser attaches them automatically on every request
// (withCredentials), and JS never sees the raw token values.
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

let refreshPromise: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  try {
    await axios.post(`${BASE_URL}/auth/refresh`, {}, { withCredentials: true });
    return true;
  } catch {
    return false;
  }
}

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as (AxiosRequestConfig & { _retry?: boolean }) | undefined;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/")
    ) {
      originalRequest._retry = true;
      refreshPromise ??= refreshSession().finally(() => {
        refreshPromise = null;
      });
      const refreshed = await refreshPromise;
      if (refreshed) {
        return axiosInstance(originalRequest);
      }
    }

    const message =
      error.response?.data?.message ?? error.message ?? "Something went wrong. Please try again.";
    return Promise.reject(new Error(Array.isArray(message) ? message.join(", ") : message));
  },
);

export const apiClient = {
  get: <T>(path: string, config?: AxiosRequestConfig) =>
    axiosInstance.get<ResponseEnvelope<T>>(path, config).then((res) => res.data.data),
  post: <T>(path: string, body?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.post<ResponseEnvelope<T>>(path, body, config).then((res) => res.data.data),
  patch: <T>(path: string, body?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.patch<ResponseEnvelope<T>>(path, body, config).then((res) => res.data.data),
  delete: <T>(path: string, config?: AxiosRequestConfig) =>
    axiosInstance.delete<ResponseEnvelope<T>>(path, config).then((res) => res.data.data),
};

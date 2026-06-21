import axios, { AxiosInstance } from "axios";
import { useAuthStore } from "@/store/auth";

const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;
  if (accessToken && config && config.headers) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error?.response?.status === 401 && !originalRequest?._retry) {
      originalRequest._retry = true;
      const refreshToken = useAuthStore.getState().refreshToken;
      try {
        const resp = await axios.post(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/auth/refresh`, { refreshToken });
  const { accessToken, user } = resp.data;
  useAuthStore.getState().setAuth(user, accessToken, refreshToken || "");
        if (originalRequest && originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }
        return api(originalRequest);
      } catch (err) {
        useAuthStore.getState().clearAuth();
        if (typeof window !== "undefined") window.location.href = "/auth/login";
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

export { api };
export default api;

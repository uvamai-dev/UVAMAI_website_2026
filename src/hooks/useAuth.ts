"use client";

import { useAuthStore } from "@/store/auth";
import { LoginCredentials, AuthResponse } from "@/types/auth";
import api from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export const useAuth = () => {
  const router = useRouter();
  const { setAuth, clearAuth } = useAuthStore();

  const login = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const { data } = await api.post<AuthResponse>("/auth/login", credentials);
      return data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken, data.refreshToken);
      toast.success("Successfully logged in");
      router.push("/dashboard");
    },
    onError: () => {
      toast.error("Invalid credentials");
    },
  });

  const logout = () => {
    clearAuth();
    router.push("/auth/login");
    toast.success("Successfully logged out");
  };

  return { login, logout };
};

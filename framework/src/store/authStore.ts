import { create } from "zustand";
import { authenticateWithFallback } from "../lib/api";
import { safeReadStoredEmail, storeEmail } from "../lib/storage";
import type { AuthStatus, Credentials } from "../types";

interface AuthState {
  email: string;
  remember: boolean;
  isAuthenticated: boolean;
  status: AuthStatus;
  message: string;
  usedFallback: boolean;
  login: (credentials: Credentials, remember: boolean) => Promise<boolean>;
  logout: () => void;
  clearMessage: () => void;
}

const restored = safeReadStoredEmail();

export const initialAuthState = {
  email: restored.email,
  remember: restored.persistent,
  isAuthenticated: false,
  status: "idle" as AuthStatus,
  message: "",
  usedFallback: false,
};

export const useAuthStore = create<AuthState>((set) => ({
  ...initialAuthState,
  login: async (credentials, remember) => {
    set({ status: "loading", message: "" });
    const result = await authenticateWithFallback(credentials);
    if (!result.ok) {
      set({
        status: "error",
        message: "Пара не совпала. Проверьте демо-данные и повторите вход.",
        usedFallback: result.usedFallback,
      });
      return false;
    }

    const email = credentials.email.trim().toLowerCase();
    try {
      storeEmail(email, remember);
    } catch {
      // Авторизация не зависит от доступности браузерного хранилища.
    }
    set({
      email,
      remember,
      isAuthenticated: true,
      status: "success",
      usedFallback: result.usedFallback,
      message: result.usedFallback
        ? "API недоступен: выполнен локальный демо-вход."
        : "Вход выполнен.",
    });
    return true;
  },
  logout: () => {
    try {
      sessionStorage.removeItem("regwindow.remembered-email");
    } catch {
      // Выход работает даже при отключённом хранилище.
    }
    set({ isAuthenticated: false, status: "idle", message: "", usedFallback: false });
  },
  clearMessage: () => set({ message: "" }),
}));

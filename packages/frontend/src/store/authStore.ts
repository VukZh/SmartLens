import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  email: string;
}

export interface AuthState {
  user: User|null;
  accessToken: string|null;
  isAuthenticated: boolean;
  refreshToken: string|null;
  setAuth: (user: User, accessToken: string, refreshToken: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(persist(
  (set) => ({
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,

    setAuth: (user, accessToken, refreshToken) =>
      set(() => ({user, accessToken, refreshToken, isAuthenticated: true})),
    logout: () => set(() => ({user: null, accessToken: null, refreshToken: null, isAuthenticated: false})),
  }),
  {name: "auth-store"}
));


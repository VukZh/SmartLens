import { create } from "zustand";
import { persist } from "zustand/middleware/persist";

interface User {
  id: string;
  email: string;
}

export interface AuthState {
  user: User|null;
  accessToken: string|null;
  isAuthenticated: boolean;
  setAuth: (user: User, accessToken: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(persist(
  (set) => ({
    user: null,
    accessToken: null,
    isAuthenticated: false,

    setAuth: (user, accessToken) =>
      set(() => ({user, accessToken, isAuthenticated: true})),
    logout: () => set(() => ({user: null, accessToken: null, isAuthenticated: false})),
  }),
  {name: "auth-store"}
));


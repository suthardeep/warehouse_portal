import { create } from "zustand";
import type { User } from "../types/user";
import { TokenUtil } from "@/utils/tokenUtil";

export interface AuthStore {
  isLoggedIn: boolean;
  user?: User;
  setAuth: (user: User) => void;
  clearAuth: () => void;
  logout: () => void;
  // Legacy methods for backward compatibility
  loginSuccess: () => void;
  loginFail: () => void;
  setUser: (user: User) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isLoggedIn: false,
  user: undefined,
  
  // New methods matching admin-ui
  setAuth: (user: User) => {
    set({ user, isLoggedIn: true });
  },
  
  clearAuth: () => {
    set({ user: undefined, isLoggedIn: false });
  },
  
  logout: () => {
    TokenUtil.clearToken();
    set({ user: undefined, isLoggedIn: false });
  },

  // Legacy methods for backward compatibility
  setUser: (user: User) => {
    set(() => ({
      user,
      isLoggedIn: true,
    }));
  },
  loginSuccess: () => {
    set(() => ({
      isLoggedIn: true,
    }));
  },
  loginFail: () => {
    set(() => ({
      isLoggedIn: false,
      user: undefined,
    }));
  },
  clearUser: () => {
    set(() => ({
      user: undefined,
      isLoggedIn: false,
    }));
  },
}));
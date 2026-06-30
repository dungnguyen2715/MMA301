import { create } from "zustand";
import { storage } from "../utils/storage";
import { loginApi } from "../services/auth.service";

interface AuthState {
  token: string | null;
  loading: boolean;

  login: (username: string, password: string) => Promise<boolean>;

  logout: () => Promise<void>;

  restore: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  loading: false,

  login: async (username, password) => {
    try {
      set({ loading: true });

      const data = await loginApi({
        username,
        password,
      });

      await storage.set("token", data.token);

      set({
        token: data.token,
        loading: false,
      });

      return true;
    } catch {
      set({ loading: false });
      return false;
    }
  },

  logout: async () => {
    await storage.remove("token");

    set({
      token: null,
    });
  },

  restore: async () => {
    const token = await storage.get("token");

    set({
      token,
    });
  },
}));

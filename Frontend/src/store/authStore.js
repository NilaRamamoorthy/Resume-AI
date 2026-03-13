import { create } from "zustand";
import api from "../api/axios";

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: !!localStorage.getItem("access"),
  loading: true,

  login: (user, access, refresh) => {
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);

    set({
      user,
      isAuthenticated: true,
      loading: false,
    });
  },

  logout: () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    set({
      user: null,
      isAuthenticated: false,
      loading: false,
    });
  },

  setUser: (user) => set({ user }),

  initializeAuth: async () => {
    const token = localStorage.getItem("access");

    if (!token) {
      set({ loading: false });
      return;
    }

    try {
      const res = await api.get("/accounts/profile/");
      set({
        user: res.data,
        isAuthenticated: true,
        loading: false,
      });
    } catch {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");

      set({
        user: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  },
}));

export default useAuthStore;
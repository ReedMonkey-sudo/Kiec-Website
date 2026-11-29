import { create } from 'zustand';
import type { User } from '../types/api';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  setSession: (user: User, accessToken: string) => void;
  clearSession: () => void;
  restoreSession: () => void;
}

const USER_KEY = 'kiec_user';
const ACCESS_TOKEN_KEY = 'kiec_access_token';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  setSession: (user, accessToken) => {
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    sessionStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    set({ user, accessToken });
  },
  clearSession: () => {
    sessionStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
    sessionStorage.removeItem('kiec_refresh_token');
    set({ user: null, accessToken: null });
  },
  restoreSession: () => {
    const rawUser = sessionStorage.getItem(USER_KEY);
    const accessToken = sessionStorage.getItem(ACCESS_TOKEN_KEY);
    if (!rawUser || !accessToken) {
      set({ user: null, accessToken: null });
      return;
    }
    try {
      set({ user: JSON.parse(rawUser) as User, accessToken });
    } catch {
      set({ user: null, accessToken: null });
    }
  },
}));

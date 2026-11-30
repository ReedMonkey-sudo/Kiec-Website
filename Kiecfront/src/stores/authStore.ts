import { create } from 'zustand';
import type { AdminAccount, StaffAccount, UserRole } from '../types/api';

export interface AuthUser {
  id: number;
  email: string;
  role: UserRole;
  firstName?: string | null;
  lastName?: string | null;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  setAdminSession: (admin: AdminAccount, accessToken: string) => void;
  setStaffSession: (staff: StaffAccount, accessToken: string) => void;
  setSession: (user: AuthUser, accessToken: string) => void;
  clearSession: () => void;
  restoreSession: () => void;
}

const USER_KEY = 'kiec_user';
const ACCESS_TOKEN_KEY = 'kiec_access_token';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  setAdminSession: (admin, accessToken) => {
    const user: AuthUser = { id: admin.id, email: admin.email, role: 'ADMIN' };
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    sessionStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    set({ user, accessToken });
  },
  setStaffSession: (staff, accessToken) => {
    const user: AuthUser = {
      id: staff.id,
      email: staff.email,
      role: 'STAFF',
      firstName: staff.firstName,
      lastName: staff.lastName,
    };
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    sessionStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    set({ user, accessToken });
  },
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
      set({ user: JSON.parse(rawUser) as AuthUser, accessToken });
    } catch {
      set({ user: null, accessToken: null });
    }
  },
}));

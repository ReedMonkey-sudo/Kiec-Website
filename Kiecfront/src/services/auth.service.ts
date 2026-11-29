import type { AuthResponse, User } from '../types/api';
import { apiClient, unwrap } from './apiClient';

export const authService = {
  async login(email: string, password: string) {
    const response = await apiClient.post('/auth/login', { email, password });
    return unwrap<AuthResponse>(response);
  },
  async register(email: string, password: string) {
    const response = await apiClient.post('/auth/register', { email, password });
    return unwrap<AuthResponse>(response);
  },
  async me() {
    const response = await apiClient.get('/auth/me');
    return unwrap<{ user: User }>(response).user;
  },
  async logout(refreshToken: string) {
    await apiClient.post('/auth/logout', { refreshToken });
  },
};

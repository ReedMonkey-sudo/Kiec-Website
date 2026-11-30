import type { AdminLoginResponse, StaffLoginResponse } from '../types/api';
import { apiClient, unwrap } from './apiClient';

export const authService = {
  async createInitialAdmin(email: string, password: string) {
    await apiClient.post('/admin', { email, password });
  },
  async loginAdmin(email: string, password: string) {
    const response = await apiClient.post('/admin/login', { email, password });
    return unwrap<AdminLoginResponse>(response);
  },
  async loginStaff(email: string, password: string) {
    const response = await apiClient.post('/staff/login', { email, password });
    return unwrap<StaffLoginResponse>(response);
  },
};

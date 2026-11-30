import type { AdminAccount, PaginatedResponse } from '../types/api';
import { apiClient, unwrap } from './apiClient';

export const adminService = {
  async list(params: { page?: number; limit?: number } = {}) {
    const response = await apiClient.get('/admin', { params });
    return unwrap<PaginatedResponse<AdminAccount>>(response);
  },
};

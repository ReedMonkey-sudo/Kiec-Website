import type { PaginatedResponse, StaffAccount } from '../types/api';
import { apiClient, unwrap } from './apiClient';

export type StaffCreateInput = Pick<
  StaffAccount,
  'staffCode' | 'firstName' | 'lastName' | 'email' | 'phone'
> & {
  password: string;
  [key: string]: unknown;
};

export type StaffUpdateInput = Partial<
  Omit<StaffAccount, 'id' | 'createdAt' | 'updatedAt'>
> & { password?: string };

export const staffService = {
  async list(params: { page?: number; limit?: number; search?: string } = {}) {
    const response = await apiClient.get('/staff', { params });
    return unwrap<PaginatedResponse<StaffAccount>>(response);
  },
  async get(id: number) {
    const response = await apiClient.get(`/staff/${encodeURIComponent(id)}`);
    return unwrap<StaffAccount>(response);
  },
  async me() {
    const response = await apiClient.get('/staff/me');
    return unwrap<StaffAccount>(response);
  },
  async create(staff: StaffCreateInput) {
    const response = await apiClient.post('/staff', staff);
    return unwrap<StaffAccount>(response);
  },
  async update(id: number, changes: StaffUpdateInput) {
    const response = await apiClient.patch(`/staff/${encodeURIComponent(id)}`, changes);
    return unwrap<StaffAccount>(response);
  },
  async updateMe(changes: StaffUpdateInput) {
    const response = await apiClient.patch('/staff/me', changes);
    return unwrap<StaffAccount>(response);
  },
  async remove(id: number) {
    await apiClient.delete(`/staff/${encodeURIComponent(id)}`);
  },
};

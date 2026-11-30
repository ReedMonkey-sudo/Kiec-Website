import type { PaginatedResponse, Student, StudentCreateInput } from '../types/api';
import { apiClient, unwrap } from './apiClient';

export const studentsService = {
  async list(params: { page?: number; limit?: number } = {}) {
    const response = await apiClient.get('/user', { params });
    return unwrap<PaginatedResponse<Student>>(response);
  },
  async get(id: number) {
    const response = await apiClient.get(`/user/${encodeURIComponent(id)}`);
    return unwrap<Student>(response);
  },
  async create(student: StudentCreateInput) {
    const response = await apiClient.post('/user', student);
    return unwrap<Student>(response);
  },
  async update(id: number, changes: Partial<Student>) {
    const response = await apiClient.patch(`/user/${encodeURIComponent(id)}`, changes);
    return unwrap<Student>(response);
  },
  async remove(id: number) {
    await apiClient.delete(`/user/${encodeURIComponent(id)}`);
  },
};

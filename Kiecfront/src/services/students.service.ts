import type { Student } from '../types/api';
import { apiClient, unwrap } from './apiClient';

interface StudentListResponse {
  items: Student[];
  pagination?: { page: number; limit: number; total: number };
}

export const studentsService = {
  async list(params?: Record<string, string | number>) {
    const response = await apiClient.get('/students', { params });
    return unwrap<StudentListResponse>(response);
  },
  async get(id: string) {
    const response = await apiClient.get(`/students/${encodeURIComponent(id)}`);
    return unwrap<{ student: Student }>(response).student;
  },
  async create(student: Partial<Student> & { firstName: string; lastName: string; email: string }) {
    const response = await apiClient.post('/students', student);
    return unwrap<{ student: Student }>(response).student;
  },
  async update(id: string, changes: Partial<Student>) {
    const response = await apiClient.patch(`/students/${encodeURIComponent(id)}`, changes);
    return unwrap<{ student: Student }>(response).student;
  },
  async remove(id: string) {
    await apiClient.delete(`/students/${encodeURIComponent(id)}`);
  },
};

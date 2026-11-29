import type { Application } from '../types/api';
import { apiClient, unwrap } from './apiClient';

export const applicationsService = {
  async list(params?: Record<string, string | number>) {
    const response = await apiClient.get('/applications', { params });
    return unwrap<{ items: Application[] }>(response).items;
  },
  async create(application: Partial<Application> & { studentId: string; country: string }) {
    const response = await apiClient.post('/applications', application);
    return unwrap<{ application: Application }>(response).application;
  },
  async update(id: string, changes: Partial<Application>) {
    const response = await apiClient.patch(`/applications/${encodeURIComponent(id)}`, changes);
    return unwrap<{ application: Application }>(response).application;
  },
};

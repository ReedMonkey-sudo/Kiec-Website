import type { StudentDocument } from '../types/api';
import { apiClient, unwrap } from './apiClient';

export interface DocumentUpdateInput {
  title?: string;
  description?: string | null;
}

export const documentsService = {
  async listByStudent(studentId: number) {
    const response = await apiClient.get(`/documents/student/${encodeURIComponent(studentId)}`);
    return unwrap<StudentDocument[]>(response);
  },
  async get(id: number) {
    const response = await apiClient.get(`/documents/${encodeURIComponent(id)}`);
    return unwrap<StudentDocument>(response);
  },
  async upload(
    studentId: number,
    file: File,
    metadata: { title?: string; description?: string | null } = {},
  ) {
    const form = new FormData();
    form.append('file', file);
    if (metadata.title) form.append('title', metadata.title);
    if (metadata.description !== undefined && metadata.description !== null) {
      form.append('description', metadata.description);
    }
    const response = await apiClient.post(
      `/documents/student/${encodeURIComponent(studentId)}`,
      form,
    );
    return unwrap<StudentDocument>(response);
  },
  async update(id: number, changes: DocumentUpdateInput) {
    const response = await apiClient.patch(`/documents/${encodeURIComponent(id)}`, changes);
    return unwrap<StudentDocument>(response);
  },
  async remove(id: number) {
    await apiClient.delete(`/documents/${encodeURIComponent(id)}`);
  },
};

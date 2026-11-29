import type { DynamicField, FieldGroup } from '../types/api';
import { apiClient, unwrap } from './apiClient';

export const dynamicFieldsService = {
  async list() {
    const response = await apiClient.get('/student-fields');
    return unwrap<{ items: DynamicField[] }>(response).items;
  },
  async create(field: Partial<DynamicField>) {
    const response = await apiClient.post('/student-fields', field);
    return unwrap<{ field: DynamicField }>(response).field;
  },
  async update(id: string, changes: Partial<DynamicField>) {
    await apiClient.patch(`/student-fields/${encodeURIComponent(id)}`, changes);
  },
  async remove(id: string) {
    await apiClient.delete(`/student-fields/${encodeURIComponent(id)}`);
  },
  async listGroups() {
    const response = await apiClient.get('/field-groups');
    return unwrap<{ items: FieldGroup[] }>(response).items;
  },
};

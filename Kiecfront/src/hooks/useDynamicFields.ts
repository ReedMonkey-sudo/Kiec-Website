import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { DynamicField } from '../types/api';
import { dynamicFieldsService } from '../services/dynamic-fields.service';

export const dynamicFieldKeys = {
  all: ['dynamic-fields'] as const,
  fields: ['dynamic-fields', 'fields'] as const,
  groups: ['dynamic-fields', 'groups'] as const,
};

export function useDynamicFields() {
  return useQuery({
    queryKey: dynamicFieldKeys.fields,
    queryFn: dynamicFieldsService.list,
  });
}

export function useFieldGroups() {
  return useQuery({
    queryKey: dynamicFieldKeys.groups,
    queryFn: dynamicFieldsService.listGroups,
  });
}

export function useDynamicFieldMutations() {
  const queryClient = useQueryClient();
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: dynamicFieldKeys.all });
  return {
    create: useMutation({
      mutationFn: (field: Partial<DynamicField>) =>
        dynamicFieldsService.create(field),
      onSuccess: invalidate,
    }),
    update: useMutation({
      mutationFn: ({ id, changes }: { id: string; changes: Partial<DynamicField> }) =>
        dynamicFieldsService.update(id, changes),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (id: string) => dynamicFieldsService.remove(id),
      onSuccess: invalidate,
    }),
  };
}

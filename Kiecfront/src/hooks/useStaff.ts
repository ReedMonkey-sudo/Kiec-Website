import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  staffService,
  type StaffCreateInput,
  type StaffUpdateInput,
} from '../services/staff.service';

export const staffKeys = {
  all: ['staff'] as const,
  list: (params?: { page?: number; limit?: number; search?: string }) =>
    [...staffKeys.all, 'list', params] as const,
  me: () => [...staffKeys.all, 'me'] as const,
};

export function useStaff(params?: { page?: number; limit?: number; search?: string }) {
  return useQuery({
    queryKey: staffKeys.list(params),
    queryFn: () => staffService.list(params),
  });
}

export function useCurrentStaff() {
  return useQuery({
    queryKey: staffKeys.me(),
    queryFn: () => staffService.me(),
  });
}

export function useStaffMutations() {
  const queryClient = useQueryClient();
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: staffKeys.all });

  return {
    create: useMutation({
      mutationFn: (staff: StaffCreateInput) => staffService.create(staff),
      onSuccess: invalidate,
    }),
    update: useMutation({
      mutationFn: ({ id, changes }: { id: number; changes: StaffUpdateInput }) =>
        staffService.update(id, changes),
      onSuccess: invalidate,
    }),
    updateMe: useMutation({
      mutationFn: (changes: StaffUpdateInput) => staffService.updateMe(changes),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (id: number) => staffService.remove(id),
      onSuccess: invalidate,
    }),
  };
}

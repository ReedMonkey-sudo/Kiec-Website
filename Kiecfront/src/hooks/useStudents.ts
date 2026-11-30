import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Student } from '../types/api';
import { studentsService } from '../services/students.service';
import type { StudentCreateInput } from '../types/api';

export const studentKeys = {
  all: ['students'] as const,
  list: (params?: { page?: number; limit?: number }) =>
    [...studentKeys.all, 'list', params] as const,
  detail: (id: number) => [...studentKeys.all, 'detail', id] as const,
};

export function useStudents(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: studentKeys.list(params),
    queryFn: () => studentsService.list(params),
  });
}

export function useStudentMutations() {
  const queryClient = useQueryClient();
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: studentKeys.all });

  const create = useMutation({
    mutationFn: (student: StudentCreateInput) => studentsService.create(student),
    onSuccess: invalidate,
  });
  const update = useMutation({
    mutationFn: ({ id, changes }: { id: number; changes: Partial<Student> }) =>
      studentsService.update(id, changes),
    onSuccess: invalidate,
  });
  const remove = useMutation({
    mutationFn: (id: number) => studentsService.remove(id),
    onSuccess: invalidate,
  });

  return { create, update, remove };
}

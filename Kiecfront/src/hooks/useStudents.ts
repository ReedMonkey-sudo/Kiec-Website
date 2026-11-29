import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Student } from '../types/api';
import { studentsService } from '../services/students.service';

export const studentKeys = {
  all: ['students'] as const,
  list: (params?: Record<string, string | number>) =>
    [...studentKeys.all, 'list', params] as const,
  detail: (id: string) => [...studentKeys.all, 'detail', id] as const,
};

export function useStudents(params?: Record<string, string | number>) {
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
    mutationFn: (
      student: Partial<Student> & {
        firstName: string;
        lastName: string;
        email: string;
      },
    ) => studentsService.create(student),
    onSuccess: invalidate,
  });
  const update = useMutation({
    mutationFn: ({ id, changes }: { id: string; changes: Partial<Student> }) =>
      studentsService.update(id, changes),
    onSuccess: invalidate,
  });
  const remove = useMutation({
    mutationFn: (id: string) => studentsService.remove(id),
    onSuccess: invalidate,
  });

  return { create, update, remove };
}

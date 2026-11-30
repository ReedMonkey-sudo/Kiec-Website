import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  documentsService,
  type DocumentUpdateInput,
} from '../services/documents.service';

export const documentKeys = {
  all: ['documents'] as const,
  byStudent: (studentId: number) =>
    [...documentKeys.all, 'student', studentId] as const,
};

export function useStudentDocuments(studentId: number) {
  return useQuery({
    queryKey: documentKeys.byStudent(studentId),
    queryFn: () => documentsService.listByStudent(studentId),
    enabled: studentId > 0,
  });
}

export function useDocumentMutations(studentId: number) {
  const queryClient = useQueryClient();
  const invalidate = () =>
    queryClient.invalidateQueries({
      queryKey: documentKeys.byStudent(studentId),
    });

  return {
    upload: useMutation({
      mutationFn: ({
        file,
        title,
        description,
      }: {
        file: File;
        title?: string;
        description?: string | null;
      }) => documentsService.upload(studentId, file, { title, description }),
      onSuccess: invalidate,
    }),
    update: useMutation({
      mutationFn: ({ id, changes }: { id: number; changes: DocumentUpdateInput }) =>
        documentsService.update(id, changes),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (id: number) => documentsService.remove(id),
      onSuccess: invalidate,
    }),
  };
}

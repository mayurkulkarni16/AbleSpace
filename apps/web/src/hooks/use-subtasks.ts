import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';
import type { CreateSubtaskInput, Subtask, UpdateSubtaskInput } from '@/types/task';

function subtasksKey(taskId: string) {
  return ['tasks', taskId, 'subtasks'] as const;
}

export function useSubtasks(taskId: string) {
  return useQuery({
    queryKey: subtasksKey(taskId),
    queryFn: () => apiFetch<Subtask[]>(`/tasks/${taskId}/subtasks`),
    enabled: Boolean(taskId),
  });
}

export function useCreateSubtask(taskId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateSubtaskInput) =>
      apiFetch<Subtask>(`/tasks/${taskId}/subtasks`, {
        method: 'POST',
        body: JSON.stringify(input),
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: subtasksKey(taskId) });
    },
  });
}

export function useUpdateSubtask(taskId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateSubtaskInput }) =>
      apiFetch<Subtask>(`/subtasks/${id}`, { method: 'PATCH', body: JSON.stringify(input) }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: subtasksKey(taskId) });
    },
  });
}

export function useDeleteSubtask(taskId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => apiFetch<void>(`/subtasks/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: subtasksKey(taskId) });
    },
  });
}

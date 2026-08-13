import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';
import type { Activity } from '@/types/task';

function activityKey(taskId: string) {
  return ['tasks', taskId, 'activity'] as const;
}

export function useActivity(taskId: string) {
  return useQuery({
    queryKey: activityKey(taskId),
    queryFn: () => apiFetch<Activity[]>(`/tasks/${taskId}/activity`),
    enabled: Boolean(taskId),
  });
}

export function useCreateActivity(taskId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (message: string) =>
      apiFetch<Activity>(`/tasks/${taskId}/activity`, {
        method: 'POST',
        body: JSON.stringify({ message }),
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: activityKey(taskId) });
    },
  });
}

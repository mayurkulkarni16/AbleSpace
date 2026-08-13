import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';
import type { CreateTaskInput, Task, TasksQuery, UpdateTaskInput } from '@/types/task';

const TASKS_KEY = ['tasks'] as const;

function tasksQueryKey(query?: TasksQuery) {
  return [...TASKS_KEY, query ?? {}] as const;
}

function toSearchParams(query?: TasksQuery) {
  const params = new URLSearchParams();
  if (query?.projectId) params.set('projectId', query.projectId);
  if (query?.status) params.set('status', query.status);
  if (query?.priority) params.set('priority', query.priority);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function useTasks(query?: TasksQuery) {
  return useQuery({
    queryKey: tasksQueryKey(query),
    queryFn: () => apiFetch<Task[]>(`/tasks${toSearchParams(query)}`),
  });
}

export function useTask(id: string) {
  return useQuery({
    queryKey: [...TASKS_KEY, id] as const,
    queryFn: () => apiFetch<Task>(`/tasks/${id}`),
    enabled: Boolean(id),
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateTaskInput) =>
      apiFetch<Task>('/tasks', { method: 'POST', body: JSON.stringify(input) }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: TASKS_KEY });
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateTaskInput }) =>
      apiFetch<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(input) }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: TASKS_KEY });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => apiFetch<void>(`/tasks/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: TASKS_KEY });
    },
  });
}

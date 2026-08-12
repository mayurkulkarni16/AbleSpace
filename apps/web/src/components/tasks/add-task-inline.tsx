'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCreateTask } from '@/hooks/use-tasks';
import { Input } from '@/components/ui/input';
import type { TaskStatus } from '@/types/shared';

export function AddTaskInline({ status, projectId }: { status: TaskStatus; projectId?: string }) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const createTask = useCreateTask();

  const reset = () => {
    setIsAdding(false);
    setTitle('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      reset();
      return;
    }
    createTask.mutate({ title: trimmed, status, projectId }, { onSuccess: reset });
  };

  if (!isAdding) {
    return (
      <button
        type="button"
        onClick={() => setIsAdding(true)}
        className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-xs text-muted-foreground hover:bg-surface-hover hover:text-foreground"
      >
        <Plus className="h-3.5 w-3.5" />
        Add Task
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        autoFocus
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        onBlur={() => !createTask.isPending && reset()}
        onKeyDown={(event) => {
          if (event.key === 'Escape') reset();
        }}
        placeholder="Task title"
        disabled={createTask.isPending}
      />
    </form>
  );
}

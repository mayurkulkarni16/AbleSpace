'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { PriorityBadge } from '@/components/ui/priority-badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useCreateSubtask, useSubtasks } from '@/hooks/use-subtasks';

function formatDueDate(dueDate: string | null) {
  if (!dueDate) return '—';
  return new Date(dueDate).toLocaleDateString(undefined, { day: '2-digit', month: 'short' });
}

function AddSubtaskRow({ taskId }: { taskId: string }) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const createSubtask = useCreateSubtask(taskId);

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
    createSubtask.mutate({ title: trimmed }, { onSuccess: reset });
  };

  if (!isAdding) {
    return (
      <TableRow>
        <TableCell colSpan={4} className="p-0">
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="flex w-full items-center gap-1.5 px-4 py-2 text-xs text-muted-foreground hover:bg-surface-hover hover:text-foreground"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Subtasks
          </button>
        </TableCell>
      </TableRow>
    );
  }

  return (
    <TableRow>
      <TableCell colSpan={4} className="p-2">
        <form onSubmit={handleSubmit}>
          <Input
            autoFocus
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            onBlur={() => !createSubtask.isPending && reset()}
            onKeyDown={(event) => {
              if (event.key === 'Escape') reset();
            }}
            placeholder="Subtask title"
            disabled={createSubtask.isPending}
            className="max-w-xs"
          />
        </form>
      </TableCell>
    </TableRow>
  );
}

export function SubtasksTable({ taskId }: { taskId: string }) {
  const { data: subtasks } = useSubtasks(taskId);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Task</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Members</TableHead>
          <TableHead>Due Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subtasks?.map((subtask) => (
          <TableRow key={subtask.id}>
            <TableCell className="font-medium text-foreground">{subtask.title}</TableCell>
            <TableCell>
              <PriorityBadge priority={subtask.priority} />
            </TableCell>
            <TableCell>
              {subtask.assignee ? (
                <Avatar
                  name={subtask.assignee.displayName}
                  src={subtask.assignee.avatarUrl}
                  size="sm"
                />
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell>{formatDueDate(subtask.dueDate)}</TableCell>
          </TableRow>
        ))}
        <AddSubtaskRow taskId={taskId} />
      </TableBody>
    </Table>
  );
}

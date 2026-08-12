'use client';

import { useDroppable } from '@dnd-kit/core';
import { cn } from '@/lib/utils';
import { DraggableTaskCard } from './draggable-task-card';
import { AddTaskInline } from './add-task-inline';
import type { Task } from '@/types/task';
import type { TaskStatus } from '@/types/shared';

export function BoardColumn({
  status,
  label,
  tasks,
}: {
  status: TaskStatus;
  label: string;
  tasks: Task[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div className="flex w-72 shrink-0 flex-col">
      <div className="mb-2 flex items-center gap-2 px-1">
        <h2 className="text-sm font-semibold text-foreground">{label}</h2>
        <span className="text-xs text-muted-foreground">{tasks.length}</span>
      </div>
      <div
        ref={setNodeRef}
        className={cn(
          'flex flex-1 flex-col gap-2 overflow-y-auto rounded-lg bg-muted/50 p-2 transition-colors',
          isOver && 'bg-accent/10 ring-2 ring-accent',
        )}
      >
        {tasks.map((task) => (
          <DraggableTaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 ? <p className="px-1 text-xs text-muted-foreground">No tasks</p> : null}
        <AddTaskInline status={status} />
      </div>
    </div>
  );
}

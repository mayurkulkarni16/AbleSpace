'use client';

import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { BOARD_COLUMNS } from '@/lib/task-status';
import { BoardColumn } from './board-column';
import { useUpdateTask } from '@/hooks/use-tasks';
import type { Task } from '@/types/task';
import type { TaskStatus } from '@/types/shared';

const BOARD_STATUSES = new Set(BOARD_COLUMNS.map((c) => c.status));

export function TaskBoard({ tasks }: { tasks: Task[] }) {
  const updateTask = useUpdateTask();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const handleDragEnd = (event: DragEndEvent) => {
    const taskId = event.active.id as string;
    const newStatus = event.over?.id as TaskStatus | undefined;
    if (!newStatus || !BOARD_STATUSES.has(newStatus)) return;

    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.status === newStatus) return;

    updateTask.mutate({ id: taskId, input: { status: newStatus } });
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex h-full gap-4 overflow-x-auto">
        {BOARD_COLUMNS.map(({ status, label }) => (
          <BoardColumn
            key={status}
            status={status}
            label={label}
            tasks={tasks.filter((task) => task.status === status)}
          />
        ))}
      </div>
    </DndContext>
  );
}

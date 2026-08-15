'use client';

import { useDraggable } from '@dnd-kit/core';
import { TaskCard } from './task-card';
import type { Task } from '@/types/task';

export function DraggableTaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0) ${isDragging ? 'rotate(2deg)' : ''}`,
        opacity: isDragging ? 0.6 : 1,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={isDragging ? 'cursor-grabbing shadow-lg' : 'cursor-grab transition-transform'}
      {...listeners}
      {...attributes}
    >
      <TaskCard task={task} />
    </div>
  );
}

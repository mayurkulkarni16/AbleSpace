import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { PriorityBadge } from '@/components/ui/priority-badge';
import type { Task } from '@/types/task';

function formatDueDate(dueDate: string | null) {
  if (!dueDate) return null;
  return new Date(dueDate).toLocaleDateString(undefined, { day: '2-digit', month: 'short' });
}

export function TaskCard({ task }: { task: Task }) {
  const dueDate = formatDueDate(task.dueDate);

  return (
    <Link
      href={`/tasks/${task.id}`}
      className="block rounded-lg border border-border bg-surface p-3 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-surface-hover hover:shadow-md"
    >
      <p className="text-sm font-medium text-foreground">{task.title}</p>

      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {task.priority !== 'NO_PRIORITY' && <PriorityBadge priority={task.priority} />}
        {task.labels.map(({ label }) => (
          <span
            key={label.id}
            className="rounded-md px-1.5 py-0.5 text-xs"
            style={{
              backgroundColor: `${label.color ?? '#94a3b8'}22`,
              color: label.color ?? undefined,
            }}
          >
            {label.name}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {task.project ? (
            <span className="truncate text-xs text-muted-foreground">{task.project.name}</span>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          {dueDate ? (
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {dueDate}
            </span>
          ) : null}
          {task.assignees[0] ? (
            <Avatar
              name={task.assignees[0].user.displayName}
              src={task.assignees[0].user.avatarUrl}
              size="sm"
            />
          ) : null}
        </div>
      </div>
    </Link>
  );
}

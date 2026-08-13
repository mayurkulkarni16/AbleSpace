'use client';

import { useParams } from 'next/navigation';
import { AppShell } from '@/components/layout/app-shell';
import { Topbar } from '@/components/layout/topbar';
import { Avatar } from '@/components/ui/avatar';
import { SubtasksTable } from '@/components/tasks/subtasks-table';
import { TaskDetailsSidebar } from '@/components/tasks/task-details-sidebar';
import { CommentsSection } from '@/components/tasks/comments-section';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorState } from '@/components/ui/error-state';
import { useTask } from '@/hooks/use-tasks';

function formatDueDate(dueDate: string | null) {
  if (!dueDate) return null;
  return new Date(dueDate).toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: task, isLoading, isError, refetch } = useTask(id);

  if (isLoading) {
    return (
      <AppShell>
        <Topbar title="Task" />
        <main className="flex-1 space-y-3 p-4 sm:p-6">
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-4 w-full max-w-md" />
          <Skeleton className="h-32 w-full" />
        </main>
      </AppShell>
    );
  }

  if (isError || !task) {
    return (
      <AppShell>
        <Topbar title="Task" />
        <main className="flex-1 p-4 sm:p-6">
          <ErrorState message="Couldn't load this task." onRetry={() => refetch()} />
        </main>
      </AppShell>
    );
  }

  const dueDate = formatDueDate(task.dueDate);

  return (
    <AppShell>
      <Topbar title={task.project ? `Projects / ${task.project.name}` : 'Tasks'} />
      <main className="flex flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <h1 className="text-xl font-semibold text-foreground">{task.title}</h1>
          {task.description ? (
            <p className="mt-2 text-sm text-muted-foreground">{task.description}</p>
          ) : null}

          <section className="mt-6">
            <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Properties
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              {task.assignees[0] ? (
                <div className="flex items-center gap-2">
                  <Avatar
                    name={task.assignees[0].user.displayName}
                    src={task.assignees[0].user.avatarUrl}
                    size="sm"
                  />
                  <span className="text-sm text-foreground">
                    {task.assignees[0].user.displayName}
                  </span>
                </div>
              ) : null}
              {dueDate ? (
                <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                  {dueDate}
                </span>
              ) : null}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Labels
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {task.labels.length === 0 ? (
                <span className="text-sm text-muted-foreground">No labels</span>
              ) : (
                task.labels.map(({ label }) => (
                  <span
                    key={label.id}
                    className="rounded-md px-2 py-0.5 text-xs"
                    style={{
                      backgroundColor: `${label.color ?? '#94a3b8'}22`,
                      color: label.color ?? undefined,
                    }}
                  >
                    {label.name}
                  </span>
                ))
              )}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Subtasks
            </h2>
            <SubtasksTable taskId={task.id} />
          </section>

          <section className="mt-6">
            <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Comments
            </h2>
            <CommentsSection taskId={task.id} />
          </section>
        </div>

        <TaskDetailsSidebar task={task} />
      </main>
    </AppShell>
  );
}

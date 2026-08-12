'use client';

import { AppShell } from '@/components/layout/app-shell';
import { Topbar } from '@/components/layout/topbar';
import { TaskBoard } from '@/components/tasks/task-board';
import { useTasks } from '@/hooks/use-tasks';

export default function TasksPage() {
  const { data: tasks, isLoading, isError } = useTasks();

  return (
    <AppShell>
      <Topbar title="Tasks" />
      <main className="flex-1 overflow-hidden p-6">
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading tasks…</p>
        ) : isError ? (
          <p className="text-sm text-rose-600">Couldn&apos;t load tasks. Please try again.</p>
        ) : (
          <TaskBoard tasks={tasks ?? []} />
        )}
      </main>
    </AppShell>
  );
}

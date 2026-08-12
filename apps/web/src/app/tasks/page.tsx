'use client';

import { useMemo, useState } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Topbar } from '@/components/layout/topbar';
import { TaskBoard } from '@/components/tasks/task-board';
import { TaskListView } from '@/components/tasks/task-list-view';
import { ViewToggle, type TaskView } from '@/components/tasks/view-toggle';
import { FieldsDropdown } from '@/components/tasks/fields-dropdown';
import { PriorityFilterDropdown } from '@/components/tasks/priority-filter-dropdown';
import { SearchInput } from '@/components/tasks/search-input';
import { DEFAULT_FIELD_VISIBILITY } from '@/lib/field-visibility';
import { useTasks } from '@/hooks/use-tasks';
import type { Priority } from '@/types/shared';

export default function TasksPage() {
  const [view, setView] = useState<TaskView>('board');
  const [fields, setFields] = useState(DEFAULT_FIELD_VISIBILITY);
  const [priority, setPriority] = useState<Priority | undefined>(undefined);
  const [search, setSearch] = useState('');
  const { data: tasks, isLoading, isError } = useTasks({ priority });

  const filteredTasks = useMemo(() => {
    if (!search.trim()) return tasks ?? [];
    const query = search.trim().toLowerCase();
    return (tasks ?? []).filter((task) => task.title.toLowerCase().includes(query));
  }, [tasks, search]);

  return (
    <AppShell>
      <Topbar
        title="Tasks"
        actions={
          <>
            <SearchInput value={search} onChange={setSearch} />
            {view === 'list' ? <FieldsDropdown fields={fields} onChange={setFields} /> : null}
            <PriorityFilterDropdown priority={priority} onChange={setPriority} />
            <ViewToggle view={view} onChange={setView} />
          </>
        }
      />
      <main
        className={view === 'board' ? 'flex-1 overflow-hidden p-6' : 'flex-1 overflow-y-auto p-6'}
      >
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading tasks…</p>
        ) : isError ? (
          <p className="text-sm text-rose-600">Couldn&apos;t load tasks. Please try again.</p>
        ) : view === 'board' ? (
          <TaskBoard tasks={filteredTasks} />
        ) : (
          <TaskListView tasks={filteredTasks} fields={fields} />
        )}
      </main>
    </AppShell>
  );
}

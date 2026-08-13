'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { DatePicker } from '@/components/ui/date-picker';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PriorityBadge } from '@/components/ui/priority-badge';
import { PRIORITY_LABEL, PRIORITY_OPTIONS } from '@/lib/priority';
import { STATUS_LABEL, STATUS_OPTIONS } from '@/lib/task-status';
import { useUpdateTask } from '@/hooks/use-tasks';
import { useCreateActivity } from '@/hooks/use-activity';
import { ActivityFeed } from './activity-feed';
import type { Task } from '@/types/task';

function SidebarRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex min-w-0 justify-end">{children}</div>
    </div>
  );
}

export function TaskDetailsSidebar({ task }: { task: Task }) {
  const updateTask = useUpdateTask();
  const createActivity = useCreateActivity(task.id);
  const [team, setTeam] = useState(task.team ?? '');

  const changeStatus = (status: (typeof STATUS_OPTIONS)[number]) => {
    if (status === task.status) return;
    updateTask.mutate({ id: task.id, input: { status } });
    createActivity.mutate(
      `changed status from ${STATUS_LABEL[task.status]} to ${STATUS_LABEL[status]}`,
    );
  };

  const changePriority = (priority: (typeof PRIORITY_OPTIONS)[number]) => {
    if (priority === task.priority) return;
    updateTask.mutate({ id: task.id, input: { priority } });
    createActivity.mutate(
      `changed priority from ${PRIORITY_LABEL[task.priority]} to ${PRIORITY_LABEL[priority]}`,
    );
  };

  return (
    <aside className="w-full shrink-0 overflow-y-auto border-t border-border p-4 lg:w-72 lg:border-l lg:border-t-0">
      <h2 className="text-sm font-semibold text-foreground">Details</h2>

      <div className="mt-2 divide-y divide-border">
        <SidebarRow label="Status">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="text-sm text-foreground hover:underline">
                {STATUS_LABEL[task.status]}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {STATUS_OPTIONS.map((status) => (
                <DropdownMenuItem
                  key={status}
                  className="justify-between"
                  onSelect={() => changeStatus(status)}
                >
                  {STATUS_LABEL[status]}
                  {task.status === status ? <Check className="h-3.5 w-3.5" /> : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarRow>

        <SidebarRow label="Priority">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button">
                <PriorityBadge priority={task.priority} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {PRIORITY_OPTIONS.map((priority) => (
                <DropdownMenuItem
                  key={priority}
                  className="justify-between"
                  onSelect={() => changePriority(priority)}
                >
                  {PRIORITY_LABEL[priority]}
                  {task.priority === priority ? <Check className="h-3.5 w-3.5" /> : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarRow>

        <SidebarRow label="Members">
          {task.assignees[0] ? (
            <Avatar
              name={task.assignees[0].user.displayName}
              src={task.assignees[0].user.avatarUrl}
              size="sm"
            />
          ) : (
            <span className="text-sm text-muted-foreground">Unassigned</span>
          )}
        </SidebarRow>

        <SidebarRow label="Dates">
          <DatePicker
            value={task.dueDate ? new Date(task.dueDate) : undefined}
            onChange={(date) =>
              updateTask.mutate({ id: task.id, input: { dueDate: date?.toISOString() } })
            }
            placeholder="Set date"
          />
        </SidebarRow>

        <SidebarRow label="Labels">
          {task.labels.length === 0 ? (
            <span className="text-sm text-muted-foreground">None</span>
          ) : (
            <div className="flex flex-wrap justify-end gap-1">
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
          )}
        </SidebarRow>

        <SidebarRow label="Teams">
          <Input
            value={team}
            onChange={(event) => setTeam(event.target.value)}
            onBlur={() => {
              if (team !== (task.team ?? '')) {
                updateTask.mutate({ id: task.id, input: { team: team || undefined } });
              }
            }}
            placeholder="Add team"
            className="h-7 w-32 text-right"
          />
        </SidebarRow>

        <SidebarRow label="Reporter">
          <span className="text-sm text-muted-foreground">Unassigned</span>
        </SidebarRow>
      </div>

      <ActivityFeed taskId={task.id} />
    </aside>
  );
}

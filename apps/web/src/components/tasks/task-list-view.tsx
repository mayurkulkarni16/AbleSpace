import Link from 'next/link';
import { BOARD_COLUMNS } from '@/lib/task-status';
import { DEFAULT_FIELD_VISIBILITY, type FieldVisibility } from '@/lib/field-visibility';
import { Avatar } from '@/components/ui/avatar';
import { PriorityBadge } from '@/components/ui/priority-badge';
import { AddTaskInline } from './add-task-inline';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Task } from '@/types/task';

function formatDueDate(dueDate: string | null) {
  if (!dueDate) return '—';
  return new Date(dueDate).toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function TaskListView({
  tasks,
  fields = DEFAULT_FIELD_VISIBILITY,
}: {
  tasks: Task[];
  fields?: FieldVisibility;
}) {
  return (
    <div className="flex flex-col gap-6">
      {BOARD_COLUMNS.map(({ status, label }) => {
        const sectionTasks = tasks.filter((task) => task.status === status);

        return (
          <section key={status}>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
              {label}
              <span className="text-xs font-normal text-muted-foreground">
                {sectionTasks.length}
              </span>
            </h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  {fields.priority && <TableHead>Priority</TableHead>}
                  {fields.members && <TableHead>Members</TableHead>}
                  {fields.dueDate && <TableHead>Due Date</TableHead>}
                  {fields.labels && <TableHead>Labels</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {sectionTasks.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell>
                      <Link
                        href={`/tasks/${task.id}`}
                        className="font-medium text-foreground hover:underline"
                      >
                        {task.title}
                      </Link>
                    </TableCell>
                    {fields.priority && (
                      <TableCell>
                        <PriorityBadge priority={task.priority} />
                      </TableCell>
                    )}
                    {fields.members && (
                      <TableCell>
                        {task.assignees[0] ? (
                          <Avatar
                            name={task.assignees[0].user.displayName}
                            src={task.assignees[0].user.avatarUrl}
                            size="sm"
                          />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                    )}
                    {fields.dueDate && <TableCell>{formatDueDate(task.dueDate)}</TableCell>}
                    {fields.labels && (
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {task.labels.map(({ label: taskLabel }) => (
                            <span
                              key={taskLabel.id}
                              className="rounded-md px-1.5 py-0.5 text-xs"
                              style={{
                                backgroundColor: `${taskLabel.color ?? '#94a3b8'}22`,
                                color: taskLabel.color ?? undefined,
                              }}
                            >
                              {taskLabel.name}
                            </span>
                          ))}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-1">
              <AddTaskInline status={status} />
            </div>
          </section>
        );
      })}
    </div>
  );
}

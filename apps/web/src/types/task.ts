import type { Priority, TaskStatus, UserSummary } from './shared';

export interface Label {
  id: string;
  name: string;
  color: string | null;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: Priority;
  dueDate: string | null;
  team: string | null;
  reporterId: string | null;
  projectId: string | null;
  project: { id: string; name: string } | null;
  assignees: { userId: string; user: UserSummary }[];
  labels: { labelId: string; label: Label }[];
  createdAt: string;
  updatedAt: string;
  _count: { subtasks: number; comments: number };
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: string;
  team?: string;
  projectId?: string;
  reporterId?: string;
  assigneeIds?: string[];
  labelIds?: string[];
}

export type UpdateTaskInput = Partial<CreateTaskInput>;

export interface Subtask {
  id: string;
  taskId: string;
  title: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: string | null;
  assigneeId: string | null;
  assignee: UserSummary | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSubtaskInput {
  title: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: string;
  assigneeId?: string;
}

export type UpdateSubtaskInput = Partial<CreateSubtaskInput>;

export interface Comment {
  id: string;
  taskId: string;
  authorId: string | null;
  author: UserSummary | null;
  body: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  taskId: string;
  actorId: string | null;
  actor: UserSummary | null;
  message: string;
  createdAt: string;
}

export interface TasksQuery {
  projectId?: string;
  status?: TaskStatus;
  priority?: Priority;
}

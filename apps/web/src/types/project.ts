import type { Priority, UserSummary } from './shared';

export interface Project {
  id: string;
  name: string;
  priority: Priority;
  dueDate: string | null;
  leadId: string | null;
  lead: UserSummary | null;
  createdAt: string;
  updatedAt: string;
  _count: { tasks: number };
}

export interface CreateProjectInput {
  name: string;
  priority?: Priority;
  dueDate?: string;
  leadId?: string;
}

export type UpdateProjectInput = Partial<CreateProjectInput>;

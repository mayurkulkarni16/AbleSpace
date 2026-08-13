import type { TaskStatus } from '@/types/shared';

export const BOARD_COLUMNS: { status: TaskStatus; label: string }[] = [
  { status: 'TODO', label: 'To Do' },
  { status: 'DOING', label: 'Doing' },
  { status: 'COMPLETED', label: 'Completed' },
  { status: 'ON_HOLD', label: 'On Hold' },
];

export const STATUS_LABEL: Record<TaskStatus, string> = {
  BACKLOG: 'Backlog',
  TODO: 'To Do',
  DOING: 'Doing',
  COMPLETED: 'Completed',
  ON_HOLD: 'On Hold',
  CANCELED: 'Canceled',
};

export const STATUS_OPTIONS: TaskStatus[] = [
  'BACKLOG',
  'TODO',
  'DOING',
  'COMPLETED',
  'ON_HOLD',
  'CANCELED',
];

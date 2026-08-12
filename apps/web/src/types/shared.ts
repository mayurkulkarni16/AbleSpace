export type Priority = 'NO_PRIORITY' | 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export type TaskStatus = 'BACKLOG' | 'TODO' | 'DOING' | 'COMPLETED' | 'ON_HOLD' | 'CANCELED';

export interface UserSummary {
  id: string;
  displayName: string;
  avatarUrl: string | null;
}

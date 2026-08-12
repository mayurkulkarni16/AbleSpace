import type { Priority } from '@/types/shared';
import type { BadgeVariant } from '@/components/ui/badge';

export const PRIORITY_LABEL: Record<Priority, string> = {
  NO_PRIORITY: 'No Priority',
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent',
};

export const PRIORITY_BADGE_VARIANT: Record<Priority, BadgeVariant> = {
  NO_PRIORITY: 'default',
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
};

export const PRIORITY_OPTIONS: Priority[] = ['URGENT', 'HIGH', 'MEDIUM', 'LOW', 'NO_PRIORITY'];

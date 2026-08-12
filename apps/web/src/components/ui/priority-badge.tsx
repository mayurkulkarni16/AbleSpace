import { TrendingUp } from 'lucide-react';
import { Badge } from './badge';
import { PRIORITY_BADGE_VARIANT, PRIORITY_LABEL } from '@/lib/priority';
import type { Priority } from '@/types/shared';

export function PriorityBadge({ priority }: { priority: Priority }) {
  if (priority === 'NO_PRIORITY') {
    return <span className="text-xs text-muted-foreground">No Priority</span>;
  }

  return (
    <Badge variant={PRIORITY_BADGE_VARIANT[priority]}>
      <TrendingUp className="h-3 w-3" />
      {PRIORITY_LABEL[priority]}
    </Badge>
  );
}

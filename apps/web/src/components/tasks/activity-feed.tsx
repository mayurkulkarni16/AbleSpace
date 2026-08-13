import { useActivity } from '@/hooks/use-activity';

function formatTimestamp(value: string) {
  return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function ActivityFeed({ taskId }: { taskId: string }) {
  const { data: activity } = useActivity(taskId);

  return (
    <div className="mt-4">
      <h2 className="mb-2 text-sm font-semibold text-foreground">Updates</h2>
      <div className="flex flex-col gap-2">
        {!activity || activity.length === 0 ? (
          <p className="text-xs text-muted-foreground">No updates yet.</p>
        ) : (
          activity.map((entry) => (
            <p key={entry.id} className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">
                {entry.actor?.displayName ?? 'You'}
              </span>{' '}
              {entry.message}
              <span className="ml-1 text-muted-foreground/70">
                {formatTimestamp(entry.createdAt)}
              </span>
            </p>
          ))
        )}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useComments, useCreateComment } from '@/hooks/use-comments';

function formatTimestamp(value: string) {
  return new Date(value).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function CommentsSection({ taskId }: { taskId: string }) {
  const { data: comments } = useComments(taskId);
  const createComment = useCreateComment(taskId);
  const [body, setBody] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = body.trim();
    if (!trimmed) return;
    createComment.mutate(trimmed, { onSuccess: () => setBody('') });
  };

  return (
    <div className="flex flex-col gap-3">
      {comments?.map((comment) => (
        <div key={comment.id} className="flex gap-2">
          <Avatar
            name={comment.author?.displayName ?? 'Guest'}
            src={comment.author?.avatarUrl}
            size="sm"
          />
          <div className="min-w-0 flex-1 rounded-lg bg-muted px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">
                {comment.author?.displayName ?? 'Guest'}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatTimestamp(comment.createdAt)}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-foreground">{comment.body}</p>
          </div>
        </div>
      ))}

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Input
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Add a comment…"
          disabled={createComment.isPending}
        />
        <Button
          type="submit"
          variant="secondary"
          size="sm"
          disabled={createComment.isPending || !body.trim()}
        >
          Send
        </Button>
      </form>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { AuthUser } from '@/components/auth/auth-provider';

export function ProfileSection({
  user,
  onLeaveWorkspace,
}: {
  user: AuthUser;
  onLeaveWorkspace: () => void;
}) {
  // Guest sessions aren't persisted server-side, so these fields are local-only for now.
  const [fullName, setFullName] = useState(user.displayName);
  const [title, setTitle] = useState('');
  const [username, setUsername] = useState('');

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-lg font-semibold text-foreground">Profile</h1>
      </div>

      <div className="divide-y divide-border rounded-lg border border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm text-muted-foreground">Profile picture</span>
          <Avatar name={user.displayName} size="md" />
        </div>

        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm text-muted-foreground">Email</span>
          <span className="text-sm text-foreground">Guest session (no email)</span>
        </div>

        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-sm text-muted-foreground">Full name</p>
          </div>
          <Input
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className="w-48"
          />
        </div>

        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-sm text-muted-foreground">Title</p>
            <p className="text-xs text-muted-foreground/70">Your job title or role</p>
          </div>
          <Input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Designer"
            className="w-48"
          />
        </div>

        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-sm text-muted-foreground">Username</p>
            <p className="text-xs text-muted-foreground/70">
              One word, like a nickname or first name
            </p>
          </div>
          <Input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="w-48"
          />
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-sm font-semibold text-foreground">Workspace access</h2>
        <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
          <span className="text-sm text-muted-foreground">Remove yourself from the workspace</span>
          <Button type="button" variant="danger" size="sm" onClick={onLeaveWorkspace}>
            Leave Workspace
          </Button>
        </div>
      </div>
    </div>
  );
}

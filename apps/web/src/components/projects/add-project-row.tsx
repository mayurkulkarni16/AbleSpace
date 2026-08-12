'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCreateProject } from '@/hooks/use-projects';
import { TableCell, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';

export function AddProjectRow() {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const createProject = useCreateProject();

  const reset = () => {
    setIsAdding(false);
    setName('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      reset();
      return;
    }
    createProject.mutate(
      { name: trimmed },
      {
        onSuccess: reset,
      },
    );
  };

  if (!isAdding) {
    return (
      <TableRow>
        <TableCell colSpan={5} className="p-0">
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-muted-foreground hover:bg-surface-hover hover:text-foreground"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
        </TableCell>
      </TableRow>
    );
  }

  return (
    <TableRow>
      <TableCell colSpan={5} className="p-2">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={() => !createProject.isPending && reset()}
            onKeyDown={(event) => {
              if (event.key === 'Escape') reset();
            }}
            placeholder="Project name"
            disabled={createProject.isPending}
            className="max-w-xs"
          />
        </form>
      </TableCell>
    </TableRow>
  );
}

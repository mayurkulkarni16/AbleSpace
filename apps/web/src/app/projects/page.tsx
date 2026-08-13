'use client';

import Link from 'next/link';
import { MoreHorizontal } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Topbar } from '@/components/layout/topbar';
import { Avatar } from '@/components/ui/avatar';
import { PriorityBadge } from '@/components/ui/priority-badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AddProjectRow } from '@/components/projects/add-project-row';
import { Skeleton } from '@/components/ui/skeleton';
import { ErrorState } from '@/components/ui/error-state';
import { useProjects } from '@/hooks/use-projects';

function formatDueDate(dueDate: string | null) {
  if (!dueDate) return '—';
  return new Date(dueDate).toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function ProjectsPage() {
  const { data: projects, isLoading, isError, refetch } = useProjects();

  return (
    <AppShell>
      <Topbar title="Projects" />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
          </div>
        ) : isError ? (
          <ErrorState message="Couldn't load projects." onRetry={() => refetch()} />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Projects</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Lead</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects?.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <Link
                      href={`/projects/${project.id}`}
                      className="font-medium text-foreground hover:underline"
                    >
                      {project.name}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <PriorityBadge priority={project.priority} />
                  </TableCell>
                  <TableCell>
                    {project.lead ? (
                      <Avatar
                        name={project.lead.displayName}
                        src={project.lead.avatarUrl}
                        size="sm"
                      />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>{formatDueDate(project.dueDate)}</TableCell>
                  <TableCell>
                    <button
                      type="button"
                      className="rounded-md p-1 text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Project actions</span>
                    </button>
                  </TableCell>
                </TableRow>
              ))}
              <AddProjectRow />
            </TableBody>
          </Table>
        )}
      </main>
    </AppShell>
  );
}

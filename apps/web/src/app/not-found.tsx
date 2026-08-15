import Link from 'next/link';
import { FileQuestion } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Topbar } from '@/components/layout/topbar';

export default function NotFound() {
  return (
    <AppShell>
      <Topbar title="Not found" />
      <main className="flex flex-1 flex-col items-center justify-center gap-3 overflow-y-auto p-6 text-center">
        <FileQuestion className="h-10 w-10 text-muted-foreground" />
        <h1 className="text-lg font-semibold text-foreground">Page not found</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <Link
          href="/tasks"
          className="mt-2 inline-flex h-9 items-center justify-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-all duration-150 hover:opacity-90 active:scale-[0.97]"
        >
          Back to Tasks
        </Link>
      </main>
    </AppShell>
  );
}

import { AppShell } from '@/components/layout/app-shell';
import { Topbar } from '@/components/layout/topbar';

export default function Home() {
  return (
    <AppShell>
      <Topbar title="Dashboard" />
      <main className="flex flex-1 items-center justify-center overflow-y-auto p-6">
        <p className="text-sm text-muted-foreground">Tasks and Projects views land in Phase 4.</p>
      </main>
    </AppShell>
  );
}

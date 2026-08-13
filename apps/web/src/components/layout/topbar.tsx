'use client';

import { type ReactNode } from 'react';
import { PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSidebar } from './sidebar-context';

export interface TopbarProps {
  title: ReactNode;
  actions?: ReactNode;
}

export function Topbar({ title, actions }: TopbarProps) {
  const { toggle } = useSidebar();

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-surface px-3 sm:gap-3 sm:px-4">
      <Button type="button" variant="ghost" size="icon" onClick={toggle}>
        <PanelLeft className="h-4 w-4" />
        <span className="sr-only">Toggle sidebar</span>
      </Button>
      <h1 className="flex-1 truncate text-sm font-semibold text-foreground sm:text-base">
        {title}
      </h1>
      {actions ? (
        <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto sm:gap-2">{actions}</div>
      ) : null}
    </header>
  );
}

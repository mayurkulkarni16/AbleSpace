'use client';

import { Check, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/theme/theme-provider';
import { useMounted } from '@/hooks/use-mounted';

export function ThemeSection() {
  const { mode, setMode } = useTheme();
  const mounted = useMounted();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-lg font-semibold text-foreground">Theme</h1>

      <div className="divide-y divide-border rounded-lg border border-border">
        <button
          type="button"
          onClick={() => setMode('light')}
          className="flex w-full items-center justify-between px-4 py-3 hover:bg-surface-hover"
        >
          <span className="flex items-center gap-2 text-sm text-foreground">
            <Sun className="h-4 w-4" />
            Light
          </span>
          {mounted && mode === 'light' ? <Check className="h-4 w-4 text-accent" /> : null}
        </button>
        <button
          type="button"
          onClick={() => setMode('dark')}
          className="flex w-full items-center justify-between px-4 py-3 hover:bg-surface-hover"
        >
          <span className="flex items-center gap-2 text-sm text-foreground">
            <Moon className="h-4 w-4" />
            Dark
          </span>
          {mounted && mode === 'dark' ? <Check className="h-4 w-4 text-accent" /> : null}
        </button>
      </div>
    </div>
  );
}

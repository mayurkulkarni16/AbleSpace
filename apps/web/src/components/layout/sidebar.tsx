'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronsUpDown, Check, ListTodo, FolderKanban, Settings, Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from '@/components/ui/dropdown-menu';
import { useTheme, ACCENT_COLORS, type AccentColor } from '@/components/theme/theme-provider';
import { useSidebar } from './sidebar-context';

const NAV_ITEMS = [
  { href: '/tasks', label: 'Tasks', icon: ListTodo },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
] as const;

const ACCENT_SWATCH_COLOR: Record<AccentColor, string> = {
  amber: '#d97706',
  blue: '#4f46e5',
  pink: '#db2777',
  rose: '#e11d48',
  emerald: '#059669',
  black: '#171717',
};

const ACCENT_LABEL: Record<AccentColor, string> = {
  amber: 'Amber',
  blue: 'Blue',
  pink: 'Pink',
  rose: 'Rose',
  emerald: 'Emerald',
  black: 'Black',
};

// Placeholder guest identity until Phase 2 wires real auth/session data.
const CURRENT_USER = { name: 'Dexter', email: 'dexter@gmail.com' };

export function Sidebar() {
  const pathname = usePathname();
  const { isMobileOpen, close } = useSidebar();
  const { mode, accent, setMode, setAccent } = useTheme();

  return (
    <>
      {isMobileOpen ? (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={close} aria-hidden />
      ) : null}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface',
          'transition-transform md:static md:translate-x-0',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 border-b border-border px-4 py-3 text-left hover:bg-surface-hover"
            >
              <Avatar name={CURRENT_USER.name} size="sm" />
              <span className="flex-1 truncate text-sm font-medium text-foreground">
                {CURRENT_USER.name}
              </span>
              <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <div className="flex items-center gap-2 px-2 py-1.5">
              <Avatar name={CURRENT_USER.name} size="md" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{CURRENT_USER.name}</p>
                <p className="truncate text-xs text-muted-foreground">{CURRENT_USER.email}</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Change Theme</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem onSelect={() => setMode('light')} className="justify-between">
                  <span className="flex items-center gap-2">
                    <Sun className="h-3.5 w-3.5" /> Light
                  </span>
                  {mode === 'light' ? <Check className="h-3.5 w-3.5" /> : null}
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setMode('dark')} className="justify-between">
                  <span className="flex items-center gap-2">
                    <Moon className="h-3.5 w-3.5" /> Dark
                  </span>
                  {mode === 'dark' ? <Check className="h-3.5 w-3.5" /> : null}
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Color Mode</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuLabel>Color Mode</DropdownMenuLabel>
                {ACCENT_COLORS.map((color) => (
                  <DropdownMenuItem
                    key={color}
                    onSelect={() => setAccent(color)}
                    className="justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-sm"
                        style={{ backgroundColor: ACCENT_SWATCH_COLOR[color] }}
                      />
                      {ACCENT_LABEL[color]}
                    </span>
                    {accent === color ? <Check className="h-3.5 w-3.5" /> : null}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings" className="flex items-center gap-2">
                <Settings className="h-3.5 w-3.5" /> Settings
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <nav className="flex-1 overflow-y-auto px-2 py-3">
          <p className="px-2 pb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Workspace
          </p>
          <ul className="space-y-0.5">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    className={cn(
                      'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium transition-colors',
                      active
                        ? 'bg-surface-hover text-foreground'
                        : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground',
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}

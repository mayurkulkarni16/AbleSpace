'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/auth/auth-provider';
import { useMounted } from '@/hooks/use-mounted';
import { ProfileSection } from '@/components/settings/profile-section';
import { ThemeSection } from '@/components/settings/theme-section';
import { ColorSection } from '@/components/settings/color-section';

type SettingsSection = 'profile' | 'theme' | 'color';

const NAV_ITEMS: { key: SettingsSection; label: string }[] = [
  { key: 'profile', label: 'Profile' },
  { key: 'theme', label: 'Theme' },
  { key: 'color', label: 'Color' },
];

export default function SettingsPage() {
  const [section, setSection] = useState<SettingsSection>('profile');
  const { user, logout } = useAuth();
  const router = useRouter();

  // The auth cookie is only readable client-side, so `user` differs between the
  // server render and the first client render. Wait for mount before rendering
  // anything that depends on it, to avoid a hydration mismatch.
  const mounted = useMounted();

  const handleLeaveWorkspace = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background sm:flex-row">
      <aside className="flex w-full shrink-0 flex-col border-b border-border p-4 sm:w-64 sm:border-b-0 sm:border-r">
        <Link
          href="/tasks"
          className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to app
        </Link>

        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search"
            className="h-8 w-full rounded-md border border-border bg-surface pl-7 pr-2 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <nav className="space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setSection(item.key)}
              className={cn(
                'flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm font-medium transition-colors',
                section === item.key
                  ? 'bg-surface-hover text-foreground'
                  : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 sm:p-10">
        <div className="mx-auto max-w-2xl">
          {mounted && section === 'profile' && user ? (
            <ProfileSection user={user} onLeaveWorkspace={handleLeaveWorkspace} />
          ) : null}
          {section === 'theme' ? <ThemeSection /> : null}
          {section === 'color' ? <ColorSection /> : null}
        </div>
      </main>
    </div>
  );
}

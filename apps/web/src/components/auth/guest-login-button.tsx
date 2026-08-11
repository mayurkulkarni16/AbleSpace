'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from './auth-provider';

export function GuestLoginButton() {
  const router = useRouter();
  const { guestLogin } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await guestLogin();
      router.push('/');
    } catch {
      setError('Could not start a guest session. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        variant="primary"
        className="w-full"
        onClick={handleClick}
        disabled={isLoading}
      >
        {isLoading ? 'Signing in…' : 'Continue as Guest'}
      </Button>
      {error ? <p className="text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

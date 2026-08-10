import Link from 'next/link';
import { Mountain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GoogleIcon } from '@/components/icons/google-icon';

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-8 bg-background px-4">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-foreground text-background">
          <Mountain className="h-3.5 w-3.5" />
        </span>
        <span className="text-sm font-semibold text-foreground">Pyramid</span>
      </div>

      <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-6 text-center shadow-sm">
        <h1 className="text-lg font-semibold text-foreground">Let&apos;s get back on track</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your email below to login to your account.
        </p>

        <div className="mt-6 flex flex-col gap-2">
          <Button type="button" variant="primary" className="w-full">
            Continue as Guest
          </Button>
          <Button type="button" variant="secondary" disabled className="w-full">
            <GoogleIcon />
            Login with Google
          </Button>
        </div>
      </div>

      <p className="max-w-sm text-center text-xs text-muted-foreground">
        By clicking continue, you agree to our{' '}
        <Link href="/terms" className="underline hover:text-foreground">
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link href="/privacy" className="underline hover:text-foreground">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}

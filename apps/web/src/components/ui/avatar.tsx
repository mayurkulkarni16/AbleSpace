import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const AVATAR_PALETTE = [
  'bg-amber-500',
  'bg-blue-500',
  'bg-pink-500',
  'bg-rose-500',
  'bg-emerald-500',
  'bg-violet-500',
] as const;

const SIZE_CLASSES = {
  sm: 'h-6 w-6 text-xs',
  md: 'h-8 w-8 text-sm',
  lg: 'h-10 w-10 text-base',
} as const;

export type AvatarSize = keyof typeof SIZE_CLASSES;

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  name: string;
  src?: string | null;
  size?: AvatarSize;
}

function initialsFor(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const second = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : '';
  return (first + second).toUpperCase();
}

// Deterministic color per name so the same person always renders the same avatar color.
function paletteColorFor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) | 0;
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}

export function Avatar({ name, src, size = 'md', className, ...props }: AvatarProps) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        className={cn('rounded-full object-cover', SIZE_CLASSES[size], className)}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        'inline-flex select-none items-center justify-center rounded-full font-medium text-white',
        paletteColorFor(name),
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {initialsFor(name)}
    </span>
  );
}

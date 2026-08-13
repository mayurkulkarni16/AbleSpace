'use client';

import { Check } from 'lucide-react';
import { ACCENT_COLORS, useTheme } from '@/components/theme/theme-provider';
import { ACCENT_LABEL, ACCENT_SWATCH_COLOR } from '@/lib/accent';
import { useMounted } from '@/hooks/use-mounted';

export function ColorSection() {
  const { accent, setAccent } = useTheme();
  const mounted = useMounted();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-lg font-semibold text-foreground">Color</h1>

      <div className="divide-y divide-border rounded-lg border border-border">
        {ACCENT_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => setAccent(color)}
            className="flex w-full items-center justify-between px-4 py-3 hover:bg-surface-hover"
          >
            <span className="flex items-center gap-2 text-sm text-foreground">
              <span
                className="h-3.5 w-3.5 rounded-sm"
                style={{ backgroundColor: ACCENT_SWATCH_COLOR[color] }}
              />
              {ACCENT_LABEL[color]}
            </span>
            {mounted && accent === color ? <Check className="h-4 w-4 text-accent" /> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

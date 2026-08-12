'use client';

import { Check, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PRIORITY_LABEL, PRIORITY_OPTIONS } from '@/lib/priority';
import type { Priority } from '@/types/shared';

export function PriorityFilterDropdown({
  priority,
  onChange,
}: {
  priority: Priority | undefined;
  onChange: (priority: Priority | undefined) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="secondary" size="sm">
          <TrendingUp className="h-3.5 w-3.5" />
          {priority ? PRIORITY_LABEL[priority] : 'Priority'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>Priority</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => onChange(undefined)} className="justify-between">
          All
          {!priority ? <Check className="h-3.5 w-3.5" /> : null}
        </DropdownMenuItem>
        {PRIORITY_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option}
            onSelect={() => onChange(option)}
            className="justify-between"
          >
            {PRIORITY_LABEL[option]}
            {priority === option ? <Check className="h-3.5 w-3.5" /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

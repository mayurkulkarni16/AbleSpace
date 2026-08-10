'use client';

import { forwardRef } from 'react';
import * as RadixPopover from '@radix-ui/react-popover';
import { DayPicker } from 'react-day-picker';
import { ChevronLeft, ChevronRight, CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './button';

export const Popover = RadixPopover.Root;
export const PopoverTrigger = RadixPopover.Trigger;

export const PopoverContent = forwardRef<HTMLDivElement, RadixPopover.PopoverContentProps>(
  ({ className, sideOffset = 6, align = 'start', ...props }, ref) => (
    <RadixPopover.Portal>
      <RadixPopover.Content
        ref={ref}
        sideOffset={sideOffset}
        align={align}
        className={cn(
          'z-50 rounded-lg border border-border bg-surface p-3 shadow-lg',
          'data-[state=open]:animate-in data-[state=closed]:animate-out',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          className,
        )}
        {...props}
      />
    </RadixPopover.Portal>
  ),
);
PopoverContent.displayName = 'PopoverContent';

const dayPickerClassNames = {
  months: 'flex flex-col',
  month: 'space-y-3',
  month_caption: 'flex items-center justify-center h-8 relative',
  caption_label: 'text-sm font-medium text-foreground',
  nav: 'flex items-center justify-between absolute inset-x-0',
  button_previous: cn(
    'h-7 w-7 inline-flex items-center justify-center rounded-md text-muted-foreground',
    'hover:bg-surface-hover hover:text-foreground disabled:opacity-30',
  ),
  button_next: cn(
    'h-7 w-7 inline-flex items-center justify-center rounded-md text-muted-foreground',
    'hover:bg-surface-hover hover:text-foreground disabled:opacity-30',
  ),
  month_grid: 'w-full border-collapse',
  weekdays: 'flex',
  weekday: 'h-8 w-8 text-xs font-medium text-muted-foreground flex items-center justify-center',
  week: 'flex w-full',
  day: 'h-8 w-8 text-center text-sm p-0 relative',
  day_button: cn(
    'h-8 w-8 rounded-md text-foreground transition-colors',
    'hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
  ),
  selected:
    '[&>button]:bg-accent [&>button]:text-accent-foreground [&>button]:hover:bg-accent-hover',
  today: '[&>button]:font-semibold [&>button]:text-accent',
  outside: '[&>button]:text-muted-foreground/50',
  disabled: '[&>button]:text-muted-foreground/30 [&>button]:pointer-events-none',
};

export interface DatePickerProps {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'Select date',
  className,
}: DatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className={cn('justify-start font-normal', !value && 'text-muted-foreground', className)}
        >
          <CalendarIcon className="h-3.5 w-3.5" />
          {value
            ? value.toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })
            : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <DayPicker
          mode="single"
          selected={value}
          onSelect={onChange}
          classNames={dayPickerClassNames}
          components={{
            Chevron: ({ orientation }) =>
              orientation === 'left' ? (
                <ChevronLeft className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              ),
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

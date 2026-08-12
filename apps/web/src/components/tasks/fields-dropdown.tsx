'use client';

import { Columns3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { FIELD_LABELS, type FieldVisibility } from '@/lib/field-visibility';

export function FieldsDropdown({
  fields,
  onChange,
}: {
  fields: FieldVisibility;
  onChange: (fields: FieldVisibility) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="secondary" size="sm">
          <Columns3 className="h-3.5 w-3.5" />
          Fields
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Fields</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {(Object.keys(FIELD_LABELS) as (keyof FieldVisibility)[]).map((field) => (
          <DropdownMenuCheckboxItem
            key={field}
            checked={fields[field]}
            onCheckedChange={(checked) => onChange({ ...fields, [field]: checked })}
            onSelect={(event) => event.preventDefault()}
          >
            {FIELD_LABELS[field]}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

'use client';

import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from './label';

interface SimpleSelectProps {
  label: string;
  placeholder: string;
  options: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
}

export function SimpleSelect({
  label,
  placeholder,
  options,
  value,
  onValueChange,
}: SimpleSelectProps) {
  return (
    <div className="space-y-1">
      <Label className="text-xs text-primary font-normal">{label}</Label>
      <Select onValueChange={onValueChange} defaultValue={value}>
        <SelectTrigger className="w-full h-auto py-1 px-2 border-0 border-b rounded-none border-primary text-foreground">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

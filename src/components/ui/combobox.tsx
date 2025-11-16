"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import type { Station } from "@/lib/types"

type ComboboxProps = {
  options: Station[]
  value?: string
  onChange: (value: string) => void
  placeholder: string
  searchPlaceholder: string
  emptyPlaceholder: string
  className?: string
}

export function Combobox({
  options,
  value,
  onChange,
  placeholder,
  searchPlaceholder,
  emptyPlaceholder,
  className,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)

  const selectedOption = options.find((option) => option.code.toLowerCase() === value?.toLowerCase());

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className={cn("relative w-full text-center", className)}>
            <div className="text-xs text-muted-foreground">{selectedOption ? placeholder : <>&nbsp;</>}</div>
            <Button
              variant="link"
              role="combobox"
              aria-expanded={open}
              className={cn("w-full justify-center p-0 h-auto text-xl font-bold text-foreground", !value && "text-muted-foreground")}
            >
              {value
                ? selectedOption?.code
                : "STN"}
              
            </Button>
            <div className="text-xs text-muted-foreground truncate">
             {selectedOption ? selectedOption.name.split('(')[0].trim() : "Station Name"}
            </div>
             <hr className="mt-1" />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyPlaceholder}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.code}
                  value={`${option.name} ${option.code} ${option.hindiName}`}
                  onSelect={() => {
                    onChange(option.code)
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value && value.toLowerCase() === option.code.toLowerCase() ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <div className="flex justify-between w-full">
                    <span>{option.name} ({option.code})</span>
                    <span className="font-devanagari text-muted-foreground">{option.hindiName}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

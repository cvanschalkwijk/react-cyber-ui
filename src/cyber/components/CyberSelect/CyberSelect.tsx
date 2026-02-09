import * as SelectPrimitive from '@radix-ui/react-select'
import { forwardRef, useCallback, useMemo, useState } from 'react'

import './CyberSelect.css'

type OptionType = Record<string, unknown> | string | number

export interface CyberSelectProps {
  /** Current selected value */
  value?: string
  /** Callback when value changes */
  onValueChange?: (value: string) => void
  /** Array of options (strings, numbers, or objects) */
  options: OptionType[]
  /** Key to use as the label when options are objects */
  optionLabel?: string
  /** Key to use as the value when options are objects */
  optionValue?: string
  /** Placeholder text */
  placeholder?: string
  /** Disable the select */
  disabled?: boolean
  /** Additional class for the trigger */
  triggerClass?: string
  /** Additional class for the root wrapper */
  className?: string
}

function getOptionLabel(option: OptionType, optionLabelKey?: string): string {
  if (typeof option === 'string' || typeof option === 'number') {
    return String(option)
  }
  if (optionLabelKey && typeof option === 'object' && option !== null) {
    return String((option as Record<string, unknown>)[optionLabelKey] ?? '')
  }
  return String(option)
}

function getOptionValue(option: OptionType, optionValueKey?: string): string {
  if (typeof option === 'string' || typeof option === 'number') {
    return String(option)
  }
  if (optionValueKey && typeof option === 'object' && option !== null) {
    return String((option as Record<string, unknown>)[optionValueKey] ?? '')
  }
  return JSON.stringify(option)
}

export const CyberSelect = forwardRef<HTMLButtonElement, CyberSelectProps>(
  (
    {
      value,
      onValueChange,
      options,
      optionLabel: optionLabelKey,
      optionValue: optionValueKey,
      placeholder = 'Select...',
      disabled = false,
      triggerClass,
    },
    ref,
  ) => {
    // Track selection internally so Radix is always uncontrolled (avoids
    // "switching from uncontrolled to controlled" warning when value starts
    // as undefined then becomes a string after first selection).
    const [internalValue, setInternalValue] = useState(value)
    const currentValue = value !== undefined ? value : internalValue

    const handleValueChange = useCallback(
      (next: string) => {
        setInternalValue(next)
        onValueChange?.(next)
      },
      [onValueChange],
    )

    const displayValue = useMemo(() => {
      if (!currentValue) return null
      const match = options.find(
        (opt) => getOptionValue(opt, optionValueKey) === String(currentValue),
      )
      if (match) return getOptionLabel(match, optionLabelKey)
      return null
    }, [currentValue, options, optionLabelKey, optionValueKey])

    const triggerClasses = [
      'cyber-select-trigger group flex items-center justify-between gap-2 w-full px-3 py-2 bg-cyber-dark border border-neon-cyan/30 text-neon-cyan font-mono text-sm transition-all focus:outline-none data-[state=open]:border-neon-cyan hover:border-neon-cyan/60',
      triggerClass,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <SelectPrimitive.Root
        defaultValue={value}
        onValueChange={handleValueChange}
        disabled={disabled}
      >
        <SelectPrimitive.Trigger ref={ref} className={triggerClasses}>
          <SelectPrimitive.Value placeholder={placeholder}>
            {displayValue ? (
              <span className="text-neon-cyan truncate text-left flex-1">{displayValue}</span>
            ) : undefined}
          </SelectPrimitive.Value>
          <SelectPrimitive.Icon className="flex-shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180">
            <svg
              className="w-4 h-4 text-neon-cyan/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>

        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            className="cyber-select-content z-[200] min-w-[var(--radix-select-trigger-width)] max-h-[300px] overflow-hidden bg-cyber-dark border border-neon-cyan/30"
            sideOffset={4}
            position="popper"
          >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neon-cyan/50" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neon-magenta/50" />

            <SelectPrimitive.Viewport className="p-1">
              {options.map((option) => {
                const optVal = getOptionValue(option, optionValueKey)
                const optLbl = getOptionLabel(option, optionLabelKey)
                return (
                  <SelectPrimitive.Item
                    key={optVal}
                    value={optVal}
                    className="cyber-select-item relative flex items-center px-3 py-2 text-sm font-mono cursor-pointer select-none transition-colors text-neon-cyan/70 data-[highlighted]:bg-neon-cyan/10 data-[highlighted]:text-neon-cyan data-[state=checked]:text-neon-green focus:outline-none"
                  >
                    <SelectPrimitive.ItemIndicator className="absolute left-1 w-4 h-4 flex items-center justify-center text-neon-green">
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </SelectPrimitive.ItemIndicator>
                    <SelectPrimitive.ItemText className="pl-5">{optLbl}</SelectPrimitive.ItemText>
                  </SelectPrimitive.Item>
                )
              })}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    )
  },
)

CyberSelect.displayName = 'CyberSelect'

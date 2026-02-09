import * as Popover from '@radix-ui/react-popover'
import { forwardRef, useCallback, useMemo, useState } from 'react'

import './CyberMultiSelect.css'

type OptionType = Record<string, unknown> | string | number

export interface CyberMultiSelectProps {
  /** Currently selected values */
  value?: string[]
  /** Callback when selection changes */
  onValueChange?: (value: string[]) => void
  /** Array of options (strings, numbers, or objects) */
  options: OptionType[]
  /** Key to use as the label when options are objects */
  optionLabel?: string
  /** Key to use as the value when options are objects */
  optionValue?: string
  /** Placeholder text when nothing selected */
  placeholder?: string
  /** Max chips to show before summarizing as "N selected" */
  maxSelectedLabels?: number
  /** Disable the select */
  disabled?: boolean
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

function getLabelForValue(
  val: string,
  options: OptionType[],
  optionLabelKey?: string,
  optionValueKey?: string,
): string {
  const option = options.find((opt) => getOptionValue(opt, optionValueKey) === val)
  return option ? getOptionLabel(option, optionLabelKey) : String(val)
}

export const CyberMultiSelect = forwardRef<HTMLButtonElement, CyberMultiSelectProps>(
  (
    {
      value = [],
      onValueChange,
      options,
      optionLabel: optionLabelKey,
      optionValue: optionValueKey,
      placeholder = 'Select...',
      maxSelectedLabels = 3,
      disabled = false,
      className,
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false)

    const selectedValues = useMemo(() => value ?? [], [value])

    const toggleValue = useCallback(
      (optVal: string) => {
        const next = selectedValues.includes(optVal)
          ? selectedValues.filter((v) => v !== optVal)
          : [...selectedValues, optVal]
        onValueChange?.(next)
      },
      [selectedValues, onValueChange],
    )

    const rootClasses = ['cyber-multiselect', className].filter(Boolean).join(' ')

    return (
      <Popover.Root open={open} onOpenChange={setOpen}>
        <div className={rootClasses}>
          <div className="cyber-multiselect-anchor">
            <Popover.Trigger asChild disabled={disabled}>
              <button
                ref={ref}
                type="button"
                className="cyber-multiselect-container w-full"
                data-focus={open ? 'true' : 'false'}
              >
                {/* Corner accents */}
                <div className="cyber-multiselect-corner cyber-multiselect-corner-tl" />
                <div className="cyber-multiselect-corner cyber-multiselect-corner-br" />

                <div className="cyber-multiselect-selected">
                  {selectedValues.length === 0 && (
                    <span className="cyber-multiselect-placeholder">{placeholder}</span>
                  )}
                  {selectedValues.length > 0 &&
                    selectedValues.length <= maxSelectedLabels &&
                    selectedValues.map((val) => (
                      <span key={val} className="cyber-multiselect-chip">
                        {getLabelForValue(val, options, optionLabelKey, optionValueKey)}
                      </span>
                    ))}
                  {selectedValues.length > maxSelectedLabels && (
                    <span className="cyber-multiselect-summary">
                      {selectedValues.length} selected
                    </span>
                  )}
                </div>

                <span className="cyber-multiselect-trigger">
                  <svg
                    className="w-4 h-4"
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
                </span>
              </button>
            </Popover.Trigger>
          </div>

          <Popover.Portal>
            <Popover.Content
              className="cyber-multiselect-content"
              sideOffset={4}
              align="start"
              style={{ minWidth: 'var(--radix-popover-trigger-width)' }}
            >
              {/* Corner accents on dropdown */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neon-cyan/50 z-10" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neon-magenta/50 z-10" />

              <div className="cyber-multiselect-viewport">
                {options.map((option) => {
                  const optVal = getOptionValue(option, optionValueKey)
                  const optLbl = getOptionLabel(option, optionLabelKey)
                  const isChecked = selectedValues.includes(optVal)

                  return (
                    <button
                      key={optVal}
                      type="button"
                      className="cyber-multiselect-item w-full text-left"
                      onClick={() => toggleValue(optVal)}
                    >
                      <span
                        className="cyber-multiselect-indicator"
                        data-checked={isChecked ? 'true' : 'false'}
                      >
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
                      </span>
                      <span className="cyber-multiselect-item-label">{optLbl}</span>
                    </button>
                  )
                })}
              </div>
            </Popover.Content>
          </Popover.Portal>
        </div>
      </Popover.Root>
    )
  },
)

CyberMultiSelect.displayName = 'CyberMultiSelect'

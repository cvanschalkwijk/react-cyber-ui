import * as Checkbox from '@radix-ui/react-checkbox'
import { type ReactNode, forwardRef, useId } from 'react'

import './CyberCheckbox.css'

export interface CyberCheckboxProps {
  /** Whether the checkbox is checked */
  checked?: boolean
  /** Called when checked state changes */
  onCheckedChange?: (checked: boolean) => void
  /** Unique id for the checkbox */
  id?: string
  /** Label text */
  label?: string
  /** Label as children (alternative to label prop) */
  children?: ReactNode
  /** Whether the checkbox is disabled */
  disabled?: boolean
  /** Additional className for the wrapper */
  className?: string
}

export const CyberCheckbox = forwardRef<HTMLButtonElement, CyberCheckboxProps>(
  ({ checked = false, onCheckedChange, id, label, children, disabled = false, className }, ref) => {
    const generatedId = useId()
    const checkboxId = id ?? `cyber-checkbox-${generatedId}`

    const wrapperClasses = ['inline-flex items-center gap-2', className].filter(Boolean).join(' ')

    const labelClasses = [
      'text-sm text-zinc-300 cursor-pointer select-none',
      disabled && 'opacity-50 cursor-not-allowed',
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div className={wrapperClasses}>
        <Checkbox.Root
          ref={ref}
          id={checkboxId}
          checked={checked}
          onCheckedChange={(val) => onCheckedChange?.(val === true)}
          disabled={disabled}
          className="cyber-checkbox flex items-center justify-center w-4 h-4 bg-cyber-dark border border-neon-cyan/30 transition-all cursor-pointer focus:outline-none data-[state=checked]:border-neon-cyan data-[state=checked]:bg-neon-cyan/20 hover:border-neon-cyan/60 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Checkbox.Indicator className="flex items-center justify-center text-neon-cyan">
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
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </Checkbox.Indicator>
        </Checkbox.Root>

        {label && (
          <label htmlFor={checkboxId} className={labelClasses}>
            {label}
          </label>
        )}

        {!label && children && (
          <label htmlFor={checkboxId} className={labelClasses}>
            {children}
          </label>
        )}
      </div>
    )
  },
)

CyberCheckbox.displayName = 'CyberCheckbox'

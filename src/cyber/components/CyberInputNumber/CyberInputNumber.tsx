import {
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'

import './CyberInputNumber.css'

export interface CyberInputNumberProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'value' | 'defaultValue' | 'onChange' | 'type' | 'min' | 'max' | 'step'
  > {
  /** Current numeric value */
  value?: number | null
  /** Minimum allowed value */
  min?: number
  /** Maximum allowed value */
  max?: number
  /** Step for increment/decrement */
  step?: number
  /** Minimum fraction digits for display formatting */
  minFractionDigits?: number
  /** Maximum fraction digits for display formatting */
  maxFractionDigits?: number
  /** Formatting mode */
  mode?: 'decimal' | 'currency'
  /** Called when value changes */
  onChange?: (value: number | null) => void
}

export interface CyberInputNumberRef {
  focus: () => void
  blur: () => void
  select: () => void
}

function formatNumber(
  num: number | null | undefined,
  minFractionDigits: number,
  maxFractionDigits: number,
): string {
  if (num === null || num === undefined || Number.isNaN(num)) return ''
  return num.toLocaleString('en-US', {
    minimumFractionDigits: minFractionDigits,
    maximumFractionDigits: maxFractionDigits,
    useGrouping: false,
  })
}

function parseInput(value: string): number | null {
  if (!value || value.trim() === '') return null
  const cleaned = value.replace(/[^0-9.-]/g, '')
  const parsed = Number.parseFloat(cleaned)
  if (Number.isNaN(parsed)) return null
  return parsed
}

export const CyberInputNumber = forwardRef<CyberInputNumberRef, CyberInputNumberProps>(
  (
    {
      value = null,
      min,
      max,
      step = 1,
      minFractionDigits = 0,
      maxFractionDigits = 10,
      mode: _mode = 'decimal',
      placeholder = '',
      disabled = false,
      className,
      onChange,
      onFocus,
      onBlur,
      onKeyDown,
      ...rest
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const [isFocused, setIsFocused] = useState(false)
    const [inputValue, setInputValue] = useState('')

    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      select: () => inputRef.current?.select(),
    }))

    const clampValue = useCallback(
      (val: number | null): number | null => {
        if (val === null) return null
        let clamped = val
        if (min !== undefined && clamped < min) clamped = min
        if (max !== undefined && clamped > max) clamped = max
        return clamped
      },
      [min, max],
    )

    // Sync display value when external value changes and not focused
    useEffect(() => {
      if (!isFocused) {
        setInputValue(formatNumber(value, minFractionDigits, maxFractionDigits))
      }
    }, [value, isFocused, minFractionDigits, maxFractionDigits])

    const displayValue = isFocused
      ? inputValue
      : formatNumber(value, minFractionDigits, maxFractionDigits)

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value
      setInputValue(raw)
      const parsed = parseInput(raw)
      const clamped = clampValue(parsed)
      onChange?.(clamped)
    }

    const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
      setIsFocused(true)
      setInputValue(value !== null && value !== undefined ? String(value) : '')
      onFocus?.(e)
    }

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
      setIsFocused(false)
      const parsed = parseInput(inputValue)
      const clamped = clampValue(parsed)
      onChange?.(clamped)
      setInputValue(formatNumber(clamped, minFractionDigits, maxFractionDigits))
      onBlur?.(e)
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        const current = value ?? 0
        const newVal = clampValue(current + step)
        onChange?.(newVal)
        setInputValue(formatNumber(newVal, minFractionDigits, maxFractionDigits))
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        const current = value ?? 0
        const newVal = clampValue(current - step)
        onChange?.(newVal)
        setInputValue(formatNumber(newVal, minFractionDigits, maxFractionDigits))
      } else if (e.key === 'Enter') {
        handleBlur(e as unknown as FocusEvent<HTMLInputElement>)
      }
      onKeyDown?.(e)
    }

    const wrapperClasses = ['cyber-input-number-wrapper', disabled && 'is-disabled', className]
      .filter(Boolean)
      .join(' ')

    return (
      <div className={wrapperClasses}>
        <div className="cyber-input-number-container">
          {/* Corner accents */}
          <div className="corner-accent corner-tl" />
          <div className="corner-accent corner-br" />

          <input
            ref={inputRef}
            type="text"
            inputMode="decimal"
            value={displayValue}
            placeholder={placeholder}
            disabled={disabled}
            className="cyber-input-number-field"
            onChange={handleInput}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            {...rest}
          />
        </div>
      </div>
    )
  },
)

CyberInputNumber.displayName = 'CyberInputNumber'

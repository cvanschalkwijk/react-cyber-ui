import { type HTMLAttributes, forwardRef, useCallback, useEffect, useRef, useState } from 'react'
import { type DateRange, DayPicker } from 'react-day-picker'

import './CyberDatePicker.css'

export interface CyberDateRange {
  start: Date | null
  end: Date | null
}

export interface CyberDatePreset {
  label: string
  getValue: () => CyberDateRange
}

export interface CyberDatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Selection mode */
  mode?: 'single' | 'range'
  /** Selected date (single mode) */
  value?: Date | null
  /** Callback when date changes (single mode) */
  onChange?: (date: Date | null) => void
  /** Selected date range (range mode) */
  rangeValue?: CyberDateRange | null
  /** Callback when range changes */
  onRangeChange?: (range: CyberDateRange | null) => void
  /** Placeholder text */
  placeholder?: string
  /** Disabled state */
  disabled?: boolean
  /** Minimum selectable date */
  minDate?: Date
  /** Maximum selectable date */
  maxDate?: Date
  /** Number of months to display in range mode */
  numberOfMonths?: 1 | 2
  /** Show preset buttons in range mode */
  showPresets?: boolean
  /** Custom presets for range mode */
  presets?: CyberDatePreset[]
}

const defaultPresets: CyberDatePreset[] = [
  {
    label: 'Today',
    getValue: () => {
      const d = new Date()
      d.setHours(0, 0, 0, 0)
      return { start: d, end: new Date(d) }
    },
  },
  {
    label: 'Yesterday',
    getValue: () => {
      const d = new Date()
      d.setDate(d.getDate() - 1)
      d.setHours(0, 0, 0, 0)
      return { start: d, end: new Date(d) }
    },
  },
  {
    label: 'Last 7 days',
    getValue: () => {
      const end = new Date()
      end.setHours(0, 0, 0, 0)
      const start = new Date(end)
      start.setDate(start.getDate() - 6)
      return { start, end }
    },
  },
  {
    label: 'Last 30 days',
    getValue: () => {
      const end = new Date()
      end.setHours(0, 0, 0, 0)
      const start = new Date(end)
      start.setDate(start.getDate() - 29)
      return { start, end }
    },
  },
  {
    label: 'Last 90 days',
    getValue: () => {
      const end = new Date()
      end.setHours(0, 0, 0, 0)
      const start = new Date(end)
      start.setDate(start.getDate() - 89)
      return { start, end }
    },
  },
  {
    label: 'This month',
    getValue: () => {
      const end = new Date()
      end.setHours(0, 0, 0, 0)
      const start = new Date(end.getFullYear(), end.getMonth(), 1)
      return { start, end }
    },
  },
  {
    label: 'Last month',
    getValue: () => {
      const now = new Date()
      const start = new Date(now.getFullYear(), now.getMonth() - 1, 1)
      const end = new Date(now.getFullYear(), now.getMonth(), 0)
      return { start, end }
    },
  },
  {
    label: 'This year',
    getValue: () => {
      const end = new Date()
      end.setHours(0, 0, 0, 0)
      const start = new Date(end.getFullYear(), 0, 1)
      return { start, end }
    },
  },
]

const CalendarIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
)

const ChevronLeft = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const ChevronRight = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

function formatDate(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const y = date.getFullYear()
  return `${m}/${d}/${y}`
}

export const CyberDatePicker = forwardRef<HTMLDivElement, CyberDatePickerProps>(
  (
    {
      mode = 'single',
      value = null,
      onChange,
      rangeValue = null,
      onRangeChange,
      placeholder = 'Select date',
      disabled = false,
      minDate,
      maxDate,
      numberOfMonths: numberOfMonthsProp,
      showPresets: showPresetsProp,
      presets: presetsProp,
      className,
      ...rest
    },
    ref,
  ) => {
    const [isOpen, setIsOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)
    const popoverRef = useRef<HTMLDivElement>(null)

    const numberOfMonths = numberOfMonthsProp ?? (mode === 'range' ? 2 : 1)
    const showPresets = showPresetsProp ?? mode === 'range'
    const effectivePresets = presetsProp ?? defaultPresets

    // Close on outside click
    useEffect(() => {
      if (!isOpen) return

      const handleClickOutside = (e: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node) &&
          popoverRef.current &&
          !popoverRef.current.contains(e.target as Node)
        ) {
          setIsOpen(false)
        }
      }

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setIsOpen(false)
      }

      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
        document.removeEventListener('keydown', handleEscape)
      }
    }, [isOpen])

    const handleSingleSelect = useCallback(
      (date: Date | undefined) => {
        onChange?.(date ?? null)
        if (date) setIsOpen(false)
      },
      [onChange],
    )

    const handleRangeSelect = useCallback(
      (range: DateRange | undefined) => {
        if (!range) {
          onRangeChange?.(null)
          return
        }
        onRangeChange?.({
          start: range.from ?? null,
          end: range.to ?? null,
        })
        // Close when both dates are selected
        if (range.from && range.to) {
          setIsOpen(false)
        }
      },
      [onRangeChange],
    )

    const applyPreset = useCallback(
      (preset: CyberDatePreset) => {
        const range = preset.getValue()
        onRangeChange?.(range)
        setIsOpen(false)
      },
      [onRangeChange],
    )

    // Display text
    const displayText = (() => {
      if (mode === 'single') {
        return value ? formatDate(value) : placeholder
      }
      if (rangeValue?.start && rangeValue?.end) {
        return `${formatDate(rangeValue.start)} – ${formatDate(rangeValue.end)}`
      }
      if (rangeValue?.start) {
        return `${formatDate(rangeValue.start)} – ...`
      }
      return placeholder
    })()

    const hasValue = mode === 'single' ? !!value : !!(rangeValue?.start || rangeValue?.end)

    // Merge refs
    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        ;(containerRef as React.MutableRefObject<HTMLDivElement | null>).current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
      },
      [ref],
    )

    const wrapperClasses = ['cyber-datepicker', className].filter(Boolean).join(' ')

    // DayPicker range selection value
    const rangeSelected: DateRange | undefined =
      rangeValue?.start || rangeValue?.end
        ? { from: rangeValue?.start ?? undefined, to: rangeValue?.end ?? undefined }
        : undefined

    return (
      <div ref={setRefs} className={wrapperClasses} {...rest}>
        {/* Trigger field */}
        <button
          type="button"
          className={`cyber-datepicker-field ${isOpen ? 'is-open' : ''} ${disabled ? 'is-disabled' : ''}`}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
        >
          {/* Corner accents */}
          <div className="corner-accent corner-tl" />
          <div className="corner-accent corner-br" />

          <span className={`cyber-datepicker-text ${hasValue ? 'has-value' : ''}`}>
            {displayText}
          </span>

          <span className="cyber-datepicker-icon">
            <CalendarIcon />
          </span>
        </button>

        {/* Popover */}
        {isOpen && (
          <div
            ref={popoverRef}
            className={`cyber-datepicker-popover ${mode === 'range' ? 'cyber-datepicker-range-popover' : ''}`}
          >
            {/* Corner accents on popover */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neon-cyan/50 z-10" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neon-magenta/50 z-10" />

            <div className="flex">
              {/* Presets panel */}
              {showPresets && mode === 'range' && (
                <div className="cyber-datepicker-presets">
                  {effectivePresets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className="cyber-datepicker-preset-btn"
                      onClick={() => applyPreset(preset)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Calendar */}
              <div className="cyber-datepicker-calendar">
                {mode === 'single' ? (
                  <DayPicker
                    mode="single"
                    selected={value ?? undefined}
                    onSelect={handleSingleSelect}
                    numberOfMonths={1}
                    disabled={
                      minDate || maxDate
                        ? [
                            ...(minDate ? [{ before: minDate }] : []),
                            ...(maxDate ? [{ after: maxDate }] : []),
                          ]
                        : undefined
                    }
                    classNames={{
                      root: 'cyber-rdp',
                      months: 'cyber-rdp-months',
                      month: 'cyber-rdp-month',
                      month_caption: 'cyber-rdp-caption',
                      nav: 'cyber-rdp-nav',
                      button_previous: 'cyber-rdp-nav-btn',
                      button_next: 'cyber-rdp-nav-btn',
                      weekdays: 'cyber-rdp-weekdays',
                      weekday: 'cyber-rdp-weekday',
                      weeks: 'cyber-rdp-weeks',
                      week: 'cyber-rdp-week',
                      day: 'cyber-rdp-day',
                      day_button: 'cyber-rdp-day-btn',
                      selected: 'cyber-rdp-selected',
                      today: 'cyber-rdp-today',
                      outside: 'cyber-rdp-outside',
                      disabled: 'cyber-rdp-disabled',
                      chevron: 'cyber-rdp-chevron',
                    }}
                    components={{
                      Chevron: ({ orientation }) =>
                        orientation === 'left' ? <ChevronLeft /> : <ChevronRight />,
                    }}
                  />
                ) : (
                  <DayPicker
                    mode="range"
                    selected={rangeSelected}
                    onSelect={handleRangeSelect}
                    numberOfMonths={numberOfMonths}
                    disabled={
                      minDate || maxDate
                        ? [
                            ...(minDate ? [{ before: minDate }] : []),
                            ...(maxDate ? [{ after: maxDate }] : []),
                          ]
                        : undefined
                    }
                    classNames={{
                      root: 'cyber-rdp',
                      months: 'cyber-rdp-months',
                      month: 'cyber-rdp-month',
                      month_caption: 'cyber-rdp-caption',
                      nav: 'cyber-rdp-nav',
                      button_previous: 'cyber-rdp-nav-btn',
                      button_next: 'cyber-rdp-nav-btn',
                      weekdays: 'cyber-rdp-weekdays',
                      weekday: 'cyber-rdp-weekday',
                      weeks: 'cyber-rdp-weeks',
                      week: 'cyber-rdp-week',
                      day: 'cyber-rdp-day',
                      day_button: 'cyber-rdp-day-btn',
                      selected: 'cyber-rdp-selected',
                      today: 'cyber-rdp-today',
                      outside: 'cyber-rdp-outside',
                      disabled: 'cyber-rdp-disabled',
                      range_start: 'cyber-rdp-range-start',
                      range_end: 'cyber-rdp-range-end',
                      range_middle: 'cyber-rdp-range-middle',
                      chevron: 'cyber-rdp-chevron',
                    }}
                    components={{
                      Chevron: ({ orientation }) =>
                        orientation === 'left' ? <ChevronLeft /> : <ChevronRight />,
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    )
  },
)

CyberDatePicker.displayName = 'CyberDatePicker'

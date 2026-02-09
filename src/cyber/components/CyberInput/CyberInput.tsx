import {
  type FocusEvent,
  type InputHTMLAttributes,
  type ReactNode,
  forwardRef,
  useCallback,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'

import './CyberInput.css'

type CyberInputVariant = 'cyan' | 'magenta' | 'green' | 'amber'

export interface CyberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  /** Label displayed above the input */
  label?: string
  /** Color variant */
  variant?: CyberInputVariant
  /** Show glow cursor effect */
  showGlowCursor?: boolean
  /** Enable glitch effect on typing */
  glitchOnType?: boolean
  /** Only show border when focused */
  borderOnFocusOnly?: boolean
  /** Reserve space for suffix even when empty */
  reserveSuffixSpace?: boolean
  /** Prefix element */
  prefix?: ReactNode
  /** Suffix element */
  suffix?: ReactNode
}

export interface CyberInputRef {
  focus: () => void
  blur: () => void
  select: () => void
}

const variantBorders: Record<CyberInputVariant, string> = {
  cyan: 'border-neon-cyan/30 hover:border-neon-cyan/50',
  magenta: 'border-neon-magenta/30 hover:border-neon-magenta/50',
  green: 'border-neon-green/30 hover:border-neon-green/50',
  amber: 'border-neon-amber/30 hover:border-neon-amber/50',
}

const focusBorders: Record<CyberInputVariant, string> = {
  cyan: 'focus-within:border-neon-cyan',
  magenta: 'focus-within:border-neon-magenta',
  green: 'focus-within:border-neon-green',
  amber: 'focus-within:border-neon-amber',
}

const labelColors: Record<CyberInputVariant, string> = {
  cyan: 'text-neon-cyan/60 group-focus-within:text-neon-cyan',
  magenta: 'text-neon-magenta/60 group-focus-within:text-neon-magenta',
  green: 'text-neon-green/60 group-focus-within:text-neon-green',
  amber: 'text-neon-amber/60 group-focus-within:text-neon-amber',
}

const inputColors: Record<CyberInputVariant, string> = {
  cyan: 'text-neon-cyan caret-neon-cyan placeholder-neon-cyan/30',
  magenta: 'text-neon-magenta caret-neon-magenta placeholder-neon-magenta/30',
  green: 'text-neon-green caret-neon-green placeholder-neon-green/30',
  amber: 'text-neon-amber caret-neon-amber placeholder-neon-amber/30',
}

export const CyberInput = forwardRef<CyberInputRef, CyberInputProps>(
  (
    {
      label,
      variant = 'cyan',
      showGlowCursor = true,
      glitchOnType = true,
      borderOnFocusOnly = false,
      reserveSuffixSpace = false,
      prefix,
      suffix,
      disabled = false,
      className,
      onFocus,
      onBlur,
      onInput,
      onKeyDown,
      ...rest
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const [isFocused, setIsFocused] = useState(false)
    const [isGlitching, setIsGlitching] = useState(false)
    const glitchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
    const generatedId = useId()
    const inputId = rest.id ?? `cyber-input-${generatedId}`

    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      select: () => inputRef.current?.select(),
    }))

    const triggerGlitch = useCallback(() => {
      if (!glitchOnType || isGlitching) return
      setIsGlitching(true)
      if (glitchTimeout.current) clearTimeout(glitchTimeout.current)
      glitchTimeout.current = setTimeout(() => {
        setIsGlitching(false)
      }, 200)
    }, [glitchOnType, isGlitching])

    const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
      setIsFocused(true)
      onFocus?.(e)
    }

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
      setIsFocused(false)
      onBlur?.(e)
    }

    const handleInput = (e: React.InputEvent<HTMLInputElement>) => {
      triggerGlitch()
      onInput?.(e)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (glitchOnType) triggerGlitch()
      onKeyDown?.(e)
    }

    const wrapperClasses = [
      'cyber-input-wrapper group',
      isFocused && 'is-focused',
      disabled && 'is-disabled',
      `variant-${variant}`,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    const containerClasses = [
      'cyber-input-container',
      borderOnFocusOnly ? 'border-transparent' : variantBorders[variant],
      focusBorders[variant],
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div className={wrapperClasses}>
        {label && (
          <label
            htmlFor={inputId}
            className={`cyber-input-label ${labelColors[variant]}`}
            data-text={label.toUpperCase()}
          >
            {label}
          </label>
        )}

        <div className={containerClasses}>
          {/* Corner accents */}
          <div
            className={`corner-accent corner-tl ${borderOnFocusOnly ? 'hide-until-focus' : ''}`}
          />
          <div
            className={`corner-accent corner-br ${borderOnFocusOnly ? 'hide-until-focus' : ''}`}
          />

          {/* Prefix */}
          {prefix && <div className="cyber-input-prefix">{prefix}</div>}

          {/* Input */}
          <input
            id={inputId}
            ref={inputRef}
            disabled={disabled}
            className={`cyber-input-field ${inputColors[variant]} ${isGlitching ? 'has-glitch' : ''}`}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            {...rest}
          />

          {/* Glitch overlay */}
          {isGlitching && <div className="glitch-overlay" />}

          {/* Suffix */}
          {(suffix || reserveSuffixSpace) && (
            <div className={`cyber-input-suffix ${reserveSuffixSpace ? 'reserve-space' : ''}`}>
              {suffix}
            </div>
          )}
        </div>

        {/* Scanline effect when focused */}
        {isFocused && <div className="scan-line" />}
      </div>
    )
  },
)

CyberInput.displayName = 'CyberInput'

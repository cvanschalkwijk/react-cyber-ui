import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from 'react'

import type { ButtonVariant } from '../../tokens/colors'

type CyberButtonSize = 'sm' | 'md'

export interface CyberButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Button label text */
  text?: string
  /** Button label as children (alternative to text) */
  children?: ReactNode
  /** Text shown while loading */
  loadingText?: string
  /** Show loading spinner */
  loading?: boolean
  /** Color variant */
  variant?: ButtonVariant
  /** Button size */
  size?: CyberButtonSize
  /** Optional icon slot (shown before text when not loading) */
  icon?: ReactNode
}

const variantClassMap: Record<ButtonVariant, string> = {
  cyan: '',
  amber: 'glitch-btn-amber',
  magenta: 'glitch-btn-magenta',
  green: 'glitch-btn-green',
  red: 'glitch-btn-red',
  ghost: 'glitch-btn-ghost',
}

const sizeClassMap: Record<CyberButtonSize, string> = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-4 py-2 text-xs',
}

const LoadingSpinner = () => (
  <svg
    className="w-4 h-4 animate-spin relative z-10"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
)

export const CyberButton = forwardRef<HTMLButtonElement, CyberButtonProps>(
  (
    {
      text,
      children,
      loadingText,
      loading = false,
      disabled = false,
      variant = 'cyan',
      size = 'sm',
      icon,
      className,
      onClick,
      ...rest
    },
    ref,
  ) => {
    const label = text ?? (typeof children === 'string' ? children : '')
    const displayText = loading ? (loadingText ?? label) : label
    const dataText = displayText.toUpperCase()

    const classes = [
      'glitch-btn flex items-center gap-2',
      variantClassMap[variant],
      sizeClassMap[size],
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <button
        ref={ref}
        type="button"
        disabled={loading || disabled}
        className={classes}
        data-text={dataText}
        onClick={onClick}
        {...rest}
      >
        {loading ? <LoadingSpinner /> : (icon ?? null)}
        <span className="btn-text">{displayText}</span>
      </button>
    )
  },
)

CyberButton.displayName = 'CyberButton'

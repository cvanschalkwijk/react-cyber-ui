import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from 'react'

import type { ButtonVariant, Size } from '../../tokens/colors'

/** CyberIconButton does not support 'red' variant */
type IconButtonVariant = Exclude<ButtonVariant, 'red'>

export interface CyberIconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Icon element (React node) */
  children: ReactNode
  /** Whether the button is in active/selected state */
  active?: boolean
  /** Color variant */
  variant?: IconButtonVariant
  /** Button size */
  size?: Size
  /** Show loading spinner */
  loading?: boolean
  /** Optional text label displayed next to the icon */
  label?: string
}

const variantClassMap: Record<IconButtonVariant, string> = {
  cyan: '',
  magenta: 'cyber-icon-btn-glitch-magenta',
  amber: 'cyber-icon-btn-glitch-amber',
  green: 'cyber-icon-btn-glitch-green',
  ghost: 'cyber-icon-btn-glitch-ghost',
}

const activeClassMap: Record<IconButtonVariant, string> = {
  cyan: 'cyber-icon-btn-glitch-active',
  magenta: 'cyber-icon-btn-glitch-active-magenta',
  amber: 'cyber-icon-btn-glitch-active-amber',
  green: 'cyber-icon-btn-glitch-active-green',
  ghost: 'cyber-icon-btn-glitch-active-ghost',
}

const sizeClassMap: Record<Size, string> = {
  xs: 'cyber-icon-btn-xs',
  sm: 'cyber-icon-btn-sm',
  md: 'cyber-icon-btn-md',
  lg: 'cyber-icon-btn-lg',
  xl: 'cyber-icon-btn-xl',
}

const LoadingSpinner = () => (
  <svg className="animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
)

export const CyberIconButton = forwardRef<HTMLButtonElement, CyberIconButtonProps>(
  (
    {
      children,
      active = false,
      variant = 'cyan',
      size = 'sm',
      disabled = false,
      loading = false,
      label,
      className,
      onClick,
      ...rest
    },
    ref,
  ) => {
    const showGlitchLayers = !loading && !disabled

    const classes = [
      'cyber-icon-btn-glitch',
      variantClassMap[variant],
      sizeClassMap[size],
      active ? activeClassMap[variant] : undefined,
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
        onClick={onClick}
        {...rest}
      >
        {/* Main visible icon */}
        <span className="icon-main">{loading ? <LoadingSpinner /> : children}</span>

        {/* Glitch layer 1 (magenta offset) */}
        {showGlitchLayers && (
          <span className="icon-glitch icon-glitch-1" aria-hidden="true">
            {children}
          </span>
        )}

        {/* Glitch layer 2 (black base) */}
        {showGlitchLayers && (
          <span className="icon-glitch icon-glitch-2" aria-hidden="true">
            {children}
          </span>
        )}

        {/* Optional label */}
        {label && <span className="btn-label">{label}</span>}
      </button>
    )
  },
)

CyberIconButton.displayName = 'CyberIconButton'

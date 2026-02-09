import {
  type HTMLAttributes,
  type JSX,
  type ReactNode,
  forwardRef,
  useCallback,
  useState,
} from 'react'

type CyberMessageSeverity = 'error' | 'warn' | 'info' | 'success'

export interface CyberMessageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Severity level */
  severity?: CyberMessageSeverity
  /** Show close button */
  closable?: boolean
  /** Show severity icon */
  icon?: boolean
  /** Message content */
  children?: ReactNode
  /** Called when the close button is clicked */
  onClose?: () => void
}

const severityClassMap: Record<CyberMessageSeverity, string> = {
  error: 'bg-neon-red/10 border-neon-red/50 text-neon-red',
  warn: 'bg-neon-amber/10 border-neon-amber/50 text-neon-amber',
  info: 'bg-neon-cyan/10 border-neon-cyan/50 text-neon-cyan',
  success: 'bg-neon-green/10 border-neon-green/50 text-neon-green',
}

const prefixMap: Record<CyberMessageSeverity, string> = {
  error: '[ERROR]',
  warn: '[WARN]',
  info: '[INFO]',
  success: '[OK]',
}

const cornerClassMap: Record<CyberMessageSeverity, string> = {
  error: 'border-neon-red/70',
  warn: 'border-neon-amber/70',
  info: 'border-neon-cyan/70',
  success: 'border-neon-green/70',
}

const iconColorMap: Record<CyberMessageSeverity, string> = {
  error: 'text-neon-red',
  warn: 'text-neon-amber',
  info: 'text-neon-cyan',
  success: 'text-neon-green',
}

const closeButtonClassMap: Record<CyberMessageSeverity, string> = {
  error: 'text-neon-red/60 hover:text-neon-red',
  warn: 'text-neon-amber/60 hover:text-neon-amber',
  info: 'text-neon-cyan/60 hover:text-neon-cyan',
  success: 'text-neon-green/60 hover:text-neon-green',
}

const ErrorIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const WarnIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
    />
  </svg>
)

const SuccessIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const InfoIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const iconMap: Record<CyberMessageSeverity, () => JSX.Element> = {
  error: ErrorIcon,
  warn: WarnIcon,
  success: SuccessIcon,
  info: InfoIcon,
}

export const CyberMessage = forwardRef<HTMLDivElement, CyberMessageProps>(
  (
    {
      severity = 'info',
      closable = false,
      icon: showIcon = true,
      children,
      className,
      onClose,
      ...rest
    },
    ref,
  ) => {
    const [visible, setVisible] = useState(true)

    const handleClose = useCallback(() => {
      setVisible(false)
      onClose?.()
    }, [onClose])

    if (!visible) return null

    const Icon = iconMap[severity]

    const classes = [
      'cyber-message relative font-mono text-sm border',
      severityClassMap[severity],
      closable ? 'pr-10' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div ref={ref} className={classes} {...rest}>
        {/* Corner accents */}
        <div
          className={`absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 ${cornerClassMap[severity]}`}
        />
        <div
          className={`absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 ${cornerClassMap[severity]}`}
        />

        {/* Content wrapper */}
        <div className="flex items-start gap-3 p-3">
          {/* Icon */}
          {showIcon && (
            <span className={`shrink-0 mt-0.5 ${iconColorMap[severity]}`}>
              <Icon />
            </span>
          )}

          {/* Terminal prefix and content */}
          <div className="flex-1 min-w-0">
            <span className={`font-bold tracking-wider mr-2 ${iconColorMap[severity]}`}>
              {prefixMap[severity]}
            </span>
            <span className="text-inherit">{children}</span>
          </div>
        </div>

        {/* Close button */}
        {closable && (
          <button
            type="button"
            onClick={handleClose}
            className={`absolute top-2 right-2 p-1 transition-colors ${closeButtonClassMap[severity]}`}
          >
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
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}

        {/* Scanline effect for error messages */}
        {severity === 'error' && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <div className="absolute inset-0 bg-scanlines" />
          </div>
        )}
      </div>
    )
  },
)

CyberMessage.displayName = 'CyberMessage'

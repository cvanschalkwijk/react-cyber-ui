import { type HTMLAttributes, type ReactNode, forwardRef } from 'react'

import './CyberTag.css'

export type TagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary'

export interface CyberTagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Color severity */
  severity?: TagSeverity
  /** Icon element rendered before children */
  icon?: ReactNode
  /** Fully rounded corners */
  rounded?: boolean
}

const severityClassMap: Record<TagSeverity, string> = {
  success: 'cyber-tag-success',
  info: 'cyber-tag-info',
  warn: 'cyber-tag-warn',
  danger: 'cyber-tag-danger',
  secondary: 'cyber-tag-secondary',
}

export const CyberTag = forwardRef<HTMLSpanElement, CyberTagProps>(
  ({ severity = 'info', icon, rounded = false, className, children, ...rest }, ref) => {
    const classes = [
      'cyber-tag',
      severityClassMap[severity],
      rounded && 'cyber-tag-rounded',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <span ref={ref} className={classes} {...rest}>
        {icon && <span className="cyber-tag-icon">{icon}</span>}
        {children}
      </span>
    )
  },
)

CyberTag.displayName = 'CyberTag'

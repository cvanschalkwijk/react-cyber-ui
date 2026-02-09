import { type ButtonHTMLAttributes, forwardRef } from 'react'

import './CyberToggle.css'

export interface CyberToggleProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Button label text */
  text: string
  /** Whether the toggle is active */
  active: boolean
}

export const CyberToggle = forwardRef<HTMLButtonElement, CyberToggleProps>(
  ({ text, active, className, onClick, ...rest }, ref) => {
    const classes = ['cyber-toggle', active && 'cyber-toggle-active', className]
      .filter(Boolean)
      .join(' ')

    return (
      <button
        ref={ref}
        type="button"
        className={classes}
        data-text={text.toUpperCase()}
        onClick={onClick}
        {...rest}
      >
        {text}
      </button>
    )
  },
)

CyberToggle.displayName = 'CyberToggle'

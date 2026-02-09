import { type HTMLAttributes, forwardRef } from 'react'

import './CyberLoader.css'

export interface CyberLoaderProps extends HTMLAttributes<HTMLSpanElement> {}

export const CyberLoader = forwardRef<HTMLSpanElement, CyberLoaderProps>(
  ({ className, ...rest }, ref) => {
    const classes = ['cyber-loader inline-flex items-center gap-1 font-mono text-[10px]', className]
      .filter(Boolean)
      .join(' ')

    return (
      <span ref={ref} className={classes} {...rest}>
        <span className="cyber-loader-bracket text-neon-cyan/50">[</span>
        <span className="cyber-loader-dots">
          <span className="cyber-loader-dot" style={{ animationDelay: '0ms' }}>
            &#9642;
          </span>
          <span className="cyber-loader-dot" style={{ animationDelay: '150ms' }}>
            &#9642;
          </span>
          <span className="cyber-loader-dot" style={{ animationDelay: '300ms' }}>
            &#9642;
          </span>
        </span>
        <span className="cyber-loader-bracket text-neon-cyan/50">]</span>
      </span>
    )
  },
)

CyberLoader.displayName = 'CyberLoader'

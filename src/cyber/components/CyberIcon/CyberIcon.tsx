import { forwardRef, useEffect, useState } from 'react'

type CyberIconSize = 'sm' | 'md' | 'lg' | 'xl'

export interface CyberIconProps {
  src: string
  size?: CyberIconSize
  className?: string
  alt?: string
}

const sizeClassMap: Record<CyberIconSize, string> = {
  sm: 'w-4 h-4 rounded-sm',
  md: 'w-6 h-6 rounded',
  lg: 'w-8 h-8 rounded',
  xl: 'w-10 h-10 rounded-md',
}

export const CyberIcon = forwardRef<HTMLImageElement, CyberIconProps>(
  ({ src, size = 'sm', className, alt = '' }, ref) => {
    const [failed, setFailed] = useState(false)

    // Reset failed state when src changes
    // biome-ignore lint/correctness/useExhaustiveDependencies: intentional reset on src change
    useEffect(() => {
      setFailed(false)
    }, [src])

    const sizeClass = sizeClassMap[size]

    if (failed) {
      return (
        <svg
          viewBox="0 0 24 24"
          role="img"
          aria-label={alt || 'icon'}
          className={`${sizeClass} text-neon-cyan/40 ${className ?? ''}`}
        >
          <rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" opacity="0.2" />
          {/* Candlestick */}
          <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="1" />
          <rect x="9" y="8" width="6" height="8" rx="1" fill="currentColor" opacity="0.6" />
        </svg>
      )
    }

    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        className={`${sizeClass} ${className ?? ''}`}
        onError={() => setFailed(true)}
      />
    )
  },
)

CyberIcon.displayName = 'CyberIcon'

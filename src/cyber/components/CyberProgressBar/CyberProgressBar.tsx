import { type HTMLAttributes, forwardRef, useCallback, useEffect, useRef, useState } from 'react'

import './CyberProgressBar.css'

type CyberProgressVariant = 'cyan' | 'magenta' | 'green' | 'amber' | 'red' | 'gradient'
type CyberProgressSize = 'xs' | 'sm' | 'md' | 'lg'
type CyberProgressMode = 'determinate' | 'indeterminate'
type CyberProgressFormat = 'percent' | 'value' | 'fraction'

export interface CyberProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Current progress value (required for determinate mode) */
  value?: number
  /** Maximum value */
  max?: number
  /** Number of segments to display */
  segments?: number
  /** Color variant */
  variant?: CyberProgressVariant
  /** Size variant */
  size?: CyberProgressSize
  /** Show progress label */
  showLabel?: boolean
  /** Label text */
  label?: string
  /** Enable glow effect on filled segments */
  glow?: boolean
  /** Format for displaying value */
  format?: CyberProgressFormat
  /** Use vertical tics instead of horizontal rounded segments */
  vertical?: boolean
  /** Mode: determinate shows progress, indeterminate shows loading animation */
  mode?: CyberProgressMode
}

const activeClassMap: Record<CyberProgressVariant, string> = {
  cyan: 'bg-neon-cyan',
  magenta: 'bg-neon-magenta',
  green: 'bg-neon-green',
  amber: 'bg-neon-amber',
  red: 'bg-neon-red',
  gradient: 'cyber-progress-segment--gradient',
}

const glowClassMap: Record<CyberProgressVariant, string> = {
  cyan: 'shadow-[0_0_6px_rgba(0,255,255,0.6)]',
  magenta: 'shadow-[0_0_6px_rgba(255,0,255,0.6)]',
  green: 'shadow-[0_0_6px_rgba(0,255,0,0.6)]',
  amber: 'shadow-[0_0_6px_rgba(255,191,0,0.6)]',
  red: 'shadow-[0_0_6px_rgba(255,0,64,0.6)]',
  gradient: 'shadow-[0_0_6px_rgba(0,255,255,0.4)]',
}

const labelColorClassMap: Record<CyberProgressVariant, string> = {
  cyan: 'text-neon-cyan',
  magenta: 'text-neon-magenta',
  green: 'text-neon-green',
  amber: 'text-neon-amber',
  red: 'text-neon-red',
  gradient: 'text-neon-cyan',
}

const scannerClassMap: Record<CyberProgressVariant, string> = {
  cyan: 'cyber-progress-indeterminate-scanner--gradient',
  magenta: 'bg-gradient-to-r from-transparent via-neon-magenta to-transparent',
  green: 'bg-gradient-to-r from-transparent via-neon-green to-transparent',
  amber: 'bg-gradient-to-r from-transparent via-neon-amber to-transparent',
  red: 'bg-gradient-to-r from-transparent via-neon-red to-transparent',
  gradient: 'cyber-progress-indeterminate-scanner--gradient',
}

const VERTICAL_TIC_WIDTH = 6
const VERTICAL_TIC_GAP = 2

export const CyberProgressBar = forwardRef<HTMLDivElement, CyberProgressBarProps>(
  (
    {
      value = 0,
      max = 100,
      segments = 20,
      variant = 'cyan',
      size = 'md',
      showLabel = false,
      label = 'PROGRESS',
      glow = true,
      format = 'percent',
      vertical = false,
      mode = 'determinate',
      className,
      ...rest
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const [containerWidth, setContainerWidth] = useState(0)
    const [displayedFilled, setDisplayedFilled] = useState(0)
    const animationTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

    // ResizeObserver for vertical mode
    useEffect(() => {
      if (!vertical) return
      const el = containerRef.current
      if (!el) return

      setContainerWidth(el.offsetWidth)
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setContainerWidth(entry.contentRect.width)
        }
      })
      observer.observe(el)
      return () => observer.disconnect()
    }, [vertical])

    // Segment count
    const segmentCount =
      vertical && containerWidth > 0
        ? Math.max(
            1,
            Math.round(
              (containerWidth + VERTICAL_TIC_GAP) / (VERTICAL_TIC_WIDTH + VERTICAL_TIC_GAP),
            ),
          )
        : segments

    // Calculate target filled segments
    const ratio = Math.min(value / max, 1)
    const filledSegments = Math.round(ratio * segmentCount)

    // Animated fill
    const animationDelay = vertical ? 15 : 40

    const animateStep = useCallback(() => {
      setDisplayedFilled((current) => {
        if (current < filledSegments) {
          animationTimer.current = setTimeout(() => animateStep(), animationDelay)
          return current + 1
        }
        if (current > filledSegments) {
          animationTimer.current = setTimeout(() => animateStep(), animationDelay / 2)
          return current - 1
        }
        return current
      })
    }, [filledSegments, animationDelay])

    useEffect(() => {
      if (animationTimer.current) {
        clearTimeout(animationTimer.current)
        animationTimer.current = null
      }
      animateStep()
      return () => {
        if (animationTimer.current) clearTimeout(animationTimer.current)
      }
    }, [animateStep])

    // Display value
    const percentage = Math.round((value / max) * 100)
    let displayValue: string
    switch (format) {
      case 'value':
        displayValue = `${value} / ${max}`
        break
      case 'fraction':
        displayValue = `${value}/${max}`
        break
      default:
        displayValue = `${percentage}%`
    }

    // Indeterminate variant classes
    const indeterminateVariantClass =
      variant === 'cyan' && mode === 'indeterminate'
        ? 'cyber-progress-indeterminate--gradient'
        : `cyber-progress-indeterminate--${variant}`

    const wrapperClasses = [
      'cyber-progress-bar',
      `cyber-progress-bar--${size}`,
      vertical ? 'cyber-progress-bar--vertical' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div ref={ref} className={wrapperClasses} {...rest}>
        {showLabel && (
          <div className="cyber-progress-label">
            <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
              {label}
            </span>
            <span className={`font-mono text-xs ${labelColorClassMap[variant]}`}>
              {displayValue}
            </span>
          </div>
        )}

        {mode === 'indeterminate' ? (
          <div
            ref={containerRef}
            className={`cyber-progress-indeterminate ${indeterminateVariantClass}`}
          >
            <div className="cyber-progress-indeterminate-track">
              <div className={`cyber-progress-indeterminate-scanner ${scannerClassMap[variant]}`} />
            </div>
          </div>
        ) : (
          <div ref={containerRef} className="cyber-progress-track">
            {Array.from({ length: segmentCount }, (_, i) => {
              const idx = i + 1
              const isFilled = idx <= displayedFilled
              const segClasses = [
                'cyber-progress-segment',
                isFilled ? activeClassMap[variant] : 'bg-zinc-800/60',
                isFilled && glow ? glowClassMap[variant] : '',
              ]
                .filter(Boolean)
                .join(' ')

              return <div key={idx} className={segClasses} />
            })}
          </div>
        )}
      </div>
    )
  },
)

CyberProgressBar.displayName = 'CyberProgressBar'

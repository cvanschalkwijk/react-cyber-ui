import { type HTMLAttributes, forwardRef, useEffect, useId, useRef, useState } from 'react'

import './CyberGauge.css'

interface Zone {
  start: number
  end: number
  variant: string
}

type CyberGaugeType = 'circular' | 'semi'
type CyberGaugeVariant = 'cyan' | 'magenta' | 'green' | 'amber' | 'red' | 'gradient' | 'spectrum'
type CyberGaugeSize = 'sm' | 'md' | 'lg' | 'xl'

export interface CyberGaugeProps extends HTMLAttributes<HTMLDivElement> {
  /** Current value to display */
  value: number
  /** Minimum value */
  min?: number
  /** Maximum value */
  max?: number
  /** Gauge type: full circle or semi-circle */
  type?: CyberGaugeType
  /** Color variant. "spectrum" interpolates from red to green based on value */
  variant?: CyberGaugeVariant
  /** Size of the gauge */
  size?: CyberGaugeSize
  /** Show the value in center */
  showValue?: boolean
  /** Suffix to append to value */
  suffix?: string
  /** Prefix to prepend to value */
  prefix?: string
  /** Show positive/negative sign */
  showSign?: boolean
  /** Label text below the value */
  label?: string
  /** Enable glow effect */
  glow?: boolean
  /** Show tick marks */
  showTicks?: boolean
  /** Number of tick divisions */
  tickCount?: number
  /** Show needle indicator instead of arc fill */
  showNeedle?: boolean
  /** Color zones for the gauge */
  zones?: Zone[]
  /** Animate value changes */
  animated?: boolean
}

const colorMap: Record<string, string> = {
  cyan: '#00ffff',
  magenta: '#ff00ff',
  green: '#00ff00',
  amber: '#ffbf00',
  red: '#ff0040',
}

const sizeMap: Record<
  CyberGaugeSize,
  { size: number; stroke: number; valueFont: number; labelFont: number }
> = {
  sm: { size: 80, stroke: 6, valueFont: 14, labelFont: 8 },
  md: { size: 120, stroke: 8, valueFont: 20, labelFont: 10 },
  lg: { size: 160, stroke: 10, valueFont: 28, labelFont: 12 },
  xl: { size: 200, stroke: 12, valueFont: 36, labelFont: 14 },
}

function getSpectrumColor(pct: number): string {
  const p = Math.max(0, Math.min(1, pct))
  let r: number
  let g: number
  let b: number

  if (p < 0.5) {
    const t = p * 2
    r = 255
    g = Math.round(191 * t)
    b = Math.round(64 * (1 - t))
  } else {
    const t = (p - 0.5) * 2
    r = Math.round(255 * (1 - t))
    g = Math.round(191 + (255 - 191) * t)
    b = 0
  }

  return `rgb(${r}, ${g}, ${b})`
}

function polarToCartesian(centerX: number, centerY: number, r: number, angleInDegrees: number) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0
  return {
    x: centerX + r * Math.cos(angleInRadians),
    y: centerY + r * Math.sin(angleInRadians),
  }
}

function describeArc(x: number, y: number, r: number, startAng: number, endAng: number): string {
  const start = polarToCartesian(x, y, r, startAng)
  const end = polarToCartesian(x, y, r, endAng)
  const largeArcFlag = endAng - startAng <= 180 ? '0' : '1'

  return ['M', start.x, start.y, 'A', r, r, 0, largeArcFlag, 1, end.x, end.y].join(' ')
}

export const CyberGauge = forwardRef<HTMLDivElement, CyberGaugeProps>(
  (
    {
      value,
      min = 0,
      max = 100,
      type = 'circular',
      variant = 'cyan',
      size = 'md',
      showValue = true,
      suffix = '',
      prefix = '',
      showSign = false,
      label = '',
      glow = true,
      showTicks = false,
      tickCount = 10,
      showNeedle = false,
      zones,
      animated = true,
      className,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId()
    const uid = generatedId.replace(/:/g, '')

    const dimensions = sizeMap[size]
    const centerX = dimensions.size / 2
    const centerY = dimensions.size / 2
    const radius = (dimensions.size - dimensions.stroke) / 2 - 4
    const circumference = 2 * Math.PI * radius
    const semiArcLength = Math.PI * radius

    // Animated value
    const [displayedValue, setDisplayedValue] = useState(value)
    const animationFrame = useRef<number | null>(null)
    const displayedValueRef = useRef(displayedValue)
    displayedValueRef.current = displayedValue

    useEffect(() => {
      if (!animated) {
        setDisplayedValue(value)
        return
      }

      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current)
      }

      const startTime = performance.now()
      const duration = 500
      const startValue = displayedValueRef.current

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - (1 - progress) ** 3

        setDisplayedValue(startValue + (value - startValue) * eased)

        if (progress < 1) {
          animationFrame.current = requestAnimationFrame(animate)
        }
      }

      animationFrame.current = requestAnimationFrame(animate)

      return () => {
        if (animationFrame.current) cancelAnimationFrame(animationFrame.current)
      }
    }, [value, animated])

    // Percentage
    const percentage = Math.max(0, Math.min(1, (displayedValue - min) / (max - min)))

    // Dash offsets
    const dashOffset = circumference * (1 - percentage)
    const semiDashOffset = semiArcLength * (1 - percentage)

    // SVG dimensions
    const svgHeight =
      type === 'semi' ? dimensions.size / 2 + dimensions.stroke + 20 : dimensions.size
    const viewBox =
      type === 'semi'
        ? `0 0 ${dimensions.size} ${svgHeight}`
        : `0 0 ${dimensions.size} ${dimensions.size}`

    // Helper: value to angle
    const valueToAngle = (v: number): number => {
      const pct = Math.max(0, Math.min(1, (v - min) / (max - min)))
      if (type === 'semi') return -180 + pct * 180
      return -90 + pct * 360
    }

    // Background arc path (semi)
    const backgroundArcPath = type === 'semi' ? describeArc(centerX, centerY, radius, -180, 0) : ''

    // Colors
    const getArcColor = () => {
      if (variant === 'gradient') return `url(#gauge-gradient-${uid})`
      if (variant === 'spectrum') return getSpectrumColor(percentage)
      return colorMap[variant] || colorMap.cyan
    }

    const getArcStroke = () => {
      if (zones?.length) {
        for (const zone of zones) {
          if (displayedValue >= zone.start && displayedValue <= zone.end) {
            return colorMap[zone.variant] || zone.variant
          }
        }
      }
      return getArcColor()
    }

    const getTextColor = () => {
      if (zones?.length) {
        for (const zone of zones) {
          if (displayedValue >= zone.start && displayedValue <= zone.end) {
            return colorMap[zone.variant] || zone.variant
          }
        }
      }
      if (variant === 'gradient') return '#00ffff'
      if (variant === 'spectrum') return getSpectrumColor(percentage)
      return colorMap[variant] || colorMap.cyan
    }

    const getNeedleColor = () => {
      if (zones?.length) {
        for (const zone of zones) {
          if (displayedValue >= zone.start && displayedValue <= zone.end) {
            return colorMap[zone.variant] || zone.variant
          }
        }
      }
      if (variant === 'spectrum') return getSpectrumColor(percentage)
      return getArcColor()
    }

    // Needle
    const needleAngle = valueToAngle(displayedValue)
    const needleEnd = polarToCartesian(centerX, centerY, radius - 10, needleAngle)

    // Zones
    const computedZones = zones
      ? zones.map((zone, index) => {
          const zoneStart = Math.max(zone.start, min)
          const zoneEnd = Math.min(zone.end, max)
          const startAngle = valueToAngle(zoneStart)
          const endAngle = valueToAngle(zoneEnd)
          return {
            key: `zone-${index}`,
            path: describeArc(centerX, centerY, radius, startAngle, endAngle),
            color: colorMap[zone.variant] || zone.variant,
          }
        })
      : []

    // Ticks
    const ticks = showTicks
      ? Array.from({ length: tickCount + 1 }, (_, i) => {
          const outerRadius = radius + 2
          const innerRadius = radius - 6
          const startAng = type === 'semi' ? -180 : -90
          const totalSweep = type === 'semi' ? 180 : 360
          const angle = startAng + (i / tickCount) * totalSweep
          return {
            key: `tick-${angle.toFixed(1)}`,
            outer: polarToCartesian(centerX, centerY, outerRadius, angle),
            inner: polarToCartesian(centerX, centerY, innerRadius, angle),
          }
        })
      : []

    // Text positioning
    const valueTextY = type === 'semi' ? centerY - 5 : label ? centerY - 8 : centerY
    const labelTextY =
      type === 'semi' ? centerY + dimensions.labelFont + 2 : centerY + dimensions.valueFont / 2 + 4

    // Formatted value
    const roundedVal = Math.round(displayedValue * 10) / 10
    let formattedValue = ''
    if (showSign && roundedVal > 0) formattedValue += '+'
    formattedValue += prefix
    formattedValue += roundedVal % 1 === 0 ? roundedVal.toString() : roundedVal.toFixed(1)
    formattedValue += suffix

    const glowFilter = glow ? `url(#gauge-glow-${uid})` : undefined

    const wrapperClasses = [
      'cyber-gauge',
      `cyber-gauge--${size}`,
      `cyber-gauge--${type}`,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div ref={ref} className={wrapperClasses} {...rest}>
        <svg
          width={dimensions.size}
          height={svgHeight}
          viewBox={viewBox}
          className="overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Glow filter */}
            <filter id={`gauge-glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur1" />
              <feGaussianBlur stdDeviation="6" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Gradient for gradient variant */}
            <linearGradient id={`gauge-gradient-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ffff" />
              <stop offset="100%" stopColor="#ff00ff" />
            </linearGradient>
          </defs>

          {/* Background arc (track) */}
          {type === 'circular' ? (
            <circle
              cx={centerX}
              cy={centerY}
              r={radius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth={dimensions.stroke}
              transform={`rotate(-90 ${centerX} ${centerY})`}
            />
          ) : (
            <path
              d={backgroundArcPath}
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth={dimensions.stroke}
              strokeLinecap="round"
            />
          )}

          {/* Color zones */}
          {computedZones.map((zone) => (
            <path
              key={zone.key}
              d={zone.path}
              fill="none"
              stroke={zone.color}
              strokeWidth={dimensions.stroke}
              strokeLinecap="round"
              opacity={0.3}
            />
          ))}

          {/* Tick marks */}
          {ticks.map((tick) => (
            <line
              key={tick.key}
              x1={tick.outer.x}
              y1={tick.outer.y}
              x2={tick.inner.x}
              y2={tick.inner.y}
              stroke="rgba(255, 255, 255, 0.3)"
              strokeWidth={1}
            />
          ))}

          {/* Value arc (filled portion) */}
          {!showNeedle &&
            (type === 'circular' ? (
              <circle
                cx={centerX}
                cy={centerY}
                r={radius}
                fill="none"
                stroke={getArcStroke()}
                strokeWidth={dimensions.stroke}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${centerX} ${centerY})`}
                filter={glowFilter}
                className="value-arc"
              />
            ) : (
              <path
                d={backgroundArcPath}
                fill="none"
                stroke={getArcStroke()}
                strokeWidth={dimensions.stroke}
                strokeLinecap="round"
                strokeDasharray={semiArcLength}
                strokeDashoffset={semiDashOffset}
                filter={glowFilter}
                className="value-arc"
              />
            ))}

          {/* Needle indicator */}
          {showNeedle && (
            <g className="needle-group">
              <line
                x1={centerX}
                y1={centerY}
                x2={needleEnd.x}
                y2={needleEnd.y}
                stroke={getNeedleColor()}
                strokeWidth={3}
                strokeLinecap="round"
                filter={glowFilter}
                className="needle"
              />
              <circle cx={centerX} cy={centerY} r={6} fill={getNeedleColor()} filter={glowFilter} />
            </g>
          )}

          {/* Center value display */}
          {showValue && (
            <g className="value-display">
              <text
                x={centerX}
                y={valueTextY}
                textAnchor="middle"
                dominantBaseline="central"
                fill={getTextColor()}
                fontSize={dimensions.valueFont}
                className="gauge-value-text"
              >
                {formattedValue}
              </text>
              {label && (
                <text
                  x={centerX}
                  y={labelTextY}
                  textAnchor="middle"
                  fill="#71717a"
                  fontSize={dimensions.labelFont}
                  className="gauge-label-text"
                >
                  {label}
                </text>
              )}
            </g>
          )}
        </svg>
      </div>
    )
  },
)

CyberGauge.displayName = 'CyberGauge'

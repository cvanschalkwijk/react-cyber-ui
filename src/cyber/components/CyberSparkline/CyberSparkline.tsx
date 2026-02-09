import {
  type HTMLAttributes,
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import './CyberSparkline.css'

interface LightningBolt {
  path: string
  color: string
  width: number
  opacity: number
}

interface DataPoint {
  x: number
  y: number
  value: number
}

export interface CyberSparklineProps extends HTMLAttributes<HTMLDivElement> {
  /** Array of numeric values to plot */
  data: number[]
  /** Width in pixels, or "auto" to fill container */
  width?: number | 'auto'
  /** Height in pixels */
  height?: number
  /** Stroke width of the line */
  strokeWidth?: number
  /** Start color for line gradient (left) */
  lineColorStart?: string
  /** End color for line gradient (right) */
  lineColorEnd?: string
  /** Show gradient fill under the line */
  showAreaFill?: boolean
  /** Show scanline overlay */
  showScanlines?: boolean
  /** Show animated spark traveling along the line */
  showSpark?: boolean
  /** Show pulsing dot at end of line */
  showEndPulse?: boolean
  /** Show data point dots */
  showDataPoints?: boolean
  /** Show dots at start and end of line */
  showEndpointDots?: boolean
  /** Seconds between spark animations */
  sparkInterval?: number
  /** Seconds for spark to travel the line */
  sparkDuration?: number
}

export const CyberSparkline = forwardRef<HTMLDivElement, CyberSparklineProps>(
  (
    {
      data,
      width = 'auto',
      height = 50,
      strokeWidth = 1.5,
      lineColorStart = '#00ffff',
      lineColorEnd = '#ff00ff',
      showAreaFill = true,
      showScanlines = true,
      showSpark = true,
      showEndPulse = true,
      showDataPoints = false,
      showEndpointDots = false,
      sparkInterval = 30,
      sparkDuration = 2,
      className,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId()
    const uid = generatedId.replace(/:/g, '')
    const containerRef = useRef<HTMLDivElement>(null)
    const [actualWidth, setActualWidth] = useState(width === 'auto' ? 800 : width)
    const animationFrameRef = useRef<number | null>(null)
    const sparkIndexRef = useRef(0)
    const sparkProgressRef = useRef(0)
    const [, forceRender] = useState(0)
    const [showLightning, setShowLightning] = useState(false)
    const [lightningBolts, setLightningBolts] = useState<LightningBolt[]>([])

    const padding = 4
    const dataPoints = data || []

    // Observe container width
    useEffect(() => {
      if (width !== 'auto') {
        setActualWidth(width)
        return
      }

      const updateWidth = () => {
        if (containerRef.current) {
          setActualWidth(containerRef.current.clientWidth || 800)
        }
      }

      updateWidth()

      const observer = new ResizeObserver(updateWidth)
      if (containerRef.current) {
        observer.observe(containerRef.current)
      }

      return () => observer.disconnect()
    }, [width])

    // Compute data point coordinates
    const computePoints = useCallback((): DataPoint[] => {
      if (dataPoints.length === 0) return []

      const minVal = Math.min(...dataPoints)
      const maxVal = Math.max(...dataPoints)
      const range = maxVal - minVal || 1
      const availableHeight = height - 2 * padding
      const availableWidth = actualWidth - 2 * padding

      return dataPoints.map((value, index) => {
        const x = padding + (index / Math.max(dataPoints.length - 1, 1)) * availableWidth
        const normalizedValue = (value - minVal) / range
        const y = height - padding - normalizedValue * availableHeight
        return { x, y, value }
      })
    }, [dataPoints, height, actualWidth])

    const allPoints = computePoints()

    const linePointsString = allPoints.map((p) => `${p.x},${p.y}`).join(' ')

    const areaPointsString = (() => {
      if (allPoints.length === 0) return ''
      const linePoints = allPoints.map((p) => `${p.x},${p.y}`)
      const firstX = allPoints[0]?.x ?? padding
      const lastX = allPoints[allPoints.length - 1]?.x ?? actualWidth - padding
      return `${firstX},${height} ${linePoints.join(' ')} ${lastX},${height}`
    })()

    // Visible data points (every Nth to avoid clutter)
    const visibleDataPoints = (() => {
      if (allPoints.length === 0) return []
      const step = Math.max(1, Math.floor(allPoints.length / 30))
      return allPoints.filter((_, idx) => idx % step === 0)
    })()

    // Spark opacity: fade out as it approaches end
    const sparkOpacity =
      sparkProgressRef.current < 0.7 ? 1 : 1 - (sparkProgressRef.current - 0.7) / 0.3

    // Current time point (last data point)
    const currentTimePoint =
      allPoints.length > 0
        ? { x: allPoints[allPoints.length - 1].x, y: allPoints[allPoints.length - 1].y }
        : null

    // Spark position
    const getSparkPoint = useCallback((): { x: number; y: number } | null => {
      if (allPoints.length === 0) return null

      const idx = Math.floor(sparkIndexRef.current)
      const frac = sparkIndexRef.current - idx

      if (idx >= allPoints.length - 1) {
        const last = allPoints[allPoints.length - 1]
        return last ? { x: last.x, y: last.y } : null
      }

      const current = allPoints[idx]
      const next = allPoints[idx + 1]
      if (!current || !next) return null

      return {
        x: current.x + (next.x - current.x) * frac,
        y: current.y + (next.y - current.y) * frac,
      }
    }, [allPoints])

    const sparkPoint = getSparkPoint()

    // Trail points behind the spark
    const sparkTrailPoints = (() => {
      if (allPoints.length === 0) return null

      const trailLength = 8
      const endIdx = Math.floor(sparkIndexRef.current)
      const startIdx = Math.max(0, endIdx - trailLength)

      if (startIdx >= endIdx) return null

      const trailPts: Array<{ x: number; y: number }> = allPoints.slice(startIdx, endIdx + 1)
      if (sparkPoint && endIdx < allPoints.length - 1) {
        trailPts.push(sparkPoint)
      }

      return trailPts.map((p) => `${p.x},${p.y}`).join(' ')
    })()

    // Generate random lightning bolts
    const generateLightningBolts = useCallback(
      (sp: { x: number; y: number }) => {
        const bolts: LightningBolt[] = []
        const numBolts = Math.floor(Math.random() * 3) + 1

        for (let i = 0; i < numBolts; i++) {
          const boltLength = 10 + Math.random() * 15
          const angle = (Math.random() - 0.5) * Math.PI * 1.2
          const segments = 2 + Math.floor(Math.random() * 2)

          let path = `M ${sp.x} ${sp.y}`
          let currentX = sp.x
          let currentY = sp.y

          for (let j = 0; j < segments; j++) {
            const segmentLength = boltLength / segments
            const jitter = (Math.random() - 0.5) * 8
            const newX = currentX + Math.cos(angle) * segmentLength + jitter
            const newY = currentY + Math.sin(angle) * segmentLength + jitter * 0.5
            path += ` L ${newX} ${newY}`
            currentX = newX
            currentY = newY
          }

          bolts.push({
            path,
            color: Math.random() > 0.5 ? lineColorStart : lineColorEnd,
            width: 1 + Math.random(),
            opacity: 0.6 + Math.random() * 0.4,
          })
        }

        setLightningBolts(bolts)
      },
      [lineColorStart, lineColorEnd],
    )

    // Spark animation loop
    useEffect(() => {
      if (!showSpark || dataPoints.length === 0) return

      let lastTime = 0
      let lightningTimer = 0
      let cycleTimer = 0

      const animate = (time: number) => {
        if (lastTime === 0) lastTime = time
        const delta = (time - lastTime) / 1000
        lastTime = time

        const numPoints = dataPoints.length
        if (numPoints === 0) {
          animationFrameRef.current = requestAnimationFrame(animate)
          return
        }

        cycleTimer += delta
        if (cycleTimer >= sparkInterval) {
          cycleTimer = 0
          sparkProgressRef.current = 0
        }

        if (sparkProgressRef.current < 1) {
          sparkProgressRef.current += delta / sparkDuration
          if (sparkProgressRef.current > 1) sparkProgressRef.current = 1

          // Ease-out cubic
          const eased = 1 - (1 - sparkProgressRef.current) ** 3
          sparkIndexRef.current = eased * (numPoints - 1)

          // Generate lightning bolts
          lightningTimer += delta
          const lightningInterval = 0.05 + sparkProgressRef.current * 0.15
          if (lightningTimer > lightningInterval && sparkProgressRef.current < 0.95) {
            lightningTimer = 0
            // Trigger re-render to update lightning bolt positions
            forceRender((c) => c + 1)
          }

          forceRender((c) => c + 1)
        }

        animationFrameRef.current = requestAnimationFrame(animate)
      }

      animationFrameRef.current = requestAnimationFrame(animate)

      return () => {
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current)
      }
    }, [showSpark, dataPoints.length, sparkInterval, sparkDuration])

    // Lightning bolt generation effect
    useEffect(() => {
      if (
        !showSpark ||
        !sparkPoint ||
        sparkProgressRef.current >= 0.95 ||
        sparkProgressRef.current >= 1
      )
        return

      // Only generate occasionally during active spark travel
      if (sparkProgressRef.current > 0 && sparkProgressRef.current < 0.95) {
        const interval = setInterval(() => {
          if (sparkPoint) {
            generateLightningBolts(sparkPoint)
            setShowLightning(true)
            setTimeout(() => setShowLightning(false), 80)
          }
        }, 120)
        return () => clearInterval(interval)
      }
    }, [showSpark, sparkPoint, generateLightningBolts])

    // Merge refs
    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        ;(containerRef as React.MutableRefObject<HTMLDivElement | null>).current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
      },
      [ref],
    )

    const wrapperClasses = ['cyber-sparkline-container relative', className]
      .filter(Boolean)
      .join(' ')

    if (dataPoints.length === 0) {
      return (
        <div ref={setRefs} className={wrapperClasses} {...rest}>
          <div className="flex items-center justify-center" style={{ height: `${height}px` }}>
            <div className="text-zinc-600 font-mono text-xs">&mdash;</div>
          </div>
        </div>
      )
    }

    return (
      <div ref={setRefs} className={wrapperClasses} {...rest}>
        {/* Scanline overlay */}
        {showScanlines && (
          <div className="absolute inset-0 pointer-events-none scanlines opacity-20" />
        )}

        <svg
          width={actualWidth}
          height={height}
          className="cyber-sparkline"
          viewBox={`0 0 ${actualWidth} ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {/* Glow filter for the main line */}
            <filter id={`neon-glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur1" />
              <feGaussianBlur stdDeviation="4" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Intense glow for electric sparks */}
            <filter id={`spark-glow-${uid}`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3" result="blur1" />
              <feGaussianBlur stdDeviation="6" result="blur2" />
              <feGaussianBlur stdDeviation="10" result="blur3" />
              <feMerge>
                <feMergeNode in="blur3" />
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Gradient for the line */}
            <linearGradient id={`line-gradient-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={lineColorStart} stopOpacity={0.3} />
              <stop offset="50%" stopColor={lineColorStart} stopOpacity={1} />
              <stop offset="100%" stopColor={lineColorEnd} stopOpacity={0.8} />
            </linearGradient>

            {/* Gradient for area fill */}
            <linearGradient id={`area-gradient-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={lineColorStart} stopOpacity={0.15} />
              <stop offset="100%" stopColor={lineColorStart} stopOpacity={0} />
            </linearGradient>

            {/* Electric spark gradient */}
            <linearGradient id={`spark-gradient-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0} />
              <stop offset="40%" stopColor={lineColorStart} stopOpacity={0.8} />
              <stop offset="50%" stopColor="#ffffff" stopOpacity={1} />
              <stop offset="60%" stopColor={lineColorEnd} stopOpacity={0.8} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Area fill under the line */}
          {showAreaFill && (
            <polygon
              points={areaPointsString}
              fill={`url(#area-gradient-${uid})`}
              className="area-fill"
            />
          )}

          {/* Base line with subtle glow */}
          <polyline
            points={linePointsString}
            fill="none"
            stroke={`url(#line-gradient-${uid})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#neon-glow-${uid})`}
            className="base-line"
          />

          {/* Electric spark that travels along the line */}
          {showSpark && sparkPoint && sparkOpacity > 0 && (
            <g className="spark-runner" opacity={sparkOpacity}>
              {/* Outer glow */}
              <circle
                cx={sparkPoint.x}
                cy={sparkPoint.y}
                r={6}
                fill={lineColorStart}
                opacity={0.3}
                filter={`url(#spark-glow-${uid})`}
              />
              {/* Inner bright core */}
              <circle
                cx={sparkPoint.x}
                cy={sparkPoint.y}
                r={3}
                fill="#ffffff"
                filter={`url(#spark-glow-${uid})`}
              />
              {/* Trailing glow effect */}
              {sparkTrailPoints && (
                <polyline
                  points={sparkTrailPoints}
                  fill="none"
                  stroke={`url(#spark-gradient-${uid})`}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter={`url(#spark-glow-${uid})`}
                />
              )}
            </g>
          )}

          {/* Pulsing circle at current time (right end) */}
          {showEndPulse && currentTimePoint && (
            <g className="current-time-pulse">
              <circle
                cx={currentTimePoint.x}
                cy={currentTimePoint.y}
                r={4}
                fill="none"
                stroke={lineColorStart}
                strokeWidth={1}
                className="pulse-ring"
              />
              <circle
                cx={currentTimePoint.x}
                cy={currentTimePoint.y}
                r={2}
                fill={lineColorStart}
                opacity={0.8}
              />
            </g>
          )}

          {/* Random lightning bolts emanating from the spark */}
          {showSpark && showLightning && (
            <g className="lightning-bolts">
              {lightningBolts.map((bolt) => (
                <path
                  key={bolt.path}
                  d={bolt.path}
                  fill="none"
                  stroke={bolt.color}
                  strokeWidth={bolt.width}
                  filter={`url(#spark-glow-${uid})`}
                  opacity={bolt.opacity}
                  className="lightning-bolt"
                />
              ))}
            </g>
          )}

          {/* Data point highlights */}
          {showDataPoints && (
            <g className="data-points">
              {visibleDataPoints.map((point) => (
                <circle
                  key={`${point.x}-${point.y}`}
                  cx={point.x}
                  cy={point.y}
                  r={2}
                  fill={lineColorStart}
                  opacity={point.value > 0 ? 0.6 : 0}
                  className="data-point"
                />
              ))}
            </g>
          )}

          {/* Endpoint dots (end) */}
          {showEndpointDots && currentTimePoint && (
            <g className="endpoint-dots">
              <circle
                cx={currentTimePoint.x}
                cy={currentTimePoint.y}
                r={2}
                fill={lineColorEnd}
                opacity={0.7}
              />
            </g>
          )}
        </svg>
      </div>
    )
  },
)

CyberSparkline.displayName = 'CyberSparkline'

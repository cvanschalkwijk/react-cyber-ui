import { forwardRef, useEffect, useMemo, useRef, useState } from 'react'
import './GlitchText.css'

type GlitchTextSize = 'sm' | 'md' | 'lg' | 'xl'
type GlitchTextColor = 'cyan' | 'magenta' | 'green' | 'amber' | 'red' | 'inherit'

export interface GlitchTextProps {
  value: number | string | null | undefined
  size?: GlitchTextSize
  color?: GlitchTextColor
  className?: string
}

interface DisplayChar {
  value: string
  isGlitching: boolean
}

const sizeClassMap: Record<GlitchTextSize, string> = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-lg font-bold',
  xl: 'text-xl',
}

const fontClassMap: Record<GlitchTextSize, string> = {
  sm: 'font-mono',
  md: 'font-mono',
  lg: 'font-display',
  xl: 'font-display',
}

const colorClassMap: Record<GlitchTextColor, string> = {
  cyan: 'neon-text-cyan',
  magenta: 'neon-text-magenta',
  green: 'neon-text-green',
  amber: 'text-neon-amber',
  red: 'text-neon-red',
  inherit: '',
}

export const GlitchText = forwardRef<HTMLSpanElement, GlitchTextProps>(
  ({ value, size = 'md', color = 'inherit', className }, ref) => {
    const [glitchingIndices, setGlitchingIndices] = useState<Set<number>>(new Set())
    const glitchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const lastDisplayValueRef = useRef<string>('')
    const hasInitializedRef = useRef(false)

    const displayValue = useMemo(() => {
      if (value === null || value === undefined) return '\u2014' // em dash
      return String(value)
    }, [value])

    // Watch for value changes and trigger glitch effect on changed characters
    useEffect(() => {
      if (!hasInitializedRef.current) {
        hasInitializedRef.current = true
        lastDisplayValueRef.current = displayValue
        return
      }

      // Find which characters changed
      const changedIndices = new Set<number>()
      const oldChars = lastDisplayValueRef.current.split('')
      const newChars = displayValue.split('')

      const maxLen = Math.max(oldChars.length, newChars.length)
      for (let i = 0; i < maxLen; i++) {
        if (oldChars[i] !== newChars[i]) {
          changedIndices.add(i)
        }
      }

      if (changedIndices.size > 0) {
        lastDisplayValueRef.current = displayValue

        // Trigger glitch
        if (glitchTimeoutRef.current) {
          clearTimeout(glitchTimeoutRef.current)
        }
        setGlitchingIndices(changedIndices)
        glitchTimeoutRef.current = setTimeout(() => {
          setGlitchingIndices(new Set())
          glitchTimeoutRef.current = null
        }, 500)
      }
    }, [displayValue])

    // Cleanup timeout on unmount
    useEffect(() => {
      return () => {
        if (glitchTimeoutRef.current) {
          clearTimeout(glitchTimeoutRef.current)
        }
      }
    }, [])

    const displayChars: DisplayChar[] = useMemo(() => {
      return displayValue.split('').map((char, index) => ({
        value: char,
        isGlitching: glitchingIndices.has(index),
      }))
    }, [displayValue, glitchingIndices])

    const sizeClass = sizeClassMap[size]
    const fontClass = fontClassMap[size]
    const colorClass = colorClassMap[color]

    return (
      <span
        ref={ref}
        className={`inline-block ${sizeClass} ${colorClass} ${fontClass} ${className ?? ''}`}
      >
        {displayChars.map((char, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: character-level rendering where index is the stable identity
          <span key={index} className={char.isGlitching ? 'char-glitch' : undefined}>
            {char.value}
          </span>
        ))}
      </span>
    )
  },
)

GlitchText.displayName = 'GlitchText'

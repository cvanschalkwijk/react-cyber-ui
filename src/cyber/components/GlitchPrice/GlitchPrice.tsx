import { forwardRef, useMemo } from 'react'
import { GlitchText } from '../GlitchText'
import type { GlitchTextProps } from '../GlitchText'

type GlitchPriceSize = 'sm' | 'md' | 'lg'

export interface GlitchPriceProps {
  price: number | string | null | undefined
  size?: GlitchPriceSize
  /** When true, applies green color for positive prices and red for negative */
  colorBySign?: boolean
  className?: string
}

function formatPrice(price: number): string {
  if (price >= 1000) {
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
  }
  if (price >= 1) {
    return `$${price.toFixed(2)}`
  }
  return `$${price.toFixed(4)}`
}

export const GlitchPrice = forwardRef<HTMLSpanElement, GlitchPriceProps>(
  ({ price, size = 'md', colorBySign = false, className }, ref) => {
    const numericPrice = useMemo(() => {
      if (price === null || price === undefined) return null
      const num = typeof price === 'string' ? Number.parseFloat(price) : price
      return Number.isNaN(num) ? null : num
    }, [price])

    const formattedPrice = useMemo(() => {
      if (numericPrice === null) return '\u2014' // em dash
      return formatPrice(numericPrice)
    }, [numericPrice])

    const color: GlitchTextProps['color'] = useMemo(() => {
      if (!colorBySign || numericPrice === null) return 'inherit'
      if (numericPrice > 0) return 'green'
      if (numericPrice < 0) return 'red'
      return 'inherit'
    }, [colorBySign, numericPrice])

    return (
      <GlitchText
        ref={ref}
        value={formattedPrice}
        size={size}
        color={color}
        className={className}
      />
    )
  },
)

GlitchPrice.displayName = 'GlitchPrice'

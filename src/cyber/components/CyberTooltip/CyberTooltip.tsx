import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import { type ReactNode, forwardRef } from 'react'

import './CyberTooltip.css'

export interface CyberTooltipProps {
  /** The element that triggers the tooltip on hover */
  children: ReactNode
  /** Tooltip content */
  content: ReactNode
  /** Color variant */
  variant?: 'cyan' | 'magenta'
  /** Side to display tooltip */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** Alignment relative to trigger */
  align?: 'start' | 'center' | 'end'
  /** Offset from trigger in pixels */
  sideOffset?: number
  /** Delay before showing in ms */
  delayDuration?: number
  /** Additional class for content */
  className?: string
  /** Whether the tooltip is open (controlled) */
  open?: boolean
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void
}

export const CyberTooltip = forwardRef<HTMLDivElement, CyberTooltipProps>(
  (
    {
      children,
      content,
      variant = 'magenta',
      side = 'top',
      align = 'center',
      sideOffset = 8,
      delayDuration = 200,
      className,
      open,
      onOpenChange,
    },
    ref,
  ) => {
    const contentClasses = ['cyber-tooltip', `cyber-tooltip-${variant}`, className]
      .filter(Boolean)
      .join(' ')

    return (
      <TooltipPrimitive.Provider delayDuration={delayDuration}>
        <TooltipPrimitive.Root open={open} onOpenChange={onOpenChange}>
          <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
          <TooltipPrimitive.Portal>
            <TooltipPrimitive.Content
              ref={ref}
              className={contentClasses}
              side={side}
              align={align}
              sideOffset={sideOffset}
            >
              {/* Corner accents */}
              <div className="cyber-tooltip-corner cyber-tooltip-corner-tl" />
              <div className="cyber-tooltip-corner cyber-tooltip-corner-br" />

              <div className="cyber-tooltip-content">{content}</div>
            </TooltipPrimitive.Content>
          </TooltipPrimitive.Portal>
        </TooltipPrimitive.Root>
      </TooltipPrimitive.Provider>
    )
  },
)

CyberTooltip.displayName = 'CyberTooltip'

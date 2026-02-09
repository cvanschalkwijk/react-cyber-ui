import * as PopoverPrimitive from '@radix-ui/react-popover'
import { type ReactNode, forwardRef } from 'react'

import './CyberPopover.css'

export interface CyberPopoverProps {
  /** The element that triggers the popover */
  children: ReactNode
  /** Popover content */
  content: ReactNode
  /** Color variant */
  variant?: 'cyan' | 'magenta'
  /** Side to display popover */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** Alignment relative to trigger */
  align?: 'start' | 'center' | 'end'
  /** Offset from trigger in pixels */
  sideOffset?: number
  /** Minimum width of popover in pixels */
  minWidth?: number
  /** Maximum height of the scrollable content area */
  maxHeight?: string
  /** Additional class for content */
  className?: string
  /** Whether the popover is open (controlled) */
  open?: boolean
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void
  /** Whether to render as modal (traps focus, closes on outside click) */
  modal?: boolean
}

export const CyberPopover = forwardRef<HTMLDivElement, CyberPopoverProps>(
  (
    {
      children,
      content,
      variant = 'cyan',
      side = 'bottom',
      align = 'end',
      sideOffset = 4,
      minWidth = 200,
      maxHeight = '16rem',
      className,
      open,
      onOpenChange,
      modal = false,
    },
    ref,
  ) => {
    const contentClasses = ['cyber-popover-panel', `cyber-popover-${variant}`, className]
      .filter(Boolean)
      .join(' ')

    return (
      <PopoverPrimitive.Root open={open} onOpenChange={onOpenChange} modal={modal}>
        <PopoverPrimitive.Trigger asChild>{children}</PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            ref={ref}
            className={contentClasses}
            side={side}
            align={align}
            sideOffset={sideOffset}
            style={{ minWidth: `${minWidth}px` }}
          >
            {/* Corner accents */}
            <div className="cyber-popover-corner cyber-popover-corner-tl" />
            <div className="cyber-popover-corner cyber-popover-corner-br" />

            {/* Scrollable content area */}
            <div className="cyber-popover-content" style={{ maxHeight }}>
              {content}
            </div>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    )
  },
)

CyberPopover.displayName = 'CyberPopover'

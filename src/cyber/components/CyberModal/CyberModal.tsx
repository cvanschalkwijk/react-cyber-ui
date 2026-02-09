import * as DialogPrimitive from '@radix-ui/react-dialog'
import {
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import './CyberModal.css'

type ModalVariant = 'cyan' | 'magenta' | 'red' | 'green' | 'amber'
type MaxWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
type ModalSize = 'normal' | 'wide'
type ResizeCorner = 'nw' | 'ne' | 'sw' | 'se'

export interface CyberModalProps {
  /** Whether the modal is open (controlled) */
  open?: boolean
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void
  /** Optional trigger element */
  trigger?: ReactNode
  /** Modal title */
  title?: string
  /** Terminal path shown in header bar */
  terminalPath?: string
  /** Maximum width of the modal */
  maxWidth?: MaxWidth
  /** Size preset (wide uses larger max-widths) */
  size?: ModalSize
  /** Color variant */
  variant?: ModalVariant
  /** Whether clicking backdrop closes the modal */
  dismissable?: boolean
  /** Whether to show close button */
  showClose?: boolean
  /** Whether the modal is resizable */
  resizable?: boolean
  /** Initial width when resizable */
  initialWidth?: number
  /** Initial height when resizable */
  initialHeight?: number
  /** Minimum width when resizing */
  minWidth?: number
  /** Minimum height when resizing */
  minHeight?: number
  /** Additional class for modal content */
  className?: string
  /** Main content */
  children?: ReactNode
  /** Footer content */
  footer?: ReactNode
}

const maxWidthMap: Record<MaxWidth, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
}

const wideMaxWidthMap: Record<MaxWidth, string> = {
  sm: 'max-w-lg',
  md: 'max-w-2xl',
  lg: 'max-w-3xl',
  xl: 'max-w-4xl',
  '2xl': 'max-w-5xl',
  '3xl': 'max-w-6xl',
  '4xl': 'max-w-7xl',
}

const titleColorMap: Record<ModalVariant, string> = {
  cyan: 'text-neon-cyan',
  magenta: 'text-neon-magenta',
  red: 'text-neon-red',
  green: 'text-neon-green',
  amber: 'text-neon-amber',
}

const cornerPrimaryMap: Record<ModalVariant, string> = {
  cyan: 'border-neon-cyan',
  magenta: 'border-neon-magenta',
  red: 'border-neon-red',
  green: 'border-neon-green',
  amber: 'border-neon-amber',
}

const cornerSecondaryMap: Record<ModalVariant, string> = {
  cyan: 'border-neon-magenta',
  magenta: 'border-neon-cyan',
  red: 'border-neon-red',
  green: 'border-neon-green',
  amber: 'border-neon-cyan',
}

const panelBorderMap: Record<ModalVariant, string> = {
  cyan: 'border-neon-cyan/30',
  magenta: 'border-neon-magenta/30',
  red: 'border-neon-red/30',
  green: 'border-neon-green/30',
  amber: 'border-neon-amber/30',
}

export const CyberModal = forwardRef<HTMLDivElement, CyberModalProps>(
  (
    {
      open,
      onOpenChange,
      trigger,
      title,
      terminalPath = 'SCRANNR://MODAL',
      maxWidth = 'md',
      size = 'normal',
      variant = 'cyan',
      dismissable = true,
      showClose = true,
      resizable = true,
      initialWidth = 400,
      initialHeight = 300,
      minWidth: minWidthProp = 200,
      minHeight: minHeightProp = 150,
      className,
      children,
      footer,
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const [modalWidth, setModalWidth] = useState(initialWidth)
    const [modalHeight, setModalHeight] = useState(initialHeight)
    const [hasResized, setHasResized] = useState(false)
    const justFinishedResizing = useRef(false)

    // Resize tracking refs (avoid state updates during mouse moves)
    const isResizing = useRef(false)
    const resizeCorner = useRef<ResizeCorner | null>(null)
    const startPos = useRef({ x: 0, y: 0, w: 0, h: 0 })

    // Reset size when modal opens
    useEffect(() => {
      if (open) {
        setHasResized(false)
        setModalWidth(initialWidth)
        setModalHeight(initialHeight)
      }
    }, [open, initialWidth, initialHeight])

    const handleResize = useCallback(
      (event: MouseEvent) => {
        event.preventDefault()
        if (!isResizing.current || !resizeCorner.current) return

        const deltaX = (event.clientX - startPos.current.x) * 2
        const deltaY = (event.clientY - startPos.current.y) * 2

        let newWidth = startPos.current.w
        let newHeight = startPos.current.h

        switch (resizeCorner.current) {
          case 'se':
            newWidth = startPos.current.w + deltaX
            newHeight = startPos.current.h + deltaY
            break
          case 'sw':
            newWidth = startPos.current.w - deltaX
            newHeight = startPos.current.h + deltaY
            break
          case 'ne':
            newWidth = startPos.current.w + deltaX
            newHeight = startPos.current.h - deltaY
            break
          case 'nw':
            newWidth = startPos.current.w - deltaX
            newHeight = startPos.current.h - deltaY
            break
        }

        setModalWidth(Math.max(minWidthProp, newWidth))
        setModalHeight(Math.max(minHeightProp, newHeight))
      },
      [minWidthProp, minHeightProp],
    )

    const stopResize = useCallback(() => {
      isResizing.current = false
      resizeCorner.current = null
      document.removeEventListener('mousemove', handleResize)
      document.removeEventListener('mouseup', stopResize)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''

      justFinishedResizing.current = true
      setTimeout(() => {
        justFinishedResizing.current = false
      }, 100)
    }, [handleResize])

    const startResize = useCallback(
      (event: ReactMouseEvent, corner: ResizeCorner) => {
        event.preventDefault()
        event.stopPropagation()
        if (!resizable) return

        if (!hasResized && containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect()
          setModalWidth(rect.width)
          setModalHeight(rect.height)
          setHasResized(true)
          startPos.current = {
            x: event.clientX,
            y: event.clientY,
            w: rect.width,
            h: rect.height,
          }
        } else {
          startPos.current = {
            x: event.clientX,
            y: event.clientY,
            w: modalWidth,
            h: modalHeight,
          }
        }

        isResizing.current = true
        resizeCorner.current = corner

        document.addEventListener('mousemove', handleResize)
        document.addEventListener('mouseup', stopResize)
        document.body.style.cursor =
          corner === 'nw' || corner === 'se' ? 'nwse-resize' : 'nesw-resize'
        document.body.style.userSelect = 'none'
      },
      [resizable, hasResized, modalWidth, modalHeight, handleResize, stopResize],
    )

    const handleOpenChange = useCallback(
      (nextOpen: boolean) => {
        if (!nextOpen && justFinishedResizing.current) return
        if (!nextOpen && !dismissable) return
        onOpenChange?.(nextOpen)
      },
      [dismissable, onOpenChange],
    )

    const widthClass = size === 'wide' ? wideMaxWidthMap[maxWidth] : maxWidthMap[maxWidth]

    const cornerPrimary = cornerPrimaryMap[variant]
    const cornerSecondary = cornerSecondaryMap[variant]
    const panelBorder = panelBorderMap[variant]
    const titleColor = titleColorMap[variant]

    return (
      <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
        {trigger && <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>}
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="cyber-modal-overlay" data-modal>
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-magenta/5" />
            {/* Scanlines */}
            <div className="absolute inset-0 bg-scanlines opacity-30 pointer-events-none" />
            {/* Animated scan line */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent animate-scan" />
            </div>
          </DialogPrimitive.Overlay>

          <DialogPrimitive.Content
            ref={ref}
            className={`cyber-modal-content-wrapper ${className ?? ''}`}
            onPointerDownOutside={(e) => {
              if (!dismissable || justFinishedResizing.current) {
                e.preventDefault()
              }
            }}
            onEscapeKeyDown={(e) => {
              if (!dismissable) e.preventDefault()
            }}
          >
            {/* Modal container */}
            <div
              ref={containerRef}
              className={`relative ${hasResized ? '' : `${widthClass} w-full`}`}
              style={
                hasResized ? { width: `${modalWidth}px`, height: `${modalHeight}px` } : undefined
              }
            >
              {/* Decorative corner brackets (resizable handles) */}
              <div
                className={`absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 ${cornerPrimary} ${resizable ? 'cursor-nwse-resize' : ''}`}
                onMouseDown={(e) => resizable && startResize(e, 'nw')}
              />
              <div
                className={`absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 ${cornerSecondary} ${resizable ? 'cursor-nesw-resize' : ''}`}
                onMouseDown={(e) => resizable && startResize(e, 'ne')}
              />
              <div
                className={`absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 ${cornerSecondary} ${resizable ? 'cursor-nesw-resize' : ''}`}
                onMouseDown={(e) => resizable && startResize(e, 'sw')}
              />
              <div
                className={`absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 ${cornerPrimary} ${resizable ? 'cursor-nwse-resize' : ''}`}
                onMouseDown={(e) => resizable && startResize(e, 'se')}
              />

              <div className={`cyber-panel relative ${panelBorder} ${hasResized ? 'h-full' : ''}`}>
                {/* Terminal header bar */}
                <div className="absolute top-0 left-0 right-0 h-8 bg-cyber-dark border-b border-neon-cyan/20 flex items-center px-3">
                  <DialogPrimitive.Title className="text-[10px] text-neon-cyan/50 font-mono tracking-wider uppercase m-0">
                    {terminalPath}
                  </DialogPrimitive.Title>

                  {/* Close button */}
                  {showClose && (
                    <DialogPrimitive.Close className="ml-auto p-1 text-neon-cyan/40 hover:text-neon-cyan transition-colors cursor-pointer">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </DialogPrimitive.Close>
                  )}
                </div>

                <div
                  className={`pt-10 p-6 text-base flex flex-col ${hasResized ? 'h-[calc(100%-2.5rem)] overflow-auto' : ''}`}
                >
                  {/* Title */}
                  {title && (
                    <h3
                      className={`text-lg font-display tracking-wider uppercase mb-4 ${titleColor}`}
                    >
                      {title}
                    </h3>
                  )}

                  {/* Content */}
                  <div className="flex-1">{children}</div>

                  {/* Footer */}
                  {footer && <div className="mt-4 pt-4 border-t border-neon-cyan/20">{footer}</div>}
                </div>
              </div>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    )
  },
)

CyberModal.displayName = 'CyberModal'

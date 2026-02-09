import { type HTMLAttributes, type ReactNode, forwardRef } from 'react'

type CyberCardVariant = 'default' | 'cyan' | 'magenta' | 'green' | 'red' | 'amber'

export interface CyberCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional title displayed below the header */
  title?: string
  /** Terminal-style path shown in header bar */
  terminalPath?: string
  /** Color variant */
  variant?: CyberCardVariant
  /** Remove content padding */
  noPadding?: boolean
  /** Card content */
  children?: ReactNode
}

interface SubComponentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
}

const borderClassMap: Record<CyberCardVariant, string> = {
  default: 'border-neon-cyan/20 hover:border-neon-cyan/40',
  cyan: 'border-neon-cyan/20 hover:border-neon-cyan/40',
  magenta: 'border-neon-magenta/20 hover:border-neon-magenta/40',
  green: 'border-neon-green/20 hover:border-neon-green/40',
  red: 'border-neon-red/20 hover:border-neon-red/40',
  amber: 'border-neon-amber/20 hover:border-neon-amber/40',
}

const cornerClassMap: Record<CyberCardVariant, string> = {
  default: 'border-neon-cyan/50',
  cyan: 'border-neon-cyan/50',
  magenta: 'border-neon-magenta/50',
  green: 'border-neon-green/50',
  red: 'border-neon-red/50',
  amber: 'border-neon-amber/50',
}

const titleClassMap: Record<CyberCardVariant, string> = {
  default: 'text-neon-cyan',
  cyan: 'text-neon-cyan',
  magenta: 'text-neon-magenta',
  green: 'text-neon-green',
  red: 'text-neon-red',
  amber: 'text-neon-amber',
}

const headerBorderClassMap: Record<CyberCardVariant, string> = {
  default: 'border-neon-cyan/20',
  cyan: 'border-neon-cyan/20',
  magenta: 'border-neon-magenta/20',
  green: 'border-neon-green/20',
  red: 'border-neon-red/20',
  amber: 'border-neon-amber/20',
}

const headerTextClassMap: Record<CyberCardVariant, string> = {
  default: 'text-neon-cyan/50',
  cyan: 'text-neon-cyan/50',
  magenta: 'text-neon-magenta/50',
  green: 'text-neon-green/50',
  red: 'text-neon-red/50',
  amber: 'text-neon-amber/50',
}

// Sub-components
const Header = forwardRef<HTMLDivElement, SubComponentProps>(
  ({ children, className, ...rest }, ref) => (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  ),
)
Header.displayName = 'CyberCard.Header'

const Content = forwardRef<HTMLDivElement, SubComponentProps>(
  ({ children, className, ...rest }, ref) => (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  ),
)
Content.displayName = 'CyberCard.Content'

const Footer = forwardRef<HTMLDivElement, SubComponentProps>(
  ({ children, className, ...rest }, ref) => (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  ),
)
Footer.displayName = 'CyberCard.Footer'

// Helper to detect compound children
function getCompoundChildren(children: ReactNode) {
  let headerChild: ReactNode = null
  let contentChild: ReactNode = null
  let footerChild: ReactNode = null
  const otherChildren: ReactNode[] = []

  const childArray = Array.isArray(children) ? children : [children]
  for (const child of childArray) {
    if (child && typeof child === 'object' && 'type' in child) {
      if (child.type === Header) {
        headerChild = child.props.children
      } else if (child.type === Content) {
        contentChild = child.props.children
      } else if (child.type === Footer) {
        footerChild = child.props.children
      } else {
        otherChildren.push(child)
      }
    } else {
      otherChildren.push(child)
    }
  }

  return { headerChild, contentChild, footerChild, otherChildren }
}

const CyberCardBase = forwardRef<HTMLDivElement, CyberCardProps>(
  (
    { title, terminalPath, variant = 'default', noPadding = false, children, className, ...rest },
    ref,
  ) => {
    const { headerChild, contentChild, footerChild, otherChildren } = getCompoundChildren(children)

    const hasHeader = terminalPath || headerChild !== null
    const hasFooter = footerChild !== null
    const mainContent = contentChild ?? (otherChildren.length > 0 ? otherChildren : null)

    const classes = [
      'cyber-card relative bg-cyber-dark border hover:border-opacity-40 transition-colors',
      borderClassMap[variant],
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div ref={ref} className={classes} {...rest}>
        {/* Decorative corner accent (top-right) */}
        <div
          className={`absolute top-0 right-0 w-2 h-2 border-t border-r ${cornerClassMap[variant]}`}
        />

        {/* Terminal header bar */}
        {hasHeader && (
          <div className={`border-b px-4 py-2 ${headerBorderClassMap[variant]}`}>
            {headerChild ??
              (terminalPath && (
                <span
                  className={`text-[10px] font-mono tracking-wider uppercase ${headerTextClassMap[variant]}`}
                >
                  {terminalPath}
                </span>
              ))}
          </div>
        )}

        {/* Title */}
        {title && (
          <div className="px-4 pt-4 pb-2">
            <h3
              className={`text-lg font-display tracking-wider uppercase ${titleClassMap[variant]}`}
            >
              {title}
            </h3>
          </div>
        )}

        {/* Content */}
        <div className={noPadding ? '' : 'p-4'}>{mainContent}</div>

        {/* Footer */}
        {hasFooter && (
          <div className={`border-t px-4 py-3 ${headerBorderClassMap[variant]}`}>{footerChild}</div>
        )}
      </div>
    )
  },
)

CyberCardBase.displayName = 'CyberCard'

// Compose compound component
export const CyberCard = Object.assign(CyberCardBase, {
  Header,
  Content,
  Footer,
})

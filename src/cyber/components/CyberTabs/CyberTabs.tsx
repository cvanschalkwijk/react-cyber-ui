import * as TabsPrimitive from '@radix-ui/react-tabs'
import { type ReactNode, forwardRef } from 'react'

import './CyberTabs.css'

export type TabItem = {
  header: string
  value?: string | number
}

export interface CyberTabsProps {
  /** Currently active tab index (0-based) */
  value?: number
  /** Default active tab index */
  defaultValue?: number
  /** Callback when tab changes */
  onValueChange?: (index: number) => void
  /** Tab definitions */
  tabs: TabItem[]
  /** Content for each tab, keyed by index */
  children?: ReactNode
  /** Additional class for root element */
  className?: string
}

export const CyberTabs = forwardRef<HTMLDivElement, CyberTabsProps>(
  ({ value, defaultValue = 0, onValueChange, tabs, children, className }, ref) => {
    const rootClasses = ['cyber-tabs', className].filter(Boolean).join(' ')

    return (
      <TabsPrimitive.Root
        ref={ref}
        value={value !== undefined ? String(value) : undefined}
        defaultValue={String(defaultValue)}
        onValueChange={(val) => onValueChange?.(Number(val))}
        className={rootClasses}
      >
        <TabsPrimitive.List className="cyber-tabs-list">
          {tabs.map((tab, index) => (
            <TabsPrimitive.Trigger
              key={tab.header}
              value={String(index)}
              className="cyber-tab-trigger"
            >
              {tab.header}
            </TabsPrimitive.Trigger>
          ))}
          <div className="cyber-tabs-indicator" />
        </TabsPrimitive.List>

        <div className="cyber-tabs-content-wrapper">{children}</div>
      </TabsPrimitive.Root>
    )
  },
)

CyberTabs.displayName = 'CyberTabs'

/** Individual tab content panel — use inside CyberTabs children */
export const CyberTabPanel = forwardRef<
  HTMLDivElement,
  { index: number; children?: ReactNode; className?: string }
>(({ index, children, className }, ref) => {
  const classes = ['cyber-tab-content', className].filter(Boolean).join(' ')
  return (
    <TabsPrimitive.Content ref={ref} value={String(index)} className={classes}>
      {children}
    </TabsPrimitive.Content>
  )
})

CyberTabPanel.displayName = 'CyberTabPanel'

import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { type ReactNode, forwardRef } from 'react'

import './CyberAccordion.css'

/* ─── CyberAccordion (root) ─── */

export interface CyberAccordionProps {
  /** Allow multiple items open at once */
  multiple?: boolean
  /** Default open item(s) */
  defaultValue?: string | string[]
  /** Allow collapsing all items (single mode only) */
  collapsible?: boolean
  /** Additional class */
  className?: string
  children?: ReactNode
}

export const CyberAccordion = forwardRef<HTMLDivElement, CyberAccordionProps>(
  ({ multiple = false, defaultValue, collapsible = true, className, children }, ref) => {
    const classes = ['cyber-accordion', className].filter(Boolean).join(' ')

    // Radix requires different type prop + defaultValue type for single vs multiple
    if (multiple) {
      return (
        <AccordionPrimitive.Root
          ref={ref}
          type="multiple"
          defaultValue={
            Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : undefined
          }
          className={classes}
        >
          {children}
        </AccordionPrimitive.Root>
      )
    }

    return (
      <AccordionPrimitive.Root
        ref={ref}
        type="single"
        defaultValue={typeof defaultValue === 'string' ? defaultValue : undefined}
        collapsible={collapsible}
        className={classes}
      >
        {children}
      </AccordionPrimitive.Root>
    )
  },
)

CyberAccordion.displayName = 'CyberAccordion'

/* ─── CyberAccordionItem ─── */

export interface CyberAccordionItemProps {
  /** Unique value for this item */
  value: string
  /** Header text (alternative to headerContent) */
  header?: string
  /** Custom header content (overrides header text) */
  headerContent?: ReactNode
  /** Additional class */
  className?: string
  children?: ReactNode
}

export const CyberAccordionItem = forwardRef<HTMLDivElement, CyberAccordionItemProps>(
  ({ value, header = '', headerContent, className, children }, ref) => {
    const classes = ['cyber-accordion-item', className].filter(Boolean).join(' ')

    return (
      <AccordionPrimitive.Item ref={ref} value={value} className={classes}>
        <AccordionPrimitive.Header className="cyber-accordion-header">
          <AccordionPrimitive.Trigger className="cyber-accordion-trigger">
            {headerContent ?? header}
            <svg
              className="cyber-accordion-chevron"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
        <AccordionPrimitive.Content className="cyber-accordion-content">
          <div className="cyber-accordion-content-inner">{children}</div>
        </AccordionPrimitive.Content>
      </AccordionPrimitive.Item>
    )
  },
)

CyberAccordionItem.displayName = 'CyberAccordionItem'

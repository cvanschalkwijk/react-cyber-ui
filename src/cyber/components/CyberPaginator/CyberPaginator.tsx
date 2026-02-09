import { forwardRef, useMemo } from 'react'

import './CyberPaginator.css'

export interface CyberPaginatorPageEvent {
  page: number
  first: number
  rows: number
}

export interface CyberPaginatorProps {
  /** Number of rows per page */
  rows: number
  /** Total number of records */
  totalRecords: number
  /** Index of the first record on current page (0-indexed) */
  first?: number
  /** Maximum number of page buttons to show */
  pageLinkSize?: number
  /** Callback when page changes */
  onPage?: (event: CyberPaginatorPageEvent) => void
  /** Additional class */
  className?: string
}

export const CyberPaginator = forwardRef<HTMLDivElement, CyberPaginatorProps>(
  ({ rows, totalRecords, first = 0, pageLinkSize = 5, onPage, className }, ref) => {
    const totalPages = useMemo(() => Math.ceil(totalRecords / rows) || 1, [totalRecords, rows])
    const currentPage = useMemo(() => Math.floor(first / rows), [first, rows])
    const firstRecord = totalRecords > 0 ? first + 1 : 0
    const lastRecord = Math.min(first + rows, totalRecords)

    const visiblePages = useMemo(() => {
      const pages: number[] = []
      const total = totalPages
      const current = currentPage

      if (total <= pageLinkSize) {
        for (let i = 0; i < total; i++) {
          pages.push(i)
        }
      } else {
        let start = Math.max(0, current - Math.floor(pageLinkSize / 2))
        let end = start + pageLinkSize - 1

        if (end >= total) {
          end = total - 1
          start = Math.max(0, end - pageLinkSize + 1)
        }

        for (let i = start; i <= end; i++) {
          pages.push(i)
        }
      }

      return pages
    }, [totalPages, currentPage, pageLinkSize])

    const goToPage = (page: number) => {
      if (page < 0 || page >= totalPages) return
      if (page === currentPage) return
      onPage?.({ page, first: page * rows, rows })
    }

    const classes = ['cyber-paginator', className].filter(Boolean).join(' ')

    return (
      <div ref={ref} className={classes}>
        <div className="cyber-paginator-info">
          <span className="text-neon-cyan/40 font-mono text-xs">
            {firstRecord}-{lastRecord} of {totalRecords}
          </span>
        </div>

        <div className="cyber-paginator-controls">
          {/* First page */}
          <button
            type="button"
            className="cyber-paginator-btn"
            disabled={currentPage === 0}
            onClick={() => goToPage(0)}
            title="First page"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Previous page */}
          <button
            type="button"
            className="cyber-paginator-btn"
            disabled={currentPage === 0}
            onClick={() => goToPage(currentPage - 1)}
            title="Previous page"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Page numbers */}
          <div className="cyber-paginator-pages">
            {visiblePages.map((page) => (
              <button
                key={page}
                type="button"
                className={`cyber-paginator-page${page === currentPage ? ' cyber-paginator-page--active' : ''}`}
                onClick={() => goToPage(page)}
              >
                {page + 1}
              </button>
            ))}
          </div>

          {/* Next page */}
          <button
            type="button"
            className="cyber-paginator-btn"
            disabled={currentPage === totalPages - 1}
            onClick={() => goToPage(currentPage + 1)}
            title="Next page"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Last page */}
          <button
            type="button"
            className="cyber-paginator-btn"
            disabled={currentPage === totalPages - 1}
            onClick={() => goToPage(totalPages - 1)}
            title="Last page"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 5l7 7-7 7M5 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    )
  },
)

CyberPaginator.displayName = 'CyberPaginator'

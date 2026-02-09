import { useEffect, useMemo, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const categories = [
  {
    path: 'buttons',
    label: 'Buttons',
    components: ['CyberButton', 'CyberIconButton'],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect x="3" y="8" width="18" height="8" rx="2" />
      </svg>
    ),
  },
  {
    path: 'inputs',
    label: 'Inputs',
    components: [
      'CyberInput',
      'CyberInputNumber',
      'CyberSelect',
      'CyberMultiSelect',
      'CyberCheckbox',
      'CyberToggle',
    ],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect x="3" y="6" width="18" height="12" rx="1" />
        <line x1="7" y1="12" x2="17" y2="12" />
      </svg>
    ),
  },
  {
    path: 'feedback',
    label: 'Feedback',
    components: ['CyberLoader', 'CyberProgressBar', 'CyberGauge', 'CyberMessage', 'CyberTag'],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <circle cx="12" cy="16" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    path: 'overlays',
    label: 'Overlays',
    components: ['CyberTooltip', 'CyberPopover', 'CyberModal'],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <rect x="7" y="7" width="10" height="10" rx="1" />
      </svg>
    ),
  },
  {
    path: 'data',
    label: 'Data Display',
    components: ['CyberIcon', 'CyberSparkline', 'GlitchText', 'GlitchPrice'],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
      </svg>
    ),
  },
  {
    path: 'layout',
    label: 'Layout',
    components: ['CyberCard', 'CyberTabs', 'CyberAccordion', 'CyberPaginator'],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
      </svg>
    ),
  },
  {
    path: 'date',
    label: 'Date & Time',
    components: ['CyberDatePicker'],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="16" y1="2" x2="16" y2="6" />
      </svg>
    ),
  },
]

export function ComponentsLayout() {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  const totalComponents = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.components.length, 0),
    [],
  )

  const isActive = (path: string) => {
    return (
      location.pathname === `/${path}` ||
      (location.pathname === '/' && path === 'buttons')
    )
  }

  const isComponentActive = (categoryPath: string, component: string) => {
    return isActive(categoryPath) && location.hash === `#${component}`
  }

  // Scroll to hash on navigation
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash])

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-72 bg-cyber-dark border-r border-neon-cyan/20 flex flex-col flex-shrink-0 relative">
        {/* Corner brackets */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neon-magenta/50" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neon-cyan/50" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neon-cyan/50" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neon-magenta/50" />

        {/* Header */}
        <div className="px-4 h-[72px] flex items-center border-b border-neon-cyan/20">
          <div>
            <span className="text-xl font-display tracking-wider neon-text-cyan">CYBER UI</span>
            <div className="text-[10px] text-neon-cyan/40 font-mono">REACT_COMPONENTS</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto pt-3 pb-1 px-3">
          <div className="px-2 py-1 text-xs text-neon-cyan/40 font-display tracking-widest uppercase mb-1 flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
            <span>Categories</span>
          </div>
          <ul className="space-y-0">
            {categories.map((category) => (
              <li key={category.path}>
                <Link
                  to={`/${category.path}`}
                  className={`block transition-all cursor-pointer border-l-2 ${
                    isActive(category.path)
                      ? 'bg-neon-cyan/10 border-neon-cyan'
                      : 'hover:bg-neon-cyan/5 border-transparent'
                  }`}
                >
                  <div
                    className={`flex items-center gap-3 px-3 py-1.5 text-xs font-mono transition-colors ${
                      isActive(category.path) ? 'text-neon-cyan' : 'text-neon-cyan/60'
                    }`}
                  >
                    <span className="w-4 h-4 flex items-center justify-center">
                      {category.icon}
                    </span>
                    <span className="uppercase tracking-wide">{category.label}</span>
                    <span
                      className={`ml-auto text-xs font-mono ${
                        isActive(category.path)
                          ? 'text-neon-cyan drop-shadow-[0_0_4px_#00ffff]'
                          : 'text-neon-cyan/40'
                      }`}
                    >
                      {category.components.length}
                    </span>
                  </div>
                </Link>
                <div className="pb-2 pl-5 pr-3">
                  {category.components.map((component) => (
                    <Link
                      key={component}
                      to={`/${category.path}#${component}`}
                      className={`block py-1 border-l pl-3 transition-colors ${
                        isComponentActive(category.path, component)
                          ? 'border-neon-magenta/50 text-neon-magenta'
                          : 'border-neon-cyan/20 hover:border-neon-cyan/40 text-neon-cyan/50 hover:text-neon-cyan/70'
                      }`}
                    >
                      <div className="text-[11px] font-mono">{component}</div>
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-neon-cyan/20">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-zinc-600 font-mono">
              {totalComponents} components
            </span>
            <span className="text-[10px] text-neon-cyan/30 font-mono">v1.0</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main ref={mainRef} className="flex-1 overflow-y-auto bg-zinc-950">
        <Outlet />
      </main>
    </div>
  )
}

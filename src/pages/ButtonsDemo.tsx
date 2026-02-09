import { useState } from 'react'

import { CyberButton, CyberIconButton } from '@/cyber'

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <polyline points="20,6 9,17 4,12" />
  </svg>
)

const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6m0 6v10M1 12h6m6 0h10" />
  </svg>
)

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <polyline points="3,6 5,6 6,20 18,20 19,6 21,6" />
    <line x1="8" y1="6" x2="8" y2="3" />
    <line x1="16" y1="6" x2="16" y2="3" />
    <line x1="10" y1="11" x2="10" y2="16" />
    <line x1="14" y1="11" x2="14" y2="16" />
  </svg>
)

const WarningIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 2L2 22h20L12 2z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <circle cx="12" cy="17" r="1" fill="currentColor" />
  </svg>
)

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
  </svg>
)

const SaveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17,21 17,13 7,13 7,21" />
    <polyline points="7,3 7,8 15,8" />
  </svg>
)

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
)

export function ButtonsDemo() {
  const [iconButtonActive, setIconButtonActive] = useState(false)

  return (
    <div className="p-8">
      <h1 className="text-2xl font-display text-neon-cyan mb-2 uppercase tracking-wider">
        Buttons
      </h1>
      <p className="text-sm text-zinc-500 font-mono mb-8">Interactive button components</p>

      {/* CyberButton Section */}
      <section id="CyberButton" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberButton
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Variants</h3>
          <div className="flex flex-wrap gap-4 mb-6">
            <CyberButton variant="cyan">Cyan</CyberButton>
            <CyberButton variant="amber">Amber</CyberButton>
            <CyberButton variant="magenta">Magenta</CyberButton>
            <CyberButton variant="green">Green</CyberButton>
            <CyberButton variant="ghost">Ghost</CyberButton>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Sizes</h3>
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <CyberButton size="sm">Small</CyberButton>
            <CyberButton size="md">Medium</CyberButton>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">States</h3>
          <div className="flex flex-wrap gap-4">
            <CyberButton loading loadingText="Processing">
              Loading
            </CyberButton>
            <CyberButton disabled>Disabled</CyberButton>
          </div>
        </div>
      </section>

      {/* CyberIconButton Section */}
      <section id="CyberIconButton" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberIconButton
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Variants (Design System)</h3>
          <div className="flex flex-wrap items-center gap-4 mb-2">
            <CyberIconButton variant="green">
              <CheckIcon />
            </CyberIconButton>
            <span className="text-xs font-mono text-neon-green/70">
              Green = Primary (Save, Confirm, Add)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 mb-2">
            <CyberIconButton variant="cyan">
              <SettingsIcon />
            </CyberIconButton>
            <span className="text-xs font-mono text-neon-cyan/70">
              Cyan = Neutral (Settings, Navigation, Toggle)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 mb-2">
            <CyberIconButton variant="magenta">
              <TrashIcon />
            </CyberIconButton>
            <span className="text-xs font-mono text-neon-magenta/70">
              Magenta = Destructive (Delete, Remove, Cancel)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 mb-2">
            <CyberIconButton variant="amber">
              <WarningIcon />
            </CyberIconButton>
            <span className="text-xs font-mono text-neon-amber/70">
              Amber = Warning (Caution, Alert)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <CyberIconButton variant="ghost">
              <CloseIcon />
            </CyberIconButton>
            <span className="text-xs font-mono text-zinc-400">
              Ghost = Secondary (Close, Dismiss)
            </span>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Sizes</h3>
          <div className="flex flex-wrap items-end gap-4 mb-6">
            {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
              <div key={size} className="text-center">
                <CyberIconButton size={size}>
                  <PlusIcon />
                </CyberIconButton>
                <p className="text-xs text-neon-cyan/50 mt-2 font-mono">{size}</p>
              </div>
            ))}
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">With Labels</h3>
          <div className="flex flex-wrap gap-4 mb-6">
            <CyberIconButton
              label="Indicators"
              active={iconButtonActive}
              onClick={() => setIconButtonActive(!iconButtonActive)}
            >
              <ChartIcon />
            </CyberIconButton>
            <CyberIconButton variant="green" label="Save">
              <SaveIcon />
            </CyberIconButton>
            <CyberIconButton variant="magenta" label="Delete">
              <TrashIcon />
            </CyberIconButton>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">States</h3>
          <div className="flex flex-wrap items-center gap-4">
            <div className="text-center">
              <CyberIconButton active>
                <ClockIcon />
              </CyberIconButton>
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">Active</p>
            </div>
            <div className="text-center">
              <CyberIconButton active variant="green">
                <CheckIcon />
              </CyberIconButton>
              <p className="text-xs text-neon-green/50 mt-2 font-mono">Active Green</p>
            </div>
            <div className="text-center">
              <CyberIconButton loading>
                <PlusIcon />
              </CyberIconButton>
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">Loading</p>
            </div>
            <div className="text-center">
              <CyberIconButton disabled>
                <PlusIcon />
              </CyberIconButton>
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">Disabled</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

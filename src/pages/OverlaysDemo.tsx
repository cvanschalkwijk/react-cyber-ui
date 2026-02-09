import { useState } from 'react'

import { CyberButton, CyberModal, CyberPopover, CyberTooltip } from '@/cyber'

export function OverlaysDemo() {
  const [modalCyan, setModalCyan] = useState(false)
  const [modalMagenta, setModalMagenta] = useState(false)
  const [modalWide, setModalWide] = useState(false)
  const [modalNonDismissable, setModalNonDismissable] = useState(false)
  const [modalWithFooter, setModalWithFooter] = useState(false)

  return (
    <div className="p-8">
      <h1 className="text-2xl font-display text-neon-cyan mb-2 uppercase tracking-wider">
        Overlays
      </h1>
      <p className="text-sm text-zinc-500 font-mono mb-8">Tooltips, popovers, and modal dialogs</p>

      {/* CyberTooltip Section */}
      <section id="CyberTooltip" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberTooltip
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Positions</h3>
          <div className="flex flex-wrap items-center gap-6 mb-6">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <CyberTooltip key={side} content={`Tooltip on ${side}`} side={side}>
                <button
                  type="button"
                  className="px-4 py-2 text-xs font-mono border border-neon-cyan/40 text-neon-cyan/70 hover:text-neon-cyan hover:border-neon-cyan transition-colors capitalize"
                >
                  {side}
                </button>
              </CyberTooltip>
            ))}
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Variants</h3>
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <CyberTooltip content="Magenta variant (default)" variant="magenta">
              <button
                type="button"
                className="px-4 py-2 text-xs font-mono border border-neon-magenta/40 text-neon-magenta/70 hover:text-neon-magenta hover:border-neon-magenta transition-colors"
              >
                Magenta
              </button>
            </CyberTooltip>
            <CyberTooltip content="Cyan variant" variant="cyan">
              <button
                type="button"
                className="px-4 py-2 text-xs font-mono border border-neon-cyan/40 text-neon-cyan/70 hover:text-neon-cyan hover:border-neon-cyan transition-colors"
              >
                Cyan
              </button>
            </CyberTooltip>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Rich Content</h3>
          <div className="flex flex-wrap items-center gap-6">
            <CyberTooltip
              content={
                <div className="space-y-1">
                  <p className="font-mono text-xs font-bold">AAPL — Apple Inc.</p>
                  <p className="text-xs opacity-70">$185.42 (+1.23%)</p>
                  <p className="text-xs opacity-50">Vol: 52.4M</p>
                </div>
              }
              variant="cyan"
            >
              <button
                type="button"
                className="px-4 py-2 text-xs font-mono border border-neon-cyan/40 text-neon-cyan/70 hover:text-neon-cyan hover:border-neon-cyan transition-colors"
              >
                Hover for stock info
              </button>
            </CyberTooltip>
          </div>
        </div>
      </section>

      {/* CyberPopover Section */}
      <section id="CyberPopover" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberPopover
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Variants</h3>
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <CyberPopover
              variant="cyan"
              content={
                <div className="space-y-2 p-1">
                  <div className="text-xs font-mono text-neon-cyan/80 uppercase tracking-wider mb-2">
                    Actions
                  </div>
                  {['View Details', 'Edit Screen', 'Duplicate', 'Delete'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="block w-full text-left px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-neon-cyan hover:bg-neon-cyan/10 transition-colors rounded"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              }
            >
              <button
                type="button"
                className="px-4 py-2 text-xs font-mono border border-neon-cyan/40 text-neon-cyan/70 hover:text-neon-cyan hover:border-neon-cyan transition-colors"
              >
                Cyan Popover
              </button>
            </CyberPopover>

            <CyberPopover
              variant="magenta"
              content={
                <div className="space-y-2 p-1">
                  <div className="text-xs font-mono text-neon-magenta/80 uppercase tracking-wider mb-2">
                    Filters
                  </div>
                  {['Market Cap &gt; $1B', 'Volume &gt; 1M', 'Price &gt; $10', 'RSI &lt; 30'].map(
                    (item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono text-zinc-300"
                      >
                        <div className="w-3 h-3 border border-neon-magenta/40 rounded-sm" />
                        {item}
                      </div>
                    ),
                  )}
                </div>
              }
            >
              <button
                type="button"
                className="px-4 py-2 text-xs font-mono border border-neon-magenta/40 text-neon-magenta/70 hover:text-neon-magenta hover:border-neon-magenta transition-colors"
              >
                Magenta Popover
              </button>
            </CyberPopover>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Side Positions</h3>
          <div className="flex flex-wrap items-center gap-6">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <CyberPopover
                key={side}
                side={side}
                content={
                  <div className="p-2 text-xs font-mono text-zinc-300">Popover on {side}</div>
                }
              >
                <button
                  type="button"
                  className="px-4 py-2 text-xs font-mono border border-neon-cyan/40 text-neon-cyan/70 hover:text-neon-cyan hover:border-neon-cyan transition-colors capitalize"
                >
                  {side}
                </button>
              </CyberPopover>
            ))}
          </div>
        </div>
      </section>

      {/* CyberModal Section */}
      <section id="CyberModal" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberModal
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Variants</h3>
          <div className="flex flex-wrap gap-4 mb-6">
            <CyberButton variant="cyan" size="sm" onClick={() => setModalCyan(true)}>
              Cyan Modal
            </CyberButton>
            <CyberModal
              open={modalCyan}
              onOpenChange={setModalCyan}
              title="System Status"
              variant="cyan"
              terminalPath="SCRANNR://SYSTEM/STATUS"
            >
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">CPU Usage</span>
                  <span className="text-neon-green font-mono">42%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Memory</span>
                  <span className="text-neon-cyan font-mono">8.2 GB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Active Streams</span>
                  <span className="text-neon-amber font-mono">127</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Status</span>
                  <span className="text-neon-green font-mono">ONLINE</span>
                </div>
              </div>
            </CyberModal>

            <CyberButton variant="magenta" size="sm" onClick={() => setModalMagenta(true)}>
              Magenta Modal
            </CyberButton>
            <CyberModal
              open={modalMagenta}
              onOpenChange={setModalMagenta}
              title="Danger Zone"
              variant="magenta"
              terminalPath="SCRANNR://SETTINGS/DANGER"
            >
              <p className="text-sm text-zinc-400">
                This action cannot be undone. This will permanently delete the screen and all
                associated data.
              </p>
            </CyberModal>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Wide Size</h3>
          <div className="flex flex-wrap gap-4 mb-6">
            <CyberButton variant="cyan" size="sm" onClick={() => setModalWide(true)}>
              Wide Modal (xl)
            </CyberButton>
            <CyberModal
              open={modalWide}
              onOpenChange={setModalWide}
              title="Screen Results"
              variant="cyan"
              size="wide"
              maxWidth="xl"
              terminalPath="SCRANNR://SCREENS/RESULTS"
            >
              <div className="space-y-3">
                <p className="text-sm text-zinc-400 mb-4">
                  Wide modals are useful for data tables and detailed views.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {['AAPL', 'MSFT', 'GOOGL'].map((ticker) => (
                    <div
                      key={ticker}
                      className="p-3 border border-neon-cyan/20 rounded text-center"
                    >
                      <span className="text-neon-cyan font-mono text-sm">{ticker}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CyberModal>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">With Footer</h3>
          <div className="flex flex-wrap gap-4 mb-6">
            <CyberButton variant="green" size="sm" onClick={() => setModalWithFooter(true)}>
              Modal with Footer
            </CyberButton>
            <CyberModal
              open={modalWithFooter}
              onOpenChange={setModalWithFooter}
              title="Confirm Action"
              variant="green"
              terminalPath="SCRANNR://CONFIRM"
              footer={
                <div className="flex gap-2 justify-end">
                  <CyberButton variant="ghost" size="sm" onClick={() => setModalWithFooter(false)}>
                    Cancel
                  </CyberButton>
                  <CyberButton variant="green" size="sm" onClick={() => setModalWithFooter(false)}>
                    Confirm
                  </CyberButton>
                </div>
              }
            >
              <p className="text-sm text-zinc-400">
                Are you sure you want to save this screen? The criteria will be applied to your
                portfolio immediately.
              </p>
            </CyberModal>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Non-Dismissable</h3>
          <div className="flex flex-wrap gap-4">
            <CyberButton variant="amber" size="sm" onClick={() => setModalNonDismissable(true)}>
              Non-Dismissable
            </CyberButton>
            <CyberModal
              open={modalNonDismissable}
              onOpenChange={setModalNonDismissable}
              title="Processing"
              variant="amber"
              terminalPath="SCRANNR://PROCESSING"
              dismissable={false}
              footer={
                <div className="flex justify-end">
                  <CyberButton
                    variant="amber"
                    size="sm"
                    onClick={() => setModalNonDismissable(false)}
                  >
                    Dismiss
                  </CyberButton>
                </div>
              }
            >
              <p className="text-sm text-zinc-400">
                This modal cannot be closed by clicking outside or pressing Escape. Only the button
                below will close it.
              </p>
            </CyberModal>
          </div>
        </div>
      </section>
    </div>
  )
}

import { useState } from 'react'

import { CyberGauge, CyberLoader, CyberMessage, CyberProgressBar, CyberTag } from '@/cyber'

export function FeedbackDemo() {
  // Progress bar demo
  const [progressValue, setProgressValue] = useState(65)

  // Gauge demo
  const [gaugeValue, setGaugeValue] = useState(65)
  const [portfolioReturn, setPortfolioReturn] = useState(23.5)
  const [winRate, setWinRate] = useState(68)
  const [riskScore, setRiskScore] = useState(42)

  const riskZones = [
    { start: 0, end: 30, variant: 'green' },
    { start: 30, end: 70, variant: 'amber' },
    { start: 70, end: 100, variant: 'red' },
  ]

  return (
    <div className="p-8">
      <h1 className="text-2xl font-display text-neon-cyan mb-2 uppercase tracking-wider">
        Feedback
      </h1>
      <p className="text-sm text-zinc-500 font-mono mb-8">
        Loading states, progress indicators, and status messages
      </p>

      {/* CyberLoader Section */}
      <section id="CyberLoader" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberLoader
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <div className="flex items-center gap-4">
            <span className="text-neon-cyan/70 font-mono text-sm">Loading data</span>
            <CyberLoader />
          </div>
        </div>
      </section>

      {/* CyberProgressBar Section */}
      <section id="CyberProgressBar" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberProgressBar
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Progress Control</h3>
          <div className="flex items-center gap-4 mb-6">
            <input
              type="range"
              min={0}
              max={100}
              value={progressValue}
              onChange={(e) => setProgressValue(Number(e.target.value))}
              className="w-64 accent-neon-cyan"
            />
            <span className="font-mono text-neon-cyan">{progressValue}%</span>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Horizontal (Default)</h3>
          <div className="space-y-4 mb-8">
            <CyberProgressBar value={progressValue} variant="cyan" showLabel label="CYAN" />
            <CyberProgressBar value={progressValue} variant="magenta" showLabel label="MAGENTA" />
            <CyberProgressBar value={progressValue} variant="green" showLabel label="GREEN" />
            <CyberProgressBar value={progressValue} variant="amber" showLabel label="AMBER" />
            <CyberProgressBar value={progressValue} variant="gradient" showLabel label="GRADIENT" />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Vertical Tics</h3>
          <div className="space-y-4 mb-8">
            <CyberProgressBar
              value={progressValue}
              variant="cyan"
              vertical
              showLabel
              label="CYAN TICS"
            />
            <CyberProgressBar
              value={progressValue}
              variant="magenta"
              vertical
              showLabel
              label="MAGENTA TICS"
            />
            <CyberProgressBar
              value={progressValue}
              variant="gradient"
              vertical
              showLabel
              label="GRADIENT TICS"
            />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Sizes</h3>
          <div className="space-y-4 mb-8">
            <div>
              <span className="text-xs font-mono text-zinc-500 mb-1 block">Small</span>
              <CyberProgressBar value={progressValue} variant="cyan" size="sm" />
            </div>
            <div>
              <span className="text-xs font-mono text-zinc-500 mb-1 block">Medium</span>
              <CyberProgressBar value={progressValue} variant="cyan" size="md" />
            </div>
            <div>
              <span className="text-xs font-mono text-zinc-500 mb-1 block">Large</span>
              <CyberProgressBar value={progressValue} variant="cyan" size="lg" />
            </div>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Indeterminate Mode (Loading)</h3>
          <div className="space-y-4">
            <div>
              <span className="text-xs font-mono text-zinc-500 mb-1 block">
                Default (Cyan - Magenta Gradient)
              </span>
              <CyberProgressBar mode="indeterminate" size="sm" />
            </div>
            <div>
              <span className="text-xs font-mono text-zinc-500 mb-1 block">Magenta</span>
              <CyberProgressBar mode="indeterminate" variant="magenta" size="sm" />
            </div>
            <div>
              <span className="text-xs font-mono text-zinc-500 mb-1 block">Green</span>
              <CyberProgressBar mode="indeterminate" variant="green" size="sm" />
            </div>
            <div>
              <span className="text-xs font-mono text-zinc-500 mb-1 block">Extra Small</span>
              <CyberProgressBar mode="indeterminate" size="xs" />
            </div>
          </div>
        </div>
      </section>

      {/* CyberGauge Section */}
      <section id="CyberGauge" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberGauge
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Gauge Types</h3>
          <div className="flex flex-wrap gap-8 mb-8">
            <div className="text-center">
              <CyberGauge
                value={gaugeValue}
                type="circular"
                variant="cyan"
                size="md"
                suffix="%"
                label="CIRCULAR"
              />
            </div>
            <div className="text-center">
              <CyberGauge
                value={gaugeValue}
                type="semi"
                variant="cyan"
                size="md"
                suffix="%"
                label="SEMI"
              />
            </div>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Color Variants</h3>
          <div className="flex flex-wrap gap-6 mb-8">
            <CyberGauge value={75} variant="cyan" size="sm" suffix="%" label="CYAN" />
            <CyberGauge value={75} variant="magenta" size="sm" suffix="%" label="MAGENTA" />
            <CyberGauge value={75} variant="green" size="sm" suffix="%" label="GREEN" />
            <CyberGauge value={75} variant="amber" size="sm" suffix="%" label="AMBER" />
            <CyberGauge value={75} variant="red" size="sm" suffix="%" label="RED" />
            <CyberGauge value={75} variant="gradient" size="sm" suffix="%" label="GRADIENT" />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Sizes</h3>
          <div className="flex flex-wrap items-end gap-6 mb-8">
            <div className="text-center">
              <CyberGauge value={gaugeValue} size="sm" suffix="%" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">sm</p>
            </div>
            <div className="text-center">
              <CyberGauge value={gaugeValue} size="md" suffix="%" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">md</p>
            </div>
            <div className="text-center">
              <CyberGauge value={gaugeValue} size="lg" suffix="%" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">lg</p>
            </div>
            <div className="text-center">
              <CyberGauge value={gaugeValue} size="xl" suffix="%" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">xl</p>
            </div>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Performance Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center p-4 border border-neon-cyan/20 rounded">
              <CyberGauge
                value={portfolioReturn}
                min={-20}
                max={50}
                type="semi"
                variant={portfolioReturn >= 0 ? 'green' : 'red'}
                size="lg"
                showSign
                suffix="%"
                label="PORTFOLIO RETURN"
              />
              <p className="text-xs text-zinc-500 mt-2 font-mono">Range: -20% to +50%</p>
            </div>

            <div className="text-center p-4 border border-neon-cyan/20 rounded">
              <CyberGauge
                value={winRate}
                type="circular"
                variant="cyan"
                size="lg"
                showTicks
                tickCount={10}
                suffix="%"
                label="WIN RATE"
              />
              <p className="text-xs text-zinc-500 mt-2 font-mono">0-100% with ticks</p>
            </div>

            <div className="text-center p-4 border border-neon-cyan/20 rounded">
              <CyberGauge
                value={riskScore}
                type="circular"
                size="lg"
                showNeedle
                zones={riskZones}
                label="RISK SCORE"
              />
              <p className="text-xs text-zinc-500 mt-2 font-mono">Color zones with needle</p>
            </div>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Interactive Control</h3>
          <div className="flex items-center gap-4 mb-4">
            <input
              type="range"
              min={0}
              max={100}
              value={gaugeValue}
              onChange={(e) => setGaugeValue(Number(e.target.value))}
              className="w-64 accent-neon-cyan"
            />
            <span className="font-mono text-neon-cyan">{gaugeValue}%</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <label className="block">
              <span className="text-xs font-mono text-zinc-500 block mb-1">Portfolio Return</span>
              <input
                type="range"
                min={-20}
                max={50}
                step={0.5}
                value={portfolioReturn}
                onChange={(e) => setPortfolioReturn(Number(e.target.value))}
                className="w-full accent-neon-green"
              />
            </label>
            <label className="block">
              <span className="text-xs font-mono text-zinc-500 block mb-1">Win Rate</span>
              <input
                type="range"
                min={0}
                max={100}
                value={winRate}
                onChange={(e) => setWinRate(Number(e.target.value))}
                className="w-full accent-neon-cyan"
              />
            </label>
            <label className="block">
              <span className="text-xs font-mono text-zinc-500 block mb-1">Risk Score</span>
              <input
                type="range"
                min={0}
                max={100}
                value={riskScore}
                onChange={(e) => setRiskScore(Number(e.target.value))}
                className="w-full accent-neon-amber"
              />
            </label>
          </div>
        </div>
      </section>

      {/* CyberMessage Section */}
      <section id="CyberMessage" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberMessage
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Severity Levels</h3>
          <div className="space-y-4">
            <CyberMessage severity="info">
              System initialized. All modules loaded successfully.
            </CyberMessage>
            <CyberMessage severity="success">
              Operation completed. Data synchronized across all nodes.
            </CyberMessage>
            <CyberMessage severity="warn">
              Resource usage approaching threshold. Consider scaling.
            </CyberMessage>
            <CyberMessage severity="error">
              Connection failed. Unable to reach remote server.
            </CyberMessage>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mt-6 mb-4">Closable Messages</h3>
          <div className="space-y-4">
            <CyberMessage severity="info" closable>
              This message can be dismissed by clicking the X button.
            </CyberMessage>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mt-6 mb-4">Without Icon</h3>
          <div className="space-y-4">
            <CyberMessage severity="success" icon={false}>
              Minimal message without icon prefix.
            </CyberMessage>
          </div>
        </div>
      </section>

      {/* CyberTag Section */}
      <section id="CyberTag" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberTag
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Severities</h3>
          <div className="flex flex-wrap gap-3 mb-6">
            <CyberTag severity="info">Info</CyberTag>
            <CyberTag severity="success">Success</CyberTag>
            <CyberTag severity="warn">Warning</CyberTag>
            <CyberTag severity="danger">Danger</CyberTag>
            <CyberTag severity="secondary">Secondary</CyberTag>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Rounded</h3>
          <div className="flex flex-wrap gap-3 mb-6">
            <CyberTag severity="info" rounded>
              Info
            </CyberTag>
            <CyberTag severity="success" rounded>
              Success
            </CyberTag>
            <CyberTag severity="warn" rounded>
              Warning
            </CyberTag>
            <CyberTag severity="danger" rounded>
              Danger
            </CyberTag>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Use Cases</h3>
          <div className="flex flex-wrap gap-3">
            <CyberTag severity="success">BULLISH</CyberTag>
            <CyberTag severity="danger">BEARISH</CyberTag>
            <CyberTag severity="info">PENDING</CyberTag>
            <CyberTag severity="warn">VOLATILE</CyberTag>
            <CyberTag severity="secondary">INACTIVE</CyberTag>
          </div>
        </div>
      </section>
    </div>
  )
}

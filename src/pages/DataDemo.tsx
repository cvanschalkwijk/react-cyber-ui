import { useState } from 'react'

import { CyberIcon, CyberSparkline, GlitchPrice, GlitchText } from '@/cyber'

const sparklineData = [10, 15, 12, 25, 20, 30, 28, 35, 32, 40, 38, 45, 42, 50, 48, 55, 52, 60]
const sparklineVolatile = [50, 20, 65, 15, 70, 25, 80, 10, 90, 30, 85, 40, 75, 55, 95, 35, 60, 45]
const sparklineFlat = [50, 51, 49, 50, 52, 48, 50, 51, 49, 50, 51, 49, 50, 52, 48, 50, 51, 49]

export function DataDemo() {
  const [glitchValue1, setGlitchValue1] = useState(12345)
  const [glitchValue2, setGlitchValue2] = useState(98.76)
  const [glitchTextValue, setGlitchTextValue] = useState('AAPL')

  const [priceLarge, setPriceLarge] = useState(52847)
  const [priceMedium, setPriceMedium] = useState(185.42)
  const [priceSmall, setPriceSmall] = useState(0.0023)

  const glitchTextOptions = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA']

  const randomizeGlitchValues = () => {
    setGlitchValue1(Math.floor(Math.random() * 99999) + 1)
    setGlitchValue2(Math.round(Math.random() * 999 * 100) / 100)
    setGlitchTextValue(glitchTextOptions[Math.floor(Math.random() * glitchTextOptions.length)])
  }

  const randomizePrices = () => {
    setPriceLarge(Math.floor(Math.random() * 100000) + 1000)
    setPriceMedium(Math.round((Math.random() * 998 + 1) * 100) / 100)
    setPriceSmall(Math.round(Math.random() * 10000) / 10000000)
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-display text-neon-cyan mb-2 uppercase tracking-wider">
        Data Display
      </h1>
      <p className="text-sm text-zinc-500 font-mono mb-8">
        Charts, icons, and animated text components
      </p>

      {/* CyberIcon Section */}
      <section id="CyberIcon" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberIcon
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Sizes (with fallback)</h3>
          <div className="flex items-end gap-6">
            {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
              <div key={size} className="text-center">
                <CyberIcon
                  src="https://invalid-url.example.com/broken.png"
                  size={size}
                  alt="Fallback"
                />
                <p className="text-xs text-neon-cyan/50 mt-2 font-mono">{size}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CyberSparkline Section */}
      <section id="CyberSparkline" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberSparkline
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Default (Cyan → Magenta)</h3>
          <div className="mb-6">
            <CyberSparkline data={sparklineData} height={60} />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Color Variants</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <p className="text-xs text-neon-green/50 font-mono mb-2">Green</p>
              <CyberSparkline
                data={sparklineData}
                height={50}
                lineColorStart="#00ff88"
                lineColorEnd="#00ff88"
              />
            </div>
            <div>
              <p className="text-xs text-neon-amber/50 font-mono mb-2">Amber</p>
              <CyberSparkline
                data={sparklineVolatile}
                height={50}
                lineColorStart="#ffaa00"
                lineColorEnd="#ffaa00"
              />
            </div>
            <div>
              <p className="text-xs text-neon-magenta/50 font-mono mb-2">Magenta</p>
              <CyberSparkline
                data={sparklineFlat}
                height={50}
                lineColorStart="#ff00ff"
                lineColorEnd="#ff00ff"
              />
            </div>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Without Area Fill</h3>
          <div className="mb-6">
            <CyberSparkline data={sparklineVolatile} height={50} showAreaFill={false} />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">With Endpoint Dots</h3>
          <div className="mb-6">
            <CyberSparkline data={sparklineData} height={50} showEndpointDots />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Without Spark Animation</h3>
          <div>
            <CyberSparkline data={sparklineData} height={50} showSpark={false} />
          </div>
        </div>
      </section>

      {/* GlitchText Section */}
      <section id="GlitchText" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          GlitchText
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <p className="text-sm text-neon-cyan/70 font-mono mb-4">
            Text that glitches when values change. Click button to update values:
          </p>
          <div className="mb-6">
            <button
              type="button"
              onClick={randomizeGlitchValues}
              className="glitch-btn glitch-btn-cyan px-4 py-2 text-xs"
              data-text="Randomize Values"
            >
              <span className="btn-text">Randomize Values</span>
            </button>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Colors</h3>
          <div className="flex flex-wrap items-center gap-8 mb-6">
            <div className="text-center">
              <GlitchText value={String(glitchValue1)} color="cyan" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">cyan</p>
            </div>
            <div className="text-center">
              <GlitchText value={String(glitchValue2)} color="magenta" />
              <p className="text-xs text-neon-magenta/50 mt-2 font-mono">magenta</p>
            </div>
            <div className="text-center">
              <GlitchText value={String(glitchValue1)} color="green" />
              <p className="text-xs text-neon-green/50 mt-2 font-mono">green</p>
            </div>
            <div className="text-center">
              <GlitchText value={String(glitchValue2)} color="amber" />
              <p className="text-xs text-neon-amber/50 mt-2 font-mono">amber</p>
            </div>
            <div className="text-center">
              <GlitchText value={String(glitchValue1)} color="red" />
              <p className="text-xs text-neon-red/50 mt-2 font-mono">red</p>
            </div>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Sizes</h3>
          <div className="flex flex-wrap items-end gap-8 mb-6">
            <div className="text-center">
              <GlitchText value={String(glitchValue1)} size="sm" color="cyan" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">sm</p>
            </div>
            <div className="text-center">
              <GlitchText value={String(glitchValue1)} size="md" color="cyan" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">md</p>
            </div>
            <div className="text-center">
              <GlitchText value={String(glitchValue1)} size="lg" color="cyan" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">lg</p>
            </div>
            <div className="text-center">
              <GlitchText value={String(glitchValue1)} size="xl" color="cyan" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">xl</p>
            </div>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">String Values</h3>
          <div className="flex flex-wrap items-center gap-8">
            <GlitchText value={glitchTextValue} size="lg" color="magenta" />
          </div>
        </div>
      </section>

      {/* GlitchPrice Section */}
      <section id="GlitchPrice" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          GlitchPrice
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <p className="text-sm text-neon-cyan/70 font-mono mb-4">
            Formatted price display with glitch animation. Click to change prices:
          </p>
          <div className="mb-6">
            <button
              type="button"
              onClick={randomizePrices}
              className="glitch-btn glitch-btn-cyan px-4 py-2 text-xs"
              data-text="Randomize Prices"
            >
              <span className="btn-text">Randomize Prices</span>
            </button>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">
            Different Price Ranges (Auto-formatted)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 border border-neon-cyan/20 rounded">
              <p className="text-xs text-neon-cyan/50 font-mono mb-2">Large (&gt;$1000)</p>
              <GlitchPrice price={priceLarge} size="lg" />
            </div>
            <div className="text-center p-4 border border-neon-cyan/20 rounded">
              <p className="text-xs text-neon-cyan/50 font-mono mb-2">Medium ($1-$999)</p>
              <GlitchPrice price={priceMedium} size="lg" />
            </div>
            <div className="text-center p-4 border border-neon-cyan/20 rounded">
              <p className="text-xs text-neon-cyan/50 font-mono mb-2">Small (&lt;$1)</p>
              <GlitchPrice price={priceSmall} size="lg" />
            </div>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Sizes</h3>
          <div className="flex flex-wrap items-end gap-8">
            <div className="text-center">
              <GlitchPrice price={priceMedium} size="sm" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">sm</p>
            </div>
            <div className="text-center">
              <GlitchPrice price={priceMedium} size="md" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">md</p>
            </div>
            <div className="text-center">
              <GlitchPrice price={priceMedium} size="lg" />
              <p className="text-xs text-neon-cyan/50 mt-2 font-mono">lg</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

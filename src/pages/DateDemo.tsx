import { useState } from 'react'

import { CyberDatePicker, type CyberDateRange } from '@/cyber'

export function DateDemo() {
  const [singleDate, setSingleDate] = useState<Date | null>(null)
  const [rangeValue, setRangeValue] = useState<CyberDateRange | null>(null)

  return (
    <div className="p-8">
      <h1 className="text-2xl font-display text-neon-cyan mb-2 uppercase tracking-wider">
        Date &amp; Time
      </h1>
      <p className="text-sm text-zinc-500 font-mono mb-8">Date picker components</p>

      {/* CyberDatePicker Section */}
      <section id="CyberDatePicker" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberDatePicker
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Single Date</h3>
          <div className="max-w-xs mb-2">
            <CyberDatePicker mode="single" value={singleDate} onChange={setSingleDate} />
          </div>
          <p className="text-xs text-neon-cyan/50 font-mono mb-8">
            Selected: {singleDate ? singleDate.toLocaleDateString() : 'None'}
          </p>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Date Range (with Presets)</h3>
          <div className="max-w-xs mb-2">
            <CyberDatePicker
              mode="range"
              rangeValue={rangeValue}
              onRangeChange={setRangeValue}
              placeholder="Select date range"
              showPresets
            />
          </div>
          <p className="text-xs text-neon-cyan/50 font-mono mb-8">
            Range:{' '}
            {rangeValue?.start && rangeValue?.end
              ? `${rangeValue.start.toLocaleDateString()} – ${rangeValue.end.toLocaleDateString()}`
              : rangeValue?.start
                ? `${rangeValue.start.toLocaleDateString()} – ...`
                : 'None'}
          </p>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Disabled</h3>
          <div className="max-w-xs">
            <CyberDatePicker mode="single" disabled placeholder="Disabled picker" />
          </div>
        </div>
      </section>
    </div>
  )
}

import { useState } from 'react'

import {
  CyberCheckbox,
  CyberInput,
  CyberInputNumber,
  CyberMultiSelect,
  CyberSelect,
  CyberToggle,
} from '@/cyber'

const selectOptions = ['Option 1', 'Option 2', 'Option 3', 'Option 4']
const selectObjectOptions = [
  { name: 'United States', code: 'US' },
  { name: 'Canada', code: 'CA' },
  { name: 'United Kingdom', code: 'UK' },
  { name: 'Germany', code: 'DE' },
]
const multiSelectOptions = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon']
const multiSelectObjectOptions = [
  { name: 'React', id: 'react' },
  { name: 'Vue', id: 'vue' },
  { name: 'Angular', id: 'angular' },
  { name: 'Svelte', id: 'svelte' },
]

export function InputsDemo() {
  // CyberInput state
  const [inputCyan, setInputCyan] = useState('')
  const [inputMagenta, setInputMagenta] = useState('')
  const [inputGreen, setInputGreen] = useState('')
  const [inputAmber, setInputAmber] = useState('')
  const [inputWithSlots, setInputWithSlots] = useState('')
  const [inputBorderFocus, setInputBorderFocus] = useState('')

  // CyberInputNumber state
  const [inputNumberValue, setInputNumberValue] = useState<number | null>(42)
  const [inputNumberDecimal, setInputNumberDecimal] = useState<number | null>(12.3456)
  const [inputNumberMinMax, setInputNumberMinMax] = useState<number | null>(50)

  // CyberSelect state
  const [selectValue, setSelectValue] = useState<string | undefined>(undefined)
  const [selectObjectValue, setSelectObjectValue] = useState<string | undefined>(undefined)

  // CyberMultiSelect state
  const [multiSelectValue, setMultiSelectValue] = useState<string[]>([])
  const [multiSelectObjectValue, setMultiSelectObjectValue] = useState<string[]>([])

  // CyberCheckbox state
  const [checkboxBasic, setCheckboxBasic] = useState(false)
  const [checkboxChecked, setCheckboxChecked] = useState(true)
  const [checkboxDisabled] = useState(false)
  const [features, setFeatures] = useState({
    darkMode: true,
    notifications: false,
    analytics: true,
  })

  // CyberToggle state
  const [activeTimeframe, setActiveTimeframe] = useState('1d')

  const activeFeatures = Object.entries(features)
    .filter(([, v]) => v)
    .map(([k]) => k)
    .join(', ')

  const selectedObjectLabel = selectObjectValue
    ? selectObjectOptions.find((o) => JSON.stringify(o) === selectObjectValue)?.name
    : null
  const selectedObjectCode = selectObjectValue
    ? selectObjectOptions.find((o) => JSON.stringify(o) === selectObjectValue)?.code
    : null

  return (
    <div className="p-8">
      <h1 className="text-2xl font-display text-neon-cyan mb-2 uppercase tracking-wider">Inputs</h1>
      <p className="text-sm text-zinc-500 font-mono mb-8">Form input components</p>

      {/* CyberInput Section */}
      <section id="CyberInput" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberInput
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CyberInput
              value={inputCyan}
              onChange={(e) => setInputCyan(e.target.value)}
              label="Cyan Input"
              variant="cyan"
              placeholder="Enter text..."
            />
            <CyberInput
              value={inputMagenta}
              onChange={(e) => setInputMagenta(e.target.value)}
              label="Magenta Input"
              variant="magenta"
              placeholder="Enter text..."
            />
            <CyberInput
              value={inputGreen}
              onChange={(e) => setInputGreen(e.target.value)}
              label="Green Input"
              variant="green"
              placeholder="Enter text..."
            />
            <CyberInput
              value={inputAmber}
              onChange={(e) => setInputAmber(e.target.value)}
              label="Amber Input"
              variant="amber"
              placeholder="Enter text..."
            />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mt-6 mb-4">With Prefix/Suffix</h3>
          <div className="max-w-md">
            <CyberInput
              value={inputWithSlots}
              onChange={(e) => setInputWithSlots(e.target.value)}
              label="Price Input"
              variant="cyan"
              placeholder="0.00"
              prefix="$"
              suffix="USD"
            />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mt-6 mb-4">Border on Focus Only</h3>
          <div className="max-w-md">
            <CyberInput
              value={inputBorderFocus}
              onChange={(e) => setInputBorderFocus(e.target.value)}
              variant="cyan"
              placeholder="Click to see border..."
              borderOnFocusOnly
            />
          </div>
        </div>
      </section>

      {/* CyberInputNumber Section */}
      <section id="CyberInputNumber" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberInputNumber
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Basic</h3>
          <div className="max-w-xs mb-6">
            <CyberInputNumber
              value={inputNumberValue}
              onChange={setInputNumberValue}
              placeholder="Enter number..."
            />
            <p className="text-xs text-neon-cyan/50 mt-2 font-mono">
              Value: {inputNumberValue ?? 'null'}
            </p>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Decimal (4 fraction digits)</h3>
          <div className="max-w-xs mb-6">
            <CyberInputNumber
              value={inputNumberDecimal}
              onChange={setInputNumberDecimal}
              minFractionDigits={2}
              maxFractionDigits={4}
              step={0.01}
              placeholder="0.00"
            />
            <p className="text-xs text-neon-cyan/50 mt-2 font-mono">
              Value: {inputNumberDecimal ?? 'null'}
            </p>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">With Min/Max (0-100)</h3>
          <div className="max-w-xs">
            <CyberInputNumber
              value={inputNumberMinMax}
              onChange={setInputNumberMinMax}
              min={0}
              max={100}
              step={5}
              placeholder="0-100"
            />
            <p className="text-xs text-neon-cyan/50 mt-2 font-mono">
              Value: {inputNumberMinMax ?? 'null'} (use arrow keys)
            </p>
          </div>
        </div>
      </section>

      {/* CyberSelect Section */}
      <section id="CyberSelect" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberSelect
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Simple Options</h3>
          <div className="max-w-xs mb-6">
            <CyberSelect
              value={selectValue}
              onValueChange={setSelectValue}
              options={selectOptions}
              placeholder="Select an option..."
            />
            <p className="text-xs text-neon-cyan/50 mt-2 font-mono">
              Selected: {selectValue ?? 'None'}
            </p>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Object Options</h3>
          <div className="max-w-xs mb-6">
            <CyberSelect
              value={selectObjectValue}
              onValueChange={setSelectObjectValue}
              options={selectObjectOptions}
              optionLabel="name"
              placeholder="Select a country..."
            />
            <p className="text-xs text-neon-cyan/50 mt-2 font-mono">
              Selected: {selectedObjectLabel ?? 'None'}{' '}
              {selectedObjectCode ? `(${selectedObjectCode})` : ''}
            </p>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Disabled State</h3>
          <div className="max-w-xs">
            <CyberSelect options={selectOptions} placeholder="Disabled select" disabled />
          </div>
        </div>
      </section>

      {/* CyberMultiSelect Section */}
      <section id="CyberMultiSelect" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberMultiSelect
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Simple Options</h3>
          <div className="max-w-xs mb-6">
            <CyberMultiSelect
              value={multiSelectValue}
              onValueChange={setMultiSelectValue}
              options={multiSelectOptions}
              placeholder="Select items..."
            />
            <p className="text-xs text-neon-cyan/50 mt-2 font-mono">
              Selected: {multiSelectValue.length ? multiSelectValue.join(', ') : 'None'}
            </p>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Object Options</h3>
          <div className="max-w-xs">
            <CyberMultiSelect
              value={multiSelectObjectValue}
              onValueChange={setMultiSelectObjectValue}
              options={multiSelectObjectOptions}
              optionLabel="name"
              optionValue="id"
              placeholder="Select frameworks..."
              maxSelectedLabels={2}
            />
            <p className="text-xs text-neon-cyan/50 mt-2 font-mono">
              Selected IDs:{' '}
              {multiSelectObjectValue.length ? multiSelectObjectValue.join(', ') : 'None'}
            </p>
          </div>
        </div>
      </section>

      {/* CyberCheckbox Section */}
      <section id="CyberCheckbox" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberCheckbox
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Basic States</h3>
          <div className="flex flex-wrap gap-6 mb-6">
            <CyberCheckbox
              checked={checkboxBasic}
              onCheckedChange={setCheckboxBasic}
              label="Unchecked"
              id="cb-basic"
            />
            <CyberCheckbox
              checked={checkboxChecked}
              onCheckedChange={setCheckboxChecked}
              label="Checked"
              id="cb-checked"
            />
            <CyberCheckbox checked={checkboxDisabled} label="Disabled" id="cb-disabled" disabled />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Feature Toggles Example</h3>
          <div className="space-y-3">
            <CyberCheckbox
              checked={features.darkMode}
              onCheckedChange={(v) => setFeatures((prev) => ({ ...prev, darkMode: v }))}
              id="cb-dark"
              label="Enable dark mode"
            />
            <CyberCheckbox
              checked={features.notifications}
              onCheckedChange={(v) => setFeatures((prev) => ({ ...prev, notifications: v }))}
              id="cb-notif"
              label="Push notifications"
            />
            <CyberCheckbox
              checked={features.analytics}
              onCheckedChange={(v) => setFeatures((prev) => ({ ...prev, analytics: v }))}
              id="cb-analytics"
              label="Usage analytics"
            />
          </div>
          <p className="text-xs text-neon-cyan/50 mt-4 font-mono">
            Active: {activeFeatures || 'None'}
          </p>
        </div>
      </section>

      {/* CyberToggle Section */}
      <section id="CyberToggle" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberToggle
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <div className="flex flex-wrap gap-4">
            <CyberToggle
              text="1D"
              active={activeTimeframe === '1d'}
              onClick={() => setActiveTimeframe('1d')}
            />
            <CyberToggle
              text="1W"
              active={activeTimeframe === '1w'}
              onClick={() => setActiveTimeframe('1w')}
            />
            <CyberToggle
              text="1M"
              active={activeTimeframe === '1m'}
              onClick={() => setActiveTimeframe('1m')}
            />
            <CyberToggle
              text="1Y"
              active={activeTimeframe === '1y'}
              onClick={() => setActiveTimeframe('1y')}
            />
          </div>
          <p className="text-xs text-neon-cyan/50 mt-4 font-mono">Selected: {activeTimeframe}</p>
        </div>
      </section>
    </div>
  )
}

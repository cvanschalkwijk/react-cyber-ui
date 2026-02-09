import { useState } from 'react'

import {
  CyberAccordion,
  CyberAccordionItem,
  CyberButton,
  CyberCard,
  CyberPaginator,
  CyberTabPanel,
  CyberTabs,
} from '@/cyber'

export function LayoutDemo() {
  // Tabs demo
  const [tabsValue, setTabsValue] = useState(0)

  // Paginator demo
  const [paginatorFirst, setPaginatorFirst] = useState(0)
  const paginatorRows = 10
  const paginatorTotalRecords = 95

  const [paginatorLargeFirst, setPaginatorLargeFirst] = useState(0)
  const [paginatorSmallFirst, setPaginatorSmallFirst] = useState(0)

  return (
    <div className="p-8">
      <h1 className="text-2xl font-display text-neon-cyan mb-2 uppercase tracking-wider">Layout</h1>
      <p className="text-sm text-zinc-500 font-mono mb-8">
        Cards, tabs, accordions, and pagination
      </p>

      {/* CyberCard Section */}
      <section id="CyberCard" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberCard
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Variants</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <CyberCard title="Cyan Card" variant="cyan">
              <p className="text-sm text-zinc-400">Default cyan-themed card with corner accents.</p>
            </CyberCard>
            <CyberCard title="Magenta Card" variant="magenta">
              <p className="text-sm text-zinc-400">Magenta variant for emphasis.</p>
            </CyberCard>
            <CyberCard title="Green Card" variant="green">
              <p className="text-sm text-zinc-400">Green variant for success states.</p>
            </CyberCard>
            <CyberCard title="Red Card" variant="red">
              <p className="text-sm text-zinc-400">Red variant for warnings.</p>
            </CyberCard>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">With Terminal Header</h3>
          <div className="max-w-md mb-6">
            <CyberCard title="System Status" terminalPath="SCRANNR://SYSTEM/STATUS" variant="cyan">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">CPU Usage</span>
                  <span className="text-neon-green">42%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Memory</span>
                  <span className="text-neon-cyan">8.2 GB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Status</span>
                  <span className="text-neon-green">ONLINE</span>
                </div>
              </div>
            </CyberCard>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">With Footer</h3>
          <div className="max-w-md">
            <CyberCard title="Action Card" variant="magenta">
              <p className="text-sm text-zinc-400 mb-2">Card with a footer for actions.</p>
              <CyberCard.Footer>
                <div className="flex gap-2 justify-end">
                  <CyberButton variant="ghost" size="sm">
                    Cancel
                  </CyberButton>
                  <CyberButton variant="magenta" size="sm">
                    Confirm
                  </CyberButton>
                </div>
              </CyberCard.Footer>
            </CyberCard>
          </div>
        </div>
      </section>

      {/* CyberTabs Section */}
      <section id="CyberTabs" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberTabs
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <CyberTabs
            value={tabsValue}
            onValueChange={setTabsValue}
            tabs={[{ header: 'Overview' }, { header: 'Details' }, { header: 'Settings' }]}
          >
            <CyberTabPanel index={0}>
              <div className="py-4">
                <h4 className="text-neon-cyan font-mono mb-2">Overview Content</h4>
                <p className="text-sm text-zinc-400">
                  This is the overview tab. It provides a high-level summary of the feature.
                </p>
              </div>
            </CyberTabPanel>
            <CyberTabPanel index={1}>
              <div className="py-4">
                <h4 className="text-neon-cyan font-mono mb-2">Detailed Information</h4>
                <p className="text-sm text-zinc-400">
                  This tab contains more detailed information about the component. It can include
                  code examples, configuration options, and more.
                </p>
              </div>
            </CyberTabPanel>
            <CyberTabPanel index={2}>
              <div className="py-4">
                <h4 className="text-neon-cyan font-mono mb-2">Settings Panel</h4>
                <p className="text-sm text-zinc-400">
                  Configure the component settings here. This demonstrates how tabs can be used for
                  organizing different sections.
                </p>
              </div>
            </CyberTabPanel>
          </CyberTabs>
          <p className="text-xs text-neon-cyan/50 mt-4 font-mono">Active tab index: {tabsValue}</p>
        </div>
      </section>

      {/* CyberAccordion Section */}
      <section id="CyberAccordion" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberAccordion
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Single Mode (Collapsible)</h3>
          <div className="mb-6">
            <CyberAccordion defaultValue="item-1">
              <CyberAccordionItem value="item-1" header="What is Scrannr?">
                <p className="text-sm text-zinc-400">
                  Scrannr is a stock screening and analysis platform with a cyberpunk-inspired
                  interface.
                </p>
              </CyberAccordionItem>
              <CyberAccordionItem value="item-2" header="How do I create a screen?">
                <p className="text-sm text-zinc-400">
                  Navigate to the Screen Runner, add your criteria using the indicator selector, and
                  run the screen against your selected universe.
                </p>
              </CyberAccordionItem>
              <CyberAccordionItem value="item-3" header="What data sources are supported?">
                <p className="text-sm text-zinc-400">
                  Scrannr integrates with Polygon.io for market data and supports various technical
                  indicators.
                </p>
              </CyberAccordionItem>
            </CyberAccordion>
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Multiple Mode</h3>
          <div>
            <CyberAccordion multiple defaultValue={['multi-1', 'multi-2']}>
              <CyberAccordionItem value="multi-1" header="Section A">
                <p className="text-sm text-zinc-400">
                  Content for section A. Multiple sections can be open at once.
                </p>
              </CyberAccordionItem>
              <CyberAccordionItem value="multi-2" header="Section B">
                <p className="text-sm text-zinc-400">Content for section B. Try opening both!</p>
              </CyberAccordionItem>
              <CyberAccordionItem value="multi-3" header="Section C">
                <p className="text-sm text-zinc-400">Content for section C.</p>
              </CyberAccordionItem>
            </CyberAccordion>
          </div>
        </div>
      </section>

      {/* CyberPaginator Section */}
      <section id="CyberPaginator" className="mb-12 scroll-mt-8">
        <h2 className="text-xl font-display text-neon-magenta mb-4 uppercase tracking-wide">
          CyberPaginator
        </h2>
        <div className="cyber-panel p-6 border border-neon-cyan/30">
          <h3 className="text-sm font-mono text-neon-cyan/70 mb-4">Default</h3>
          <div className="bg-cyber-dark mb-6">
            <CyberPaginator
              rows={paginatorRows}
              totalRecords={paginatorTotalRecords}
              first={paginatorFirst}
              onPage={(e) => setPaginatorFirst(e.first)}
            />
          </div>
          <p className="text-xs text-neon-cyan/50 font-mono">
            Page {Math.floor(paginatorFirst / paginatorRows) + 1} of{' '}
            {Math.ceil(paginatorTotalRecords / paginatorRows)} (showing records {paginatorFirst + 1}
            -{Math.min(paginatorFirst + paginatorRows, paginatorTotalRecords)})
          </p>

          <h3 className="text-sm font-mono text-neon-cyan/70 mt-6 mb-4">
            Large Dataset (500 records)
          </h3>
          <div className="bg-cyber-dark mb-6">
            <CyberPaginator
              rows={25}
              totalRecords={500}
              first={paginatorLargeFirst}
              pageLinkSize={7}
              onPage={(e) => setPaginatorLargeFirst(e.first)}
            />
          </div>

          <h3 className="text-sm font-mono text-neon-cyan/70 mt-6 mb-4">
            Small Dataset (15 records)
          </h3>
          <div className="bg-cyber-dark">
            <CyberPaginator
              rows={10}
              totalRecords={15}
              first={paginatorSmallFirst}
              onPage={(e) => setPaginatorSmallFirst(e.first)}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

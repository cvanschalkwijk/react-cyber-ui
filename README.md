# Cyber UI

A cyberpunk-themed React component library built on Radix UI primitives with Tailwind CSS v4.

**[Live Demo](https://cvanschalkwijk.github.io/react-cyber-ui/)**

## Installation

```bash
bun add cvanschalkwijk/react-cyber-ui
```

Then import the components and stylesheet:

```tsx
import { CyberButton, CyberCard, GlitchText } from 'react-cyber-ui'
import 'react-cyber-ui/styles.css'
```

### Peer Dependencies

Your project needs these installed:

- `react` ^18 or ^19
- `react-dom` ^18 or ^19
- `tailwindcss` ^4

### Fonts

For the full cyberpunk look, add these Google Fonts to your `index.html`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@400;500;600;700;800;900&family=VT323&display=swap"
  rel="stylesheet"
/>
```

## Components (25)

| Category | Components |
|---|---|
| Buttons | CyberButton, CyberIconButton |
| Inputs | CyberInput, CyberInputNumber, CyberSelect, CyberMultiSelect, CyberCheckbox, CyberToggle |
| Feedback | CyberLoader, CyberProgressBar, CyberGauge, CyberMessage, CyberTag |
| Overlays | CyberTooltip, CyberPopover, CyberModal |
| Data Display | CyberIcon, CyberSparkline, GlitchText, GlitchPrice |
| Layout | CyberCard, CyberTabs, CyberAccordion, CyberPaginator |
| Date & Time | CyberDatePicker |

## Tech Stack

- React 19
- Tailwind CSS v4
- Radix UI primitives
- TypeScript
- Vite

## Development

```bash
bun install
bun run dev          # Start demo site
bun run build:lib    # Build library to dist/
```

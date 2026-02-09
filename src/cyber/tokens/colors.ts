/**
 * Cyber design tokens as TypeScript constants.
 * Values match the Tailwind @theme in cyber.css.
 * Use these for programmatic access (charts, dynamic styles, etc.)
 */

export const cyberColors = {
  cyber: {
    black: '#000000',
    void: '#0a0a0f',
    dark: '#0d0d12',
    panel: '#12121a',
    border: '#1a1a2e',
    muted: '#2a2a3e',
  },
  neon: {
    cyan: '#00ffff',
    magenta: '#ff00ff',
    pink: '#ff1493',
    green: '#00ff00',
    lime: '#39ff14',
    yellow: '#ffd000',
    amber: '#ffbf00',
    orange: '#ff6600',
    red: '#ff0040',
    purple: '#9d00ff',
    blue: '#00a2ff',
  },
  terminal: {
    green: '#00ff00',
    amber: '#ffbf00',
    red: '#ff3333',
    blue: '#00bfff',
  },
} as const

export type NeonVariant = 'cyan' | 'magenta' | 'green' | 'amber' | 'red'
export type ButtonVariant = NeonVariant | 'ghost'
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Map variant name to its neon hex color */
export const variantColorMap: Record<NeonVariant, string> = {
  cyan: cyberColors.neon.cyan,
  magenta: cyberColors.neon.magenta,
  green: cyberColors.neon.green,
  amber: cyberColors.neon.amber,
  red: cyberColors.neon.red,
}

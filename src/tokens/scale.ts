import { fluid } from './fluid';

/** Spacing scale on a 4px grid. Names read from small to large. */
export const space = {
  '3xs': '0.25rem', // 4px
  '2xs': '0.5rem', // 8px
  xs: '0.75rem', // 12px
  s: '1rem', // 16px
  m: '1.5rem', // 24px
  l: '2rem', // 32px
  xl: '3rem', // 48px
  '2xl': '4rem', // 64px
  gutter: fluid(16, 32), // page side padding: 16px on phones, 32px on desktop
  section: fluid(48, 96), // vertical space between page sections
} as const;

/** Radius grows with the size of the thing it rounds, instead of one radius everywhere. */
export const radius = {
  s: '0.375rem', // buttons, text fields
  m: '0.75rem', // photos
  pill: '999px', // tags
} as const;

export const duration = { fast: '120ms', base: '200ms' } as const;

export const easing = { standard: 'cubic-bezier(0.2, 0, 0, 1)' } as const;

export const size = {
  'container-max': '72rem', // 1152px maximum content width
  measure: '65ch', // comfortable paragraph line length
  'tap-target': '2.75rem', // 44px minimum touch target
  'focus-ring': '3px',
} as const;

/** Only the skip link needs to sit above the page: the header and the mobile menu stay in the normal flow. */
export const zIndex = { 'skip-link': '1000' } as const;

/**
 * Breakpoints. CSS custom properties cannot be used inside @media rules,
 * so component stylesheets write these values directly, e.g. @media (min-width: 48em).
 * em units follow the reader's browser font-size setting.
 */
export const breakpoints = {
  sm: { value: '30em', px: 480, use: 'Large phones' },
  md: { value: '48em', px: 768, use: 'Tablets' },
  lg: { value: '64em', px: 1024, use: 'Small laptops' },
  xl: { value: '80em', px: 1280, use: 'Desktops' },
} as const;

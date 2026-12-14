import { fluid } from './fluid';

export const fontFamily = {
  /**
   * Archivo Expanded ExtraBold, self-hosted and subset to Latin (≈11 KB).
   * --font-display is created by next/font in src/tokens/fonts.ts.
   */
  display: 'var(--font-display), Arial, sans-serif',
  /** The phone's own UI font: zero download and familiar to every reader. */
  body: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans', Arial, sans-serif",
} as const;

/**
 * Type scale. Pixel sizes follow the classic typographic scale
 * (13, 14, 16, 18, 21, 24, 36, 60, 72). Larger steps are fluid:
 * they grow smoothly from a 360px phone to a 1280px desktop.
 */
export const fontSize = {
  xs: { value: '0.8125rem', range: '13px', use: 'Photo credits and fine print' },
  sm: { value: '0.875rem', range: '14px', use: 'Metadata, tags, captions' },
  md: { value: fluid(16, 18), range: '16 to 18px', use: 'Body text' },
  lg: { value: fluid(18, 21), range: '18 to 21px', use: 'Lead paragraphs' },
  xl: { value: fluid(21, 24), range: '21 to 24px', use: 'Card titles (h3)' },
  '2xl': { value: fluid(24, 36), range: '24 to 36px', use: 'Section titles (h2)' },
  '3xl': { value: fluid(36, 60), range: '36 to 60px', use: 'Page titles (h1)' },
  '4xl': { value: fluid(40, 72), range: '40 to 72px', use: 'Home page headline only' },
} as const;

export type FontSizeName = keyof typeof fontSize;

export const fontWeight = { regular: '400', semibold: '600', display: '800' } as const;

export const lineHeight = { tight: '1.05', snug: '1.2', body: '1.6' } as const;

/** Wide, heavy display type needs slightly tighter letter spacing at large sizes. */
export const tracking = { display: '-0.015em', normal: '0' } as const;

/**
 * Color tokens: the single source of truth for every color in the UI.
 *
 * Two tiers:
 *   1. palette  → primitive colors, named after Pangasinan's coast.
 *   2. semantic → role-based aliases (text, primary, focus…) that components use.
 *
 * Rule: components reference semantic tokens only, e.g. var(--color-text).
 * They never use hex values or palette tokens, so a rebrand only touches this file.
 */

export const palette = {
  salt: {
    value: '#F5F7F6',
    label: 'Salt',
    note: 'Cool mineral white. Pangasinan is named for its salt beds.',
  },
  white: { value: '#FFFFFF', label: 'White', note: 'Raised surfaces such as text fields.' },
  brine: { value: '#DCE8E6', label: 'Brine', note: 'Quiet tinted bands that group content.' },
  shallows: {
    value: '#7FD1C7',
    label: 'Shallows',
    note: 'Turquoise of the Hundred Islands shallows. Used on dark surfaces only.',
  },
  gulf: {
    value: '#0E5A63',
    label: 'Gulf',
    note: 'Lingayen Gulf water. Reserved for things you can click or tap.',
  },
  deep: { value: '#0A2E35', label: 'Deep', note: 'Deep water. Body text and dark sections.' },
  sun: {
    value: '#F2B33D',
    label: 'Sun',
    note: 'Focus ring and current-page marker. Never used as text on light surfaces.',
  },
  'tide-700': { value: '#44606A', label: 'Tide 700', note: 'Secondary text.' },
  'tide-500': { value: '#6E8C91', label: 'Tide 500', note: 'Outlines of form controls.' },
  'tide-300': { value: '#B9CBC8', label: 'Tide 300', note: 'Decorative dividers only.' },
} as const;

export type PaletteName = keyof typeof palette;

export const semantic = {
  bg: { ref: 'salt', note: 'Page background' },
  surface: { ref: 'white', note: 'Text fields and raised surfaces' },
  'surface-tint': { ref: 'brine', note: 'Tinted bands, tags' },
  'surface-inverse': { ref: 'deep', note: 'Dark sections such as the footer' },
  text: { ref: 'deep', note: 'Body text and headings' },
  'text-muted': { ref: 'tide-700', note: 'Secondary text and metadata' },
  'text-inverse': { ref: 'salt', note: 'Text on dark sections' },
  'accent-inverse': { ref: 'shallows', note: 'Highlights on dark sections' },
  primary: { ref: 'gulf', note: 'Buttons, links, active controls' },
  'primary-strong': { ref: 'deep', note: 'Hover and pressed state of primary' },
  'on-primary': { ref: 'salt', note: 'Text and icons on primary' },
  marker: { ref: 'sun', note: 'Current page marker' },
  selection: { ref: 'shallows', note: 'Highlighted (selected) text' },
  border: { ref: 'tide-300', note: 'Decorative dividers' },
  'border-control': { ref: 'tide-500', note: 'Outlines of inputs and secondary buttons' },
  focus: { ref: 'sun', note: 'Inner keyboard focus ring' },
  'focus-contrast': { ref: 'deep', note: 'Outer focus ring, visible on light surfaces' },
} as const satisfies Record<string, { ref: PaletteName; note: string }>;

export type SemanticColorName = keyof typeof semantic;

/** Hex value behind a semantic token, e.g. semanticHex('text') → '#0A2E35'. */
export function semanticHex(name: SemanticColorName): string {
  return palette[semantic[name].ref].value;
}

/**
 * Foreground/background pairs the UI actually uses, checked against WCAG 2.1 AA.
 * min 4.5 = normal text (SC 1.4.3), min 3 = UI components and focus rings (SC 1.4.11).
 */
export const contrastChecks: ReadonlyArray<{
  fg: SemanticColorName;
  bg: SemanticColorName;
  use: string;
  min: 3 | 4.5;
}> = [
  { fg: 'text', bg: 'bg', use: 'Body text', min: 4.5 },
  { fg: 'text-muted', bg: 'bg', use: 'Secondary text', min: 4.5 },
  { fg: 'text-muted', bg: 'surface-tint', use: 'Secondary text on a tinted band', min: 4.5 },
  { fg: 'primary', bg: 'bg', use: 'Links', min: 4.5 },
  { fg: 'on-primary', bg: 'primary', use: 'Button labels', min: 4.5 },
  { fg: 'text-inverse', bg: 'surface-inverse', use: 'Text on dark sections', min: 4.5 },
  { fg: 'accent-inverse', bg: 'surface-inverse', use: 'Highlights on dark sections', min: 4.5 },
  { fg: 'border-control', bg: 'surface', use: 'Text field outline', min: 3 },
  { fg: 'focus-contrast', bg: 'bg', use: 'Focus ring on light surfaces', min: 3 },
  { fg: 'focus', bg: 'surface-inverse', use: 'Focus ring on dark surfaces', min: 3 },
];

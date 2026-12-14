import { palette, semantic } from './color';
import { fontFamily, fontSize, fontWeight, lineHeight, tracking } from './typography';
import { duration, easing, radius, size, space, zIndex } from './scale';

export * from './color';
export * from './typography';
export * from './scale';
export { contrastRatio, relativeLuminance } from './contrast';
export { fluid } from './fluid';

type TokenGroup = Record<string, string | { value: string }>;

const declarations = (prefix: string, group: TokenGroup) =>
  Object.entries(group).map(
    ([name, token]) => `--${prefix}-${name}:${typeof token === 'string' ? token : token.value};`,
  );

/**
 * Converts every design token into a CSS custom property on :root,
 * e.g. palette.gulf → --palette-gulf, semantic.primary → --color-primary.
 *
 * The root layout (a Server Component) calls this once at build time and inlines
 * the result in <head>, so tokens cost no extra request and no client JavaScript.
 */
export function tokensToCss(): string {
  return `:root{${[
    ...declarations('palette', palette),
    ...Object.entries(semantic).map(([name, token]) => `--color-${name}:var(--palette-${token.ref});`),
    ...declarations('font-family', fontFamily),
    ...declarations('font-size', fontSize),
    ...declarations('font-weight', fontWeight),
    ...declarations('line-height', lineHeight),
    ...declarations('tracking', tracking),
    ...declarations('space', space),
    ...declarations('radius', radius),
    ...declarations('duration', duration),
    ...declarations('easing', easing),
    ...declarations('size', size),
    ...declarations('z', zIndex),
  ].join('')}}`;
}

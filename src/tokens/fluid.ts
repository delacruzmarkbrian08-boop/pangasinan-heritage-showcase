/**
 * Builds a CSS clamp() value that grows linearly between two viewport widths.
 *
 *   fluid(36, 60) → 36px on a 360px-wide phone, 60px on a 1280px desktop,
 *                   and a smooth value in between (no breakpoint jumps).
 *
 * The middle term mixes rem + vw instead of using vw alone, so text still
 * grows when the user zooms the page (WCAG 1.4.4 Resize Text).
 */
const ROOT_FONT_SIZE_PX = 16;

export const FLUID_MIN_VIEWPORT_PX = 360;
export const FLUID_MAX_VIEWPORT_PX = 1280;

const toRem = (px: number) => `${Number((px / ROOT_FONT_SIZE_PX).toFixed(4))}rem`;

export function fluid(
  minPx: number,
  maxPx: number,
  minViewportPx = FLUID_MIN_VIEWPORT_PX,
  maxViewportPx = FLUID_MAX_VIEWPORT_PX,
): string {
  const slope = (maxPx - minPx) / (maxViewportPx - minViewportPx);
  const intercept = minPx - slope * minViewportPx;
  const preferred = `${toRem(intercept)} + ${Number((slope * 100).toFixed(4))}vw`;
  return `clamp(${toRem(minPx)}, ${preferred}, ${toRem(maxPx)})`;
}
